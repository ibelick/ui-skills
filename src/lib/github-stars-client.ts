import { formatStarCount } from "./format-stars";

export type StarFormat = "plain" | "plus";

type StarsPayload = {
  repositories?: Record<string, number>;
};

let pending: Promise<Record<string, number>> | undefined;

export function loadGithubStars(): Promise<Record<string, number>> {
  pending ??= fetch("/stars.json")
    .then(async (response) => {
      if (!response.ok) {
        throw new Error(`stars.json returned ${response.status}`);
      }
      const payload = (await response.json()) as StarsPayload;
      return payload.repositories ?? {};
    })
    .catch((error: unknown) => {
      pending = undefined;
      throw error;
    });
  return pending;
}

export function formatLoadedStarCount(stars: number, format: StarFormat) {
  const formatted = formatStarCount(stars);
  return format === "plus" ? formatted : formatted.replace(/\+$/, "");
}

/** Fill placeholders rendered without a number so star refreshes do not rewrite page HTML. */
export async function fillGithubStarPlaceholders(root: ParentNode = document) {
  const nodes = [...root.querySelectorAll<HTMLElement>("[data-github-stars]")];
  if (nodes.length === 0) return;

  let repositories: Record<string, number>;
  try {
    repositories = await loadGithubStars();
  } catch {
    return;
  }

  for (const node of nodes) {
    const repository = node.dataset.githubStars?.toLowerCase();
    if (!repository) continue;
    const stars = repositories[repository];
    if (!Number.isInteger(stars)) continue;
    const text = formatLoadedStarCount(
      stars,
      node.dataset.starFormat === "plus" ? "plus" : "plain",
    );
    const value =
      node.querySelector<HTMLElement>("[data-github-stars-value]") ?? node;
    value.textContent = text;
    if (node !== value) {
      const label = `${text} GitHub stars on ${repository}`;
      if (node.hasAttribute("aria-label"))
        node.setAttribute("aria-label", label);
      if (node.hasAttribute("title")) node.setAttribute("title", label);
    }
  }
}
