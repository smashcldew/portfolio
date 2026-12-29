// 用全新的本機資料庫測試，不會碰到線上資料。執行：npm test
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { after, before, test } from "node:test";
import { getPlatformProxy } from "wrangler";
import worker from "../src/index.js";

let platform;
const request = (path, options) => worker.fetch(new Request(`https://example.com${path}`, options), platform.env);
const getJson = async (path) => (await request(path)).json();

before(async () => {
  platform = await getPlatformProxy({ persist: false });
  const folder = new URL("../migrations/", import.meta.url);
  for (const file of readdirSync(folder).sort()) {
    const sql = readFileSync(new URL(file, folder), "utf8").replace(/^--.*$/gm, "");
    for (const statement of sql.split(/;\s*$/m).filter((part) => part.trim())) {
      await platform.env.DB.prepare(statement).run();
    }
  }
  const { DB } = platform.env;
  await DB.prepare("INSERT INTO works (slug, title, published) VALUES ('secret-draft', '草稿', 0)").run();
  await DB.prepare("INSERT INTO techs (id, name, category) VALUES ('draft-only', '草稿技術', 'tool')").run();
  await DB.prepare("INSERT INTO work_techs (work_id, tech_id) SELECT id, 'draft-only' FROM works WHERE slug = 'secret-draft'").run();
});

after(() => platform.dispose());

test("資料庫連線正常", async () => {
  assert.deepEqual(await getJson("/api/health"), { ok: true, database: "connected" });
});

test("列出 10 個公開作品，照順序，每個都有標籤和 GitHub 連結", async () => {
  const { works } = await getJson("/api/works");
  assert.equal(works.length, 10);
  assert.equal(works[0].slug, "pool-8ball");
  assert.equal(works.at(-1).slug, "chill-life");
  for (const work of works) {
    assert.ok(work.title && work.focus && work.summary && work.date, work.slug);
    assert.ok(work.techs.length > 0, work.slug);
    assert.match(work.links.repo, /^https:\/\/github\.com\/smashcldew\//);
    assert.equal("content" in work, false);
  }
});

test("標籤照設定的順序排列", async () => {
  const { work } = await getJson("/api/works/ascii-cam");
  assert.deepEqual(work.techs.map((tech) => tech.id), ["python", "opencv", "numpy"]);
  assert.equal(work.content, "");
});

test("草稿不會出現在任何公開資料", async () => {
  assert.equal((await request("/api/works/secret-draft")).status, 404);
  const everything = JSON.stringify([await getJson("/api/works"), await getJson("/api/skills")]);
  assert.equal(everything.includes("draft"), false);
});

test("技能樹和作品標籤一致，連線兩端都存在", async () => {
  const [{ works }, skills] = await Promise.all([getJson("/api/works"), getJson("/api/skills")]);
  const ids = new Set(skills.techs.map((tech) => tech.id));
  assert.deepEqual(ids, new Set(works.flatMap((work) => work.techs.map((tech) => tech.id))));
  for (const { from, to } of skills.links) assert.ok(ids.has(from) && ids.has(to));
  const linked = new Set(skills.links.flatMap(({ from, to }) => [from, to]));
  assert.deepEqual([...ids].filter((id) => !linked.has(id)), []);
  const python = skills.techs.find((tech) => tech.id === "python");
  assert.deepEqual(python.works.map((work) => work.slug), ["ascii-cam", "local-agent", "stockfollower", "chill-life"]);
});

test("不存在的網址和奇怪的代號回傳 404", async () => {
  for (const path of ["/api/nope", "/api/works/nope", "/api/works/", "/api/works/a'%20OR%201=1"]) {
    assert.equal((await request(path)).status, 404, path);
  }
});

test("公開 API 不接受修改資料的請求", async () => {
  for (const method of ["POST", "PUT", "DELETE"]) {
    assert.equal((await request("/api/works", { method })).status, 405);
  }
});

test("封面圖檔案都存在，MD 閱讀器有下載連結", async () => {
  const { works } = await getJson("/api/works");
  const covers = works.filter((work) => work.cover);
  assert.equal(covers.length, 4);
  for (const { cover } of covers) {
    assert.ok(existsSync(new URL(`../public${cover}`, import.meta.url)), cover);
  }
  assert.match(works.find((work) => work.slug === "md-reader").links.download, /\.exe$/);
});

test("每篇文章都對應到一個公開作品，圖片檔案也都存在", async () => {
  const { works } = await getJson("/api/works");
  const slugs = new Set(works.map((work) => work.slug));
  const folder = new URL("../content/", import.meta.url);
  for (const file of readdirSync(folder)) {
    assert.ok(slugs.has(file.replace(/(\.en)?\.md$/, "")), file);
    for (const [, path] of readFileSync(new URL(file, folder), "utf8").matchAll(/!\[[^\]]*\]\((\/[^)]+)\)/g)) {
      assert.ok(existsSync(new URL(`../public${path}`, import.meta.url)), path);
    }
  }
});

test("英文版：名稱和介紹都翻好了，沒有混到中文", async () => {
  const hasChinese = (value) => /\p{Script=Han}/u.test(JSON.stringify(value));
  assert.equal(hasChinese(await getJson("/api/works?lang=en")), false);
  assert.equal(hasChinese(await getJson("/api/skills?lang=en")), false);
  const { work } = await getJson("/api/works/pool-8ball?lang=en");
  assert.equal(work.title, "8-Ball Pool Online");
});

test("英文還沒填時改用中文，文章也會標明實際語言", async () => {
  const { DB } = platform.env;
  await DB.prepare("INSERT INTO works (slug, title, summary, content_md, published) VALUES ('zh-only', '只有中文', '介紹', '內文', 1)").run();
  const { work } = await getJson("/api/works/zh-only?lang=en");
  assert.deepEqual([work.title, work.summary, work.content, work.contentLang], ["只有中文", "介紹", "內文", "zh"]);

  await DB.prepare("UPDATE works SET content_en_md = 'Text' WHERE slug = 'zh-only'").run();
  assert.equal((await getJson("/api/works/zh-only?lang=en")).work.contentLang, "en");
  assert.equal((await getJson("/api/works/zh-only")).work.content, "內文");
  await DB.prepare("DELETE FROM works WHERE slug = 'zh-only'").run();
});
