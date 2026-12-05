import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const MARKER = "assetUploadAttempt";

const NEEDLE = `      logger.info("\\u{1F300} Starting asset upload...");
      const initializeAssetsResponse = await fetchResult(complianceConfig, url4, {
        headers: { "Content-Type": "application/json" },
        method: "POST",
        body: JSON.stringify({ manifest })
      });`;

const REPLACEMENT = `      logger.info("\\u{1F300} Starting asset upload...");
      let initializeAssetsResponse;
      for (let assetUploadAttempt = 1; ; assetUploadAttempt++) {
        try {
          initializeAssetsResponse = await fetchResult(complianceConfig, url4, {
            headers: { "Content-Type": "application/json" },
            method: "POST",
            body: JSON.stringify({ manifest })
          });
          break;
        } catch (assetUploadError) {
          const assetUploadStatus = assetUploadError?.status;
          const assetUploadRetryable = assetUploadStatus === 502 || assetUploadStatus === 503 || assetUploadStatus === 504 || assetUploadStatus === 524;
          if (!assetUploadRetryable || assetUploadAttempt >= 4) throw assetUploadError;
          logger.warn(\`Asset upload session returned \${assetUploadStatus}. Retrying (\${assetUploadAttempt}/3)...\`);
          const assetUploadDelay = assetUploadError?.retryAfterMs ?? assetUploadAttempt * 5000;
          await new Promise((resolve) => setTimeout(resolve, Math.min(assetUploadDelay, 30000)));
        }
      }`;

export function patchWranglerSource(source) {
  if (source.includes(MARKER) && source.includes("Starting asset upload...")) {
    return { source, status: "patched" };
  }
  if (!source.includes(NEEDLE)) {
    return { source, status: "missing" };
  }
  return {
    source: source.replace(NEEDLE, REPLACEMENT),
    status: "updated",
  };
}

async function main() {
  const file = resolve("node_modules/wrangler/wrangler-dist/cli.js");
  let source;
  try {
    source = await readFile(file, "utf8");
  } catch (error) {
    if (error?.code === "ENOENT") {
      console.warn(
        "Skipping the Wrangler upload retry patch; wrangler is not installed.",
      );
      return;
    }
    throw error;
  }

  const result = patchWranglerSource(source);
  if (result.status === "missing") {
    console.error(
      "Could not patch Wrangler's asset upload session. The installed wrangler no longer matches the expected assets-upload-session call.",
    );
    process.exitCode = 1;
    return;
  }
  if (result.status === "updated") {
    await writeFile(file, result.source);
    console.log(
      "Patched Wrangler to retry a gateway timeout on assets-upload-session.",
    );
  }
}

const isDirectRun =
  process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isDirectRun) {
  await main();
}
