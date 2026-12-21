import type { PagesFunction } from "@cloudflare/workers-types";

export const onRequestGet: PagesFunction = async () =>
  Response.json({ ok: true, service: "sound-of-truth-api", version: "0.1.0" });
