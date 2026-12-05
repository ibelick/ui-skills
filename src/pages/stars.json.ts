import type { APIRoute } from "astro";

import githubMetadata from "../data/github-metadata.json";
import { SEMI_STATIC_CACHE } from "../lib/cache-headers";

export const prerender = true;

type RepositoryMetadata = {
  stars?: number;
};

export const GET: APIRoute = () => {
  const repositories: Record<string, number> = {};
  for (const [repository, metadata] of Object.entries(
    githubMetadata.repositories as Record<string, RepositoryMetadata>,
  )) {
    if (typeof metadata.stars === "number") {
      repositories[repository] = metadata.stars;
    }
  }

  return new Response(JSON.stringify({ repositories }), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": SEMI_STATIC_CACHE,
    },
  });
};
