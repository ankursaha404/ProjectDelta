import type { Service } from "@/types/service";
import type { Project } from "@/types/project";

export type SearchResultType = "service" | "project";

export interface SearchResult {
  type: SearchResultType;
  id: string;
  title: string;
  description: string;
  href: string;
  score: number;
}

export interface SearchItem {
  type: SearchResultType;
  id: string;
  title: string;
  description: string;
  body: string;
  href: string;
}

const MIN_QUERY_LENGTH = 2;

function normalize(value: string): string {
  return value.toLowerCase().trim();
}

/**
 * Score how well a query matches a piece of text.
 * Higher is better; 0 means no match.
 */
function scoreMatch(query: string, text: string): number {
  const normalizedText = normalize(text);
  const normalizedQuery = normalize(query);

  if (!normalizedText || !normalizedQuery) return 0;
  if (normalizedText === normalizedQuery) return 100;
  if (normalizedText.startsWith(normalizedQuery)) return 75;
  if (normalizedText.includes(normalizedQuery)) return 50;

  const queryWords = normalizedQuery.split(/\s+/).filter(Boolean);
  const matchedWords = queryWords.filter((word) => normalizedText.includes(word));
  if (matchedWords.length > 0) {
    return Math.round((matchedWords.length / queryWords.length) * 40);
  }

  return 0;
}

export function buildSearchIndex(services: Service[], projects: Project[]): SearchItem[] {
  return [
    ...services.map((s) => ({
      type: "service" as const, id: s.id, title: s.title,
      description: s.shortDescription, body: s.description, href: `/services/${s.slug}`,
    })),
    ...projects.map((p) => ({
      type: "project" as const, id: p.id, title: p.title,
      description: p.summary, body: p.description, href: `/projects/${p.slug}`,
    })),
  ];
}

/**
 * Search titles and descriptions of published services and projects.
 * Returns results sorted by relevance score, descending.
 */
export function search(query: string, index: SearchItem[]): SearchResult[] {
  const trimmed = query.trim();
  if (trimmed.length < MIN_QUERY_LENGTH) return [];

  return index
    .map(({ body, ...item }) => ({
      ...item,
      score: Math.max(
        scoreMatch(trimmed, item.title) * 2,
        scoreMatch(trimmed, item.description),
        scoreMatch(trimmed, body) * 0.5,
      ),
    }))
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score);
}

/**
 * Group flat search results by type, preserving relevance order within
 * each group. Useful for rendering a sectioned search overlay.
 */
export function groupSearchResults(results: SearchResult[]) {
  return {
    services: results.filter((r) => r.type === "service"),
    projects: results.filter((r) => r.type === "project"),
  };
}
