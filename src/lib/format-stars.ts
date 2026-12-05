export const formatStarCount = (count: number) => {
  if (count < 1000) {
    return `${count}+`;
  }

  const rounded = Math.round((count / 1000) * 10) / 10;
  const value = Number.isInteger(rounded)
    ? `${rounded.toFixed(0)}k`
    : `${rounded.toFixed(1)}k`;

  return `${value}+`;
};

/** Coarser buckets used by the directory pages. */
export const formatBucketedStarCount = (stars?: number) => {
  if (!stars) return null;
  if (stars < 1000) return `${Math.floor(stars / 100) * 100}+`;
  if (stars < 10000) {
    return `${(Math.floor(stars / 100) / 10).toFixed(1).replace(".0", "")}k+`;
  }
  return `${Math.floor(stars / 1000)}k+`;
};
