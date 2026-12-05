import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { describe, test } from "node:test";
import {
  formatBucketedStarCount,
  formatStarCount,
} from "../src/lib/format-stars.ts";
import { formatLoadedStarCount } from "../src/lib/github-stars-client.ts";
import { starsPayload } from "../scripts/write-stars-json.mjs";

describe("star counts stay out of page HTML", () => {
  test("formats header and skill counts the same way as before", () => {
    assert.equal(formatStarCount(12), "12+");
    assert.equal(formatStarCount(999), "999+");
    assert.equal(formatStarCount(1000), "1k+");
    assert.equal(formatStarCount(122178), "122.2k+");
    assert.equal(formatLoadedStarCount(122178, "plus"), "122.2k+");
    assert.equal(formatLoadedStarCount(122178, "plain"), "122.2k");
  });

  test("keeps the directory buckets", () => {
    assert.equal(formatBucketedStarCount(undefined), null);
    assert.equal(formatBucketedStarCount(0), null);
    assert.equal(formatBucketedStarCount(250), "200+");
    assert.equal(formatBucketedStarCount(2500), "2.5k+");
    assert.equal(formatBucketedStarCount(12000), "12k+");
  });

  test("pages and client directories do not import the metadata file", async () => {
    for (const file of [
      "src/layouts/Layout.astro",
      "src/ui/skill-stars.astro",
      "src/ui/component-library-directory.tsx",
      "src/ui/design-system-directory.tsx",
      "src/ui/icon-library-directory.tsx",
      "src/ui/directory-stars.tsx",
    ]) {
      const source = await readFile(file, "utf8");
      assert.equal(source.includes("github-metadata.json"), false, file);
    }
    const skillStars = await readFile("src/ui/skill-stars.astro", "utf8");
    assert.match(skillStars, /data-github-stars=/);
    assert.equal(skillStars.includes("{formatted}"), false);
    const layout = await readFile("src/layouts/Layout.astro", "utf8");
    assert.match(layout, /data-github-stars="ibelick\/ui-skills"/);
    assert.match(layout, /data-star-format="plus"/);
    assert.match(layout, /min-w-\[6ch\]/);
  });

  test("publishes counts as a static file instead of a worker route", async () => {
    await assert.rejects(readFile("src/pages/stars.json.ts", "utf8"));
    const pkg = JSON.parse(await readFile("package.json", "utf8"));
    assert.match(pkg.scripts.prebuild, /write-stars-json/);
    assert.match(pkg.scripts.predev, /write-stars-json/);
    assert.match(await readFile(".gitignore", "utf8"), /public\/stars\.json/);
    assert.deepEqual(
      starsPayload({
        repositories: {
          "ibelick/ui-skills": { stars: 11707, forks: 4 },
          "missing/stars": { forks: 1 },
        },
      }),
      { repositories: { "ibelick/ui-skills": 11707 } },
    );
  });

  test("keeps static assets off the worker and on an upgradable wrangler", async () => {
    const config = await readFile("wrangler.jsonc", "utf8");
    assert.match(config, /"enabled": false/);
    assert.match(config, /"!\/stars\.json"/);
    assert.match(config, /"!\/_astro\/\*"/);
    const pkg = JSON.parse(await readFile("package.json", "utf8"));
    const wrangler = JSON.parse(
      await readFile("node_modules/wrangler/package.json", "utf8"),
    );
    const [major, minor, patch] = wrangler.version.split(".").map(Number);
    assert.equal(major, 4);
    assert.ok(
      minor > 156 || (minor === 156 && patch >= 1),
      wrangler.version,
    );
    const declared = pkg.devDependencies.wrangler.match(/^\^4\.(\d+)\.(\d+)/);
    assert.ok(declared);
    const declaredMinor = Number(declared[1]);
    const declaredPatch = Number(declared[2]);
    assert.ok(
      declaredMinor > 156 || (declaredMinor === 156 && declaredPatch >= 1),
    );
    await assert.rejects(readFile("scripts/patch-wrangler-upload-retry.mjs"));
  });
});
