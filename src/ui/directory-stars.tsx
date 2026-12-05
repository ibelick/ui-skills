import { useEffect, useState } from "react";
import { formatBucketedStarCount } from "../lib/format-stars";
import { loadGithubStars } from "../lib/github-stars-client";

type Props = {
  repository?: string;
};

export default function DirectoryStars({ repository }: Props) {
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    if (!repository) return;
    let cancelled = false;
    loadGithubStars()
      .then((repositories) => {
        if (cancelled) return;
        setLabel(
          formatBucketedStarCount(repositories[repository.toLowerCase()]),
        );
      })
      .catch(() => {
        if (!cancelled) setLabel(null);
      });
    return () => {
      cancelled = true;
    };
  }, [repository]);

  if (!label) return null;

  return (
    <span
      className="type-body-sm text-content-muted inline-flex items-center gap-1"
      aria-label={`${label} GitHub stars`}
    >
      <span aria-hidden="true" className="text-[11px]">
        ★
      </span>
      {label}
    </span>
  );
}
