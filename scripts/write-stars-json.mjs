import { readFile, writeFile } from "node:fs/promises";

export function starsPayload(metadata) {
  const repositories = {};
  for (const [repository, entry] of Object.entries(
    metadata.repositories ?? {},
  )) {
    if (typeof entry?.stars === "number")
      repositories[repository] = entry.stars;
  }
  return { repositories };
}

async function main() {
  const metadata = JSON.parse(
    await readFile("src/data/github-metadata.json", "utf8"),
  );
  await writeFile("public/stars.json", JSON.stringify(starsPayload(metadata)));
}

const isDirectRun = process.argv[1]?.endsWith("write-stars-json.mjs");
if (isDirectRun) await main();
