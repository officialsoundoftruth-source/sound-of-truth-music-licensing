import type { PagesFunction } from "@cloudflare/workers-types";

interface Env { DB: D1Database }

export const onRequestGet: PagesFunction<Env> = async ({ env, request }) => {
  const url = new URL(request.url);
  const search = (url.searchParams.get("q") || "").trim().slice(0, 80);
  const genre = (url.searchParams.get("genre") || "").trim().slice(0, 60);

  let query = `
    SELECT id, slug, title, artist_name, description, genre, mood, bpm, language,
           preview_object_key, cover_object_key
    FROM tracks
    WHERE is_published = 1 AND rights_status = 'cleared'
  `;
  const values: string[] = [];
  if (search) {
    query += " AND (title LIKE ? OR description LIKE ? OR mood LIKE ?)";
    const term = `%${search}%`;
    values.push(term, term, term);
  }
  if (genre) {
    query += " AND genre = ?";
    values.push(genre);
  }
  query += " ORDER BY created_at DESC LIMIT 100";

  const result = await env.DB.prepare(query).bind(...values).all();
  return Response.json({ tracks: result.results || [] }, {
    headers: { "Cache-Control": "public, max-age=60, s-maxage=300" }
  });
};
