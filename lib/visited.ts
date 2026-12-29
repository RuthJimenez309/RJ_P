const KEY = "museum-visited";

export function readVisited(): string[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(value) ? value.filter((v): v is string => typeof v === "string") : [];
  } catch {
    return [];
  }
}

export function markVisited(slug: string) {
  try {
    localStorage.setItem(KEY, JSON.stringify([...new Set([...readVisited(), slug])]));
  } catch {
    // Storage can be blocked; the counter is optional.
  }
}
