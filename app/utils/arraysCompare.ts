/**
 * Check if two arrays have the same elements
 */
export function arraysHaveSameElements<T>(a: T[], b: T[]): boolean {
  if (a.length !== b.length) return false;

  // Go through 'a' once and note how many of each item we see
  const counts = new Map<T, number>();
  for (const item of a) {
    counts.set(item, (counts.get(item) ?? 0) + 1);
  }

  // For each item in 'b', subtract 1 from its count value
  for (const item of b) {
    const remaining = counts.get(item);
    // check if missing or if already empty
    if (remaining === undefined || remaining === 0) return false;
    counts.set(item, remaining - 1);
  }

  return true;
}