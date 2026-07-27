import Pages from "../pages.ts";

export interface SearchItem {
  title: string;
  path: string;
  keywords: string; // lowercased extracted text, used for matching
  content: string;  // original-case extracted text, used for display snippets
}

// Raw source of every content file, read at build time (Vite-only feature).
const rawContentModules = import.meta.glob('../contents/*.{ts,tsx}', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;

// Strip JSX/TS syntax down to readable text.
function extractPlainText(source: string, lowercase = true): string {
  const cleaned = source
    .replace(/^\s*(import|export)\s.*$/gm, ' ')  // drop import/export lines
    .replace(/<\/?[a-zA-Z][^>]*>/g, ' ')           // drop JSX tags
    .replace(/[{}]/g, ' ')                         // drop expression braces
    .replace(/\s+/g, ' ')
    .trim();
  return lowercase ? cleaned.toLowerCase() : cleaned;
}

// Match a page (by name) to its content file, and extract both versions of its text.
// Adjust the matching rule if your filenames don't line up with item.name.
function findContentFor(key: string): { keywords: string; content: string } {
  const match = Object.entries(rawContentModules).find(([filePath]) =>
    filePath.toLowerCase().includes(key.toLowerCase())
  );
  if (!match) return { keywords: '', content: '' };

  const content = extractPlainText(match[1], false);
  const keywords = content.toLowerCase();
  return { keywords, content };
}

function buildSearchIndex(): SearchItem[] {
  const index: SearchItem[] = [];

  Pages.forEach((item) => {
    if ("folder" in item && item.folder) {
      item.folder.forEach((subpage) => {
        if (subpage.path) {
          index.push({
            title: subpage.name,
            path: subpage.path,
            ...findContentFor(subpage.name),
          });
        }
      });
    } else if ("path" in item && item.path) {
      index.push({
        title: item.name,
        path: item.path,
        ...findContentFor(item.name),
      });
    }
  });

  return index;
}

export const searchIndex = buildSearchIndex();

console.log(searchIndex.find(i => i.title === 'Contribution'));

{/*
import Pages from "../pages.ts";

export interface SearchItem {
  title: string;
  path: string;
  keywords: string; // extracted plain-text content of the page, lowercased
}

// Pull the raw source of every file in ./contents so we can search inside it.
// Vite 5+: use { eager: true, query: '?raw', import: 'default' }
// Older Vite: use { eager: true, as: 'raw' }
const rawContentModules = import.meta.glob('../contents/*.{ts,tsx}', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;

// Strip JSX/TS syntax down to readable text.
function extractPlainText(source: string): string {
  return source
    .replace(/^\s*(import|export)\s.*$/gm, ' ')   // drop import/export lines
    .replace(/<\/?[a-zA-Z][^>]*>/g, ' ')            // drop JSX tags
    .replace(/[{}]/g, ' ')                          // drop expression braces
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

// Match a page (by name) to its content file. Adjust the matching rule below
// if your filenames don't line up with the page name (e.g. use item.path instead).
function findContentFor(key: string): string {
  const match = Object.entries(rawContentModules).find(([filePath]) =>
    filePath.toLowerCase().includes(key.toLowerCase())
  );
  return match ? extractPlainText(match[1]) : '';
}

function buildSearchIndex(): SearchItem[] {
  const index: SearchItem[] = [];

  Pages.forEach((item) => {
    if ("folder" in item && item.folder) {
      item.folder.forEach((subpage) => {
        if (subpage.path) {
          index.push({
            title: subpage.name,
            path: subpage.path,
            keywords: findContentFor(subpage.name),
          });
        }
      });
    } else if ("path" in item && item.path) {
      index.push({
        title: item.name,
        path: item.path,
        keywords: findContentFor(item.name),
      });
    }
  });

  return index;
}

export const searchIndex = buildSearchIndex();
 */}

{/*
import Pages from "../pages.ts";

export interface SearchItem {
  title: string;
  path: string;
  keywords: string; // extra searchable text, e.g. page content summary
}

function buildSearchIndex(): SearchItem[] {
  const index: SearchItem[] = [];

  Pages.forEach((item) => {
    if ("folder" in item && item.folder) {
      item.folder.forEach((subpage) => {
        if (subpage.path) {
          index.push({
            title: subpage.name,
            path: subpage.path,
            keywords: subpage.name.toLowerCase(),
          });
        }
      });
    } else if ("path" in item && item.path) {
      index.push({
        title: item.name,
        path: item.path,
        keywords: item.name.toLowerCase(),
      });
    }
  });

  return index;
}

export const searchIndex = buildSearchIndex();  
*/}