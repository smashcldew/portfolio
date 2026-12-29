// 把 content/*.md 寫進資料庫。用法：npm run content:local 或 npm run content:remote
// 檔名就是作品的網址代號：content/pool-8ball.md 是中文，content/pool-8ball.en.md 是英文
import { spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const target = process.argv[2];
if (target !== "--local" && target !== "--remote") {
  console.error("請指定 --local 或 --remote");
  process.exit(1);
}

const root = new URL("../", import.meta.url);
const quote = (text) => `'${text.replaceAll("'", "''")}'`;
const files = readdirSync(new URL("content/", root)).filter((name) => /^[a-z0-9-]+(\.en)?\.md$/.test(name));

const statements = files.map((name) => {
  const markdown = readFileSync(new URL(`content/${name}`, root), "utf8").replaceAll("\r\n", "\n");
  const [slug, lang] = name.split(".");
  const column = lang === "en" ? "content_en_md" : "content_md";
  return `UPDATE works SET ${column} = ${quote(markdown)}, updated_at = CURRENT_TIMESTAMP WHERE slug = ${quote(slug)};`;
});

mkdirSync(new URL(".wrangler/", root), { recursive: true });
writeFileSync(new URL(".wrangler/content.sql", root), `${statements.join("\n")}\n`);

const wrangler = fileURLToPath(new URL("node_modules/wrangler/bin/wrangler.js", root));
const result = spawnSync(
  process.execPath,
  [wrangler, "d1", "execute", "portfolio_db", target, "--file", ".wrangler/content.sql", "--yes"],
  { cwd: fileURLToPath(root), stdio: "inherit" },
);
if (result.status === 0) console.log(`已更新 ${files.length} 篇文章：${files.join("、")}`);
process.exit(result.status ?? 1);
