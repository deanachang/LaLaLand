import Pages from '../pages.ts';

export interface SearchItem {
  title: string;
  path: string;
  keywords: string; // lowercased extracted text, used for matching
  content: string;  // original-case extracted text, used for display snippets
}

export interface SearchResult {
  item: SearchItem;
  matchType: 'title' | 'content';
  snippet: string | null;
}

/* -------------------------------------------------------------------------- */
/*  1. Load the raw source of every content file (Vite 5+)                     */
/* -------------------------------------------------------------------------- */

const rawContentModules = import.meta.glob('../contents/*.{ts,tsx}', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;

// "Getting Started", "getting-started" and "GettingStarted.tsx" all become "gettingstarted"
const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

const sourcesByName = new Map<string, string>();
for (const [filePath, source] of Object.entries(rawContentModules)) {
  const base = (filePath.split('/').pop() ?? '').replace(/\.[tj]sx?$/, '');
  sourcesByName.set(normalize(base), source);
}

/** Find a content file for a page. Tries the page name, then the last URL segment. */
function findSource(candidates: string[]): string | undefined {
  const keys = candidates.map(normalize).filter(Boolean);

  // 1. exact match on the normalized file name
  for (const key of keys) {
    const hit = sourcesByName.get(key);
    if (hit !== undefined) return hit;
  }
  // 2. loose match (either name contains the other)
  for (const key of keys) {
    for (const [name, source] of sourcesByName) {
      if (name.includes(key) || key.includes(name)) return source;
    }
  }
  return undefined;
}

/* -------------------------------------------------------------------------- */
/*  2. Turn a .tsx page into plain readable text                               */
/* -------------------------------------------------------------------------- */

const ENTITIES: Record<string, string> = {
  '&nbsp;': ' ',
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&#39;': "'",
  '&apos;': "'",
};

/** Drop everything inside { ... }, tolerating unbalanced braces at node edges. */
function stripExpressions(text: string): string {
  let depth = 0;
  let out = '';
  for (const ch of text) {
    if (ch === '{') depth++;
    else if (ch === '}') depth = Math.max(0, depth - 1);
    else if (depth === 0) out += ch;
  }
  return out;
}

/**
 * Keep only the text that sits between JSX tags (">text<").
 * This ignores imports, function bodies, `return (`, props and so on,
 * so searching for "return" or "import" no longer matches every page.
 */
function extractPlainText(source: string): string {
  const cleaned = source
    .replace(/\/\*[\s\S]*?\*\//g, ' ')                           // block + {/* JSX */} comments
    .replace(/^\s*\/\/.*$/gm, ' ')                               // whole-line comments
    .replace(/^\s*import\s[^;'"]*?from\s*['"][^'"]+['"];?/gm, ' ') // import x from '...'
    .replace(/^\s*import\s*['"][^'"]+['"];?/gm, ' ')             // import './x.css'
    .replace(/\{\s*(['"`])([^'"`]*?)\1\s*\}/g, '$2');            // {"literal"} -> literal

  const nodes: string[] = [];
  for (const match of cleaned.matchAll(/>([^<]+)(?=<)/g)) {
    // JSX text can't contain a raw ">", so anything before the last one is leftover
    // from a tag attribute like onClick={() => ...}.
    const text = stripExpressions(match[1]).split('>').pop() ?? '';
    if (/[\p{L}\p{N}]/u.test(text)) nodes.push(text);
  }

  return nodes
    .join(' ')
    .replace(/&#?\w+;/g, (e) => ENTITIES[e] ?? ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/* -------------------------------------------------------------------------- */
/*  3. Build the index from pages.ts                                           */
/* -------------------------------------------------------------------------- */

function makeItem(title: string, path: string): SearchItem {
  const lastSegment = path.split('/').filter(Boolean).pop() ?? '';
  const source = findSource([title, lastSegment]);
  const content = source ? extractPlainText(source) : '';

  if (import.meta.env.DEV && !content) {
    console.warn(`[search] No searchable content found for "${title}" (${path}). Only its title will be searched.`);
  }
  return { title, path, content, keywords: content.toLowerCase() };
}

function buildSearchIndex(): SearchItem[] {
  const index: SearchItem[] = [];

  Pages.forEach((item) => {
    if ('folder' in item && item.folder) {
      item.folder.forEach((subpage) => {
        if (subpage.path) index.push(makeItem(subpage.name ?? subpage.path, subpage.path));
      });
    } else if ('path' in item && item.path) {
      index.push(makeItem(item.name ?? item.path, item.path));
    }
  });

  return index;
}

export const searchIndex = buildSearchIndex();

/* -------------------------------------------------------------------------- */
/*  4. Searching                                                               */
/* -------------------------------------------------------------------------- */

export const MAX_CONTENT_MATCHES = 8;
const SNIPPET_RADIUS = 45;

/** Lowercased, de-duplicated words of a query. "Getting  started" -> ["getting", "started"] */
export function tokenize(query: string): string[] {
  return Array.from(new Set(query.toLowerCase().split(/\s+/).filter(Boolean)));
}

function countOccurrences(haystack: string, needle: string): number {
  let count = 0;
  let from = 0;
  while ((from = haystack.indexOf(needle, from)) !== -1) {
    count++;
    from += needle.length;
  }
  return count;
}

function makeSnippet(item: SearchItem, phrase: string, tokens: string[]): string | null {
  let idx = -1;
  let len = 0;
  // Prefer the exact phrase, then fall back to the first word that appears.
  for (const needle of [phrase, ...tokens]) {
    idx = item.keywords.indexOf(needle);
    if (idx !== -1) {
      len = needle.length;
      break;
    }
  }
  if (idx === -1) return null;

  // Indexes come from the lowercased text; only reuse the original if lengths agree.
  const source = item.content.length === item.keywords.length ? item.content : item.keywords;

  let start = Math.max(0, idx - SNIPPET_RADIUS);
  let end = Math.min(source.length, idx + len + SNIPPET_RADIUS);

  // Snap to word boundaries so we don't cut words in half.
  if (start > 0) {
    const space = source.indexOf(' ', start);
    if (space !== -1 && space < idx) start = space + 1;
  }
  if (end < source.length) {
    const space = source.lastIndexOf(' ', end);
    if (space > idx + len) end = space;
  }

  return (
    (start > 0 ? '…' : '') +
    source.slice(start, end).trim() +
    (end < source.length ? '…' : '')
  );
}

/**
 * Multi-word search: every word must appear (in the title or the page text).
 * Title matches come first, best-ranked first. Content matches follow,
 * ordered by how often the words occur.
 */
export function searchPages(query: string): SearchResult[] {
  const phrase = query.trim().toLowerCase().replace(/\s+/g, ' ');
  if (!phrase) return [];
  const tokens = tokenize(phrase);

  const titleHits: { result: SearchResult; rank: number }[] = [];
  const contentHits: { result: SearchResult; hits: number }[] = [];

  for (const item of searchIndex) {
    const title = item.title.toLowerCase();

    if (tokens.every((t) => title.includes(t))) {
      const rank = title === phrase ? 0 : title.startsWith(phrase) ? 1 : title.includes(phrase) ? 2 : 3;
      titleHits.push({ result: { item, matchType: 'title', snippet: null }, rank });
    } else if (tokens.every((t) => title.includes(t) || item.keywords.includes(t))) {
      const hits = tokens.reduce((sum, t) => sum + countOccurrences(item.keywords, t), 0);
      contentHits.push({
        result: { item, matchType: 'content', snippet: makeSnippet(item, phrase, tokens) },
        hits,
      });
    }
  }

  titleHits.sort((a, b) => a.rank - b.rank || a.result.item.title.localeCompare(b.result.item.title));
  contentHits.sort((a, b) => b.hits - a.hits);

  return [
    ...titleHits.map((h) => h.result),
    ...contentHits.slice(0, MAX_CONTENT_MATCHES).map((h) => h.result),
  ];
}
