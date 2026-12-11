const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status, headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "Content-Type", "Access-Control-Allow-Methods": "GET,POST,DELETE,OPTIONS" }
});

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") return new Response(null, { headers: {
      "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Allow-Methods": "GET,POST,DELETE,OPTIONS"
    }});
    if (url.pathname === "/api/health") return json({ ok: true, service: "ANIDUST API" });
    if (url.pathname === "/api/watchlist" && request.method === "GET") {
      if (!env.DB) return json({ items: [], configured: false });
      const { results } = await env.DB.prepare("SELECT id, anime_id, title, poster, created_at FROM watchlist ORDER BY created_at DESC LIMIT 100").all();
      return json({ items: results });
    }
    if (url.pathname === "/api/watchlist" && request.method === "POST") {
      const body = await request.json().catch(() => null);
      if (!body?.animeId || !body?.title) return json({ error: "animeId and title are required" }, 400);
      if (!env.DB) return json({ error: "Database is not configured yet" }, 503);
      await env.DB.prepare("INSERT OR IGNORE INTO watchlist (anime_id, title, poster) VALUES (?, ?, ?)")
        .bind(String(body.animeId), String(body.title).slice(0, 200), String(body.poster || "").slice(0, 1000)).run();
      return json({ ok: true });
    }
    if (url.pathname === "/api/watchlist" && request.method === "DELETE") {
      const id = url.searchParams.get("animeId");
      if (!id) return json({ error: "animeId is required" }, 400);
      if (!env.DB) return json({ error: "Database is not configured yet" }, 503);
      await env.DB.prepare("DELETE FROM watchlist WHERE anime_id = ?").bind(id).run();
      return json({ ok: true });
    }
    return json({ error: "Not found" }, 404);
  }
};