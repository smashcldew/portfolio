// 讀取公開作品與技能樹。所有查詢都只看 published = 1，草稿不會外流。
// lang 是 "zh" 或 "en"，英文還沒填的欄位會改用中文。

/** 產生「優先用英文，沒有就用中文」的查詢欄位。name 都是程式裡寫死的，不是使用者輸入。 */
const localized = (name, lang, alias = name) =>
  lang === "en" ? `COALESCE(NULLIF(${name}_en, ''), ${name}) AS ${alias}` : `${name} AS ${alias}`;

const cardColumns = (lang) => `
  id, slug, ${localized("title", lang)}, ${localized("focus", lang)}, ${localized("summary", lang)},
  cover, version, status, date, repo_url, demo_url, download_url, package_url`;

function formatWork(row, techs) {
  return {
    slug: row.slug,
    title: row.title,
    focus: row.focus,
    summary: row.summary,
    cover: row.cover,
    version: row.version,
    status: row.status,
    date: row.date,
    links: {
      repo: row.repo_url,
      demo: row.demo_url,
      download: row.download_url,
      package: row.package_url,
    },
    techs,
  };
}

/** 首頁和右側欄用的作品列表，不含內文。 */
export async function listWorks(db, lang) {
  const [works, techs] = await db.batch([
    db.prepare(`SELECT ${cardColumns(lang)} FROM works WHERE published = 1 ORDER BY sort_order, id`),
    db.prepare(`
      SELECT work_techs.work_id, techs.id, ${localized("techs.name", lang, "name")}
      FROM work_techs JOIN techs ON techs.id = work_techs.tech_id
      ORDER BY work_techs.work_id, work_techs.sort_order`),
  ]);

  const techsByWork = new Map();
  for (const { work_id, id, name } of techs.results) {
    if (!techsByWork.has(work_id)) techsByWork.set(work_id, []);
    techsByWork.get(work_id).push({ id, name });
  }
  return works.results.map((row) => formatWork(row, techsByWork.get(row.id) ?? []));
}

/** 單一作品的完整內容，找不到或還是草稿時回傳 null。 */
export async function getWork(db, slug, lang) {
  const row = await db
    .prepare(`SELECT ${cardColumns(lang)}, content_md, content_en_md FROM works WHERE slug = ? AND published = 1`)
    .bind(slug)
    .first();
  if (!row) return null;

  const { results } = await db
    .prepare(`
      SELECT techs.id, ${localized("techs.name", lang, "name")}
      FROM work_techs JOIN techs ON techs.id = work_techs.tech_id
      WHERE work_techs.work_id = ? ORDER BY work_techs.sort_order`)
    .bind(row.id)
    .all();
  const content = (lang === "en" && row.content_en_md) || row.content_md;
  // 告訴前端文章實際上是哪個語言，英文還沒翻好時可以提醒讀者
  const contentLang = lang === "en" && row.content_en_md ? "en" : "zh";
  return { ...formatWork(row, results), content, contentLang };
}

/** 技能樹：只包含公開作品真的用過的技術。 */
export async function getSkills(db, lang) {
  const [categories, uses, links] = await db.batch([
    db.prepare(`SELECT id, ${localized("name", lang)} FROM tech_categories ORDER BY sort_order`),
    db.prepare(`
      SELECT techs.id, ${localized("techs.name", lang, "name")}, techs.category, techs.description,
             works.slug AS work_slug, ${localized("works.title", lang, "work_title")}
      FROM techs
      JOIN work_techs ON work_techs.tech_id = techs.id
      JOIN works ON works.id = work_techs.work_id AND works.published = 1
      ORDER BY techs.name, works.sort_order`),
    db.prepare("SELECT from_id, to_id FROM tech_links"),
  ]);

  const techs = new Map();
  for (const row of uses.results) {
    if (!techs.has(row.id)) {
      const { id, name, category, description } = row;
      techs.set(id, { id, name, category, description, works: [] });
    }
    techs.get(row.id).works.push({ slug: row.work_slug, title: row.work_title });
  }

  const usedCategories = new Set([...techs.values()].map((tech) => tech.category));
  return {
    categories: categories.results.filter(({ id }) => usedCategories.has(id)),
    techs: [...techs.values()],
    links: links.results
      .filter(({ from_id, to_id }) => techs.has(from_id) && techs.has(to_id))
      .map(({ from_id, to_id }) => ({ from: from_id, to: to_id })),
  };
}
