// 後端入口：處理 /api/ 和 /works/ 開頭的網址，其他網址直接讀 public/ 裡的檔案。
import { getSkills, getWork, listWorks } from "./works.js";

const json = (data, status = 200, headers = {}) => Response.json(data, { status, headers });

async function health(env) {
  const row = await env.DB.prepare("SELECT value FROM settings WHERE key = ?").bind("setup").first();
  return json({ ok: row?.value === "ok", database: row ? "connected" : "empty" });
}

/** 作品頁：每個作品共用 work.html，標題和簡介換成該作品的，分享連結時才看得到正確預覽。 */
async function handleWorkPage(request, { pathname, origin }, lang, env) {
  const slug = pathname.match(/^\/works\/([a-z0-9-]+)\/?$/)?.[1];
  const work = slug ? await getWork(env.DB, slug, lang) : null;
  // 找不到時交給靜態檔案處理，會回傳 404.html
  if (!work) return env.ASSETS.fetch(request);

  const page = await env.ASSETS.fetch(new Request(`${origin}/work`, { method: request.method }));
  const title = `${work.title} - Cldew`;
  const meta = [["og:title", title], ["og:description", work.summary], ["og:type", "article"]];
  if (work.cover) meta.push(["og:image", new URL(work.cover, origin).href]);

  return new HTMLRewriter()
    .on("title", { element: (node) => { node.setInnerContent(title); } })
    .on("meta[name=\"description\"]", { element: (node) => { node.setAttribute("content", work.summary); } })
    .on("head", {
      element: (node) => {
        for (const [property, content] of meta) {
          node.append(`<meta property="${property}" content="${escapeHtml(content)}">`, { html: true });
        }
      },
    })
    .transform(page);
}

const escapeHtml = (text) => text.replace(/[&<>"]/g, (char) => `&#${char.charCodeAt(0)};`);

/** 網址有 ?lang=en 才用英文，其他一律中文 */
const getLang = (url) => (url.searchParams.get("lang") === "en" ? "en" : "zh");

async function handleApi({ pathname }, lang, env) {
  if (pathname === "/api/health") return health(env);
  if (pathname === "/api/works") return json({ works: await listWorks(env.DB, lang) });
  if (pathname === "/api/skills") return json(await getSkills(env.DB, lang));

  // 網址代號只允許小寫英文、數字和連字號
  const match = pathname.match(/^\/api\/works\/([a-z0-9-]+)$/);
  if (match) {
    const work = await getWork(env.DB, match[1], lang);
    return work ? json({ work }) : json({ error: "找不到這個作品" }, 404);
  }

  return json({ error: "Not found" }, 404);
}

export default {
  async fetch(request, env) {
    if (request.method !== "GET" && request.method !== "HEAD") {
      return json({ error: "Method not allowed" }, 405, { Allow: "GET, HEAD" });
    }

    try {
      const url = new URL(request.url);
      const lang = getLang(url);
      if (url.pathname.startsWith("/works/")) return await handleWorkPage(request, url, lang, env);
      return await handleApi(url, lang, env);
    } catch (error) {
      // 詳細錯誤只留在 Cloudflare 的紀錄裡，不回傳給訪客
      console.error(error);
      return json({ error: "伺服器發生錯誤" }, 500);
    }
  },
};
