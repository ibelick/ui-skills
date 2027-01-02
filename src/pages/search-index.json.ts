import type { APIRoute } from "astro";

import { SEMI_STATIC_CACHE } from "../lib/cache-headers";
import { buildSearchIndex } from "../lib/search-index";

export const prerender = true;

export const GET: APIRoute = () =>
  new Response(JSON.stringify(buildSearchIndex()), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": SEMI_STATIC_CACHE,
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
