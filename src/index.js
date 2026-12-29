// 後端入口。目前只有檢查環境用的 /api/health，之後的 API 都加在這裡。
const json = (data, status = 200) => Response.json(data, { status });

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);

    if (pathname === "/api/health") {
      try {
        const row = await env.DB.prepare("SELECT value FROM settings WHERE key = ?").bind("setup").first();
        return json({ ok: row?.value === "ok", database: row ? "connected" : "empty" });
      } catch (error) {
        console.error(error);
        return json({ ok: false, database: "error" }, 500);
      }
    }

    return json({ error: "Not found" }, 404);
  },
};
