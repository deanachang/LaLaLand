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

//---------------------------------------------------------------------------------------

import { useState, ChangeEvent, KeyboardEvent, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { searchIndex, SearchItem } from './SearchIndex';

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function Highlighted({ text, query }: { text: string; query: string }) {
  const trimmed = query.trim();
  if (!trimmed) return <>{text}</>;

  const parts = text.split(new RegExp(`(${escapeRegExp(trimmed)})`, 'ig'));

  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <mark
            key={i}
            style={{
              background: '#fde68a',
              color: '#1a1a1a',
              padding: '0 1px',
              borderRadius: 3,
              fontWeight: 600,
            }}
          >
            {part}
          </mark>
        ) : (
          part
        )
      )}
    </>
  );
}

interface SearchBarProps {
  placeholder?: string;
}

interface SearchResult {
  item: SearchItem;
  matchType: 'title' | 'content';
  snippet: string | null;
}

const MAX_CONTENT_MATCHES = 5;
const SNIPPET_RADIUS = 40;

function getSnippet(content: string, keywords: string, query: string): string | null {
  const idx = keywords.indexOf(query);
  if (idx === -1) return null;

  const start = Math.max(0, idx - SNIPPET_RADIUS);
  const end = Math.min(content.length, idx + query.length + SNIPPET_RADIUS);

  const prefix = start > 0 ? '…' : '';
  const suffix = end < content.length ? '…' : '';

  return prefix + content.slice(start, end).trim() + suffix;
}

export function SearchBar({ placeholder = 'Search our wiki...' }: SearchBarProps) {
  const [showResults, setShowResults] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [activeIndex, setActiveIndex] = useState(-1);
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (panelRef.current && !panelRef.current.contains(event.target as Node)) {
        closePalette();
      }
    }
    if (showResults) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showResults]);

  const runSearch = (searchTerm: string) => {
    const trimmed = searchTerm.trim().toLowerCase();
    if (!trimmed) {
      setResults([]);
      setActiveIndex(-1);
      return;
    }

    const titleMatches: SearchResult[] = [];
    const contentMatches: SearchResult[] = [];

    searchIndex.forEach((item) => {
      if (item.title.toLowerCase().includes(trimmed)) {
        titleMatches.push({ item, matchType: 'title', snippet: null });
      } else if (item.keywords.includes(trimmed)) {
        contentMatches.push({
          item,
          matchType: 'content',
          snippet: getSnippet(item.content, item.keywords, trimmed),
        });
      }
    });

    setResults([...titleMatches, ...contentMatches.slice(0, MAX_CONTENT_MATCHES)]);
    setActiveIndex(-1);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    runSearch(value);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      if (activeIndex >= 0 && results[activeIndex]) {
        handleResultClick(results[activeIndex].item.path);
      } else {
        runSearch(query);
      }
    } else if (e.key === 'Escape') {
      closePalette();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1 < results.length ? prev + 1 : prev));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : 0));
    }
  };

  const handleResultClick = (path: string) => {
    navigate(path);
    closePalette();
  };

  const openPalette = () => {
    setShowResults(true);
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  const closePalette = () => {
    setShowResults(false);
    setQuery('');
    setResults([]);
    setActiveIndex(-1);
  };

  const popup = showResults && createPortal(
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(15, 15, 20, 0.55)',
        backdropFilter: 'blur(3px)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
        paddingTop: '12vh',
        zIndex: 2000,
      }}
    >
      <div
        ref={panelRef}
        style={{
          width: 'min(600px, 90vw)',
          background: '#ffffff',
          borderRadius: 16,
          boxShadow: '0 20px 60px rgba(0,0,0,0.3), 0 0 0 1px rgba(0,0,0,0.05)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '16px 18px',
            borderBottom: '1px solid #eef0f2',
          }}
        >

          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            aria-label="Search wiki"
            autoFocus
            style={{
              flex: 1,
              border: 'none',
              padding: 0,
              fontSize: 16,
              outline: 'none',
              background: 'transparent',
              color: '#1a1a1a',
            }}
          />
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#9aa0a6"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ flexShrink: 0 }}
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </div>

        <ul
          style={{
            listStyle: 'none',
            margin: 0,
            padding: query.trim() === '' ? 0 : '8px',
            maxHeight: '55vh',
            overflowY: 'auto',
          }}
        >
          {query.trim() === '' ? null : results.length === 0 ? (
            <li
              style={{
                padding: '32px 16px',
                color: '#9aa0a6',
                textAlign: 'center',
                fontSize: 14,
              }}
            >
              No results for "{query}"
            </li>
          ) : (
            results.map(({ item, matchType, snippet }, i) => (
              <li
                key={i}
                onClick={() => handleResultClick(item.path)}
                onMouseEnter={() => setActiveIndex(i)}
                style={{
                  padding: '10px 12px',
                  borderRadius: 10,
                  cursor: 'pointer',
                  background: activeIndex === i ? '#f4f5f7' : 'transparent',
                  transition: 'background 0.1s ease',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  {/*
                  <span style={{ color: '#c1c4c9', fontSize: 13, flexShrink: 0 }}>
                    {matchType === 'title' ? '📄' : '🔎'}
                  </span>                  
                  */}

                  <span style={{ fontSize: 14.5, fontWeight: 500, color: '#1a1a1a' }}>
                    <Highlighted text={item.title} query={query} />
                  </span>
                </div>
                {matchType === 'content' && snippet && (
                  <div
                    style={{
                      fontSize: 12.5,
                      color: '#767b83',
                      marginTop: 4,
                      marginLeft: 24,
                      lineHeight: 1.5,
                    }}
                  >
                    <Highlighted text={snippet} query={query} />
                  </div>
                )}
              </li>
            ))
          )}
        </ul>
      </div>
    </div>,
    document.body
  );

  return (
    <div className="search-bar-container">
      <button
        onClick={openPalette}
        aria-label="Open search"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          background: '#fafafa',
          border: '1px solid #e2e4e7',
          borderRadius: '10px',
          padding: '6px 14px',
          cursor: 'pointer',
          width: '300px',
          height: '40px',
          textAlign: 'left',
          transition: 'border-color 0.15s ease, background 0.15s ease',
          marginRight: '1rem'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = '#c1c4c9';
          e.currentTarget.style.background = '#fff';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = '#e2e4e7';
          e.currentTarget.style.background = '#fafafa';
        }}
      >
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ flexShrink: 0, color: '#9aa0a6' }}
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>

        <span style={{ color: '#9aa0a6', fontSize: 14, flex: 1 }}>
          {placeholder}
        </span>
      </button>
      {popup}
    </div>
  );
}


//----------------------------------------------------------------------------------

import { useEffect, useRef, useState } from "react";
import "./sidebar.css";

interface Heading {
  id: string;
  text: string;
  level: number; // 2 = h2, 3 = h3, etc.
}

interface TableOfContentsProps {
  /** CSS selector used to find headings inside the content container. */
  headingSelector?: string;
  /** Selector of the scrollable content container to scan. Defaults to the whole document. */
  containerSelector?: string;
  /** Top offset (px) to account for a fixed header when scrolling to a heading. */
  scrollOffset?: number;
}

export default function TableOfContents({
  headingSelector = "h2, h3, h4",
  containerSelector,
  scrollOffset = 80,
}: TableOfContentsProps) {
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [activeId, setActiveId] = useState<string>("");
  const observer = useRef<IntersectionObserver | null>(null);

  // Collect headings from the DOM on mount.
  useEffect(() => {
    const root = containerSelector
      ? document.querySelector(containerSelector)
      : document;
    if (!root) return;

    const nodes = Array.from(
      root.querySelectorAll(headingSelector)
    ) as HTMLElement[];

    const usedIds = new Set<string>();

    const collected: Heading[] = nodes.map((node, index) => {
      if (!node.id) {
        const base =
          node.textContent
            ?.toLowerCase()
            .trim()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, "") || `heading-${index}`;

        let slug = base;
        let n = 2;
        while (usedIds.has(slug)) {
          slug = `${base}-${n++}`;
        }
        node.id = slug;
      }
      usedIds.add(node.id);

      return {
        id: node.id,
        text: node.textContent || "",
        level: Number(node.tagName.substring(1)),
      };
    });

    setHeadings(collected);
  }, [headingSelector, containerSelector]);

  // Track which heading is currently active via IntersectionObserver.
  useEffect(() => {
    if (headings.length === 0) return;

    observer.current?.disconnect();

    observer.current = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
          );

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: `-${scrollOffset}px 0px -70% 0px`,
        threshold: 0,
      }
    );

    headings.forEach((heading) => {
      const el = document.getElementById(heading.id);
      if (el) observer.current?.observe(el);
    });

    return () => observer.current?.disconnect();
  }, [headings, scrollOffset]);

  const handleClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    event.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;

    const top =
      el.getBoundingClientRect().top + window.scrollY - scrollOffset;
    window.scrollTo({ top, behavior: "smooth" });
    setActiveId(id);
    history.pushState(null, "", `#${id}`);
  };

  if (headings.length === 0) return null;

  const minLevel = Math.min(...headings.map((h) => h.level));

  return (
    <nav className="sidebar" aria-label="Table of contents">
      <p className="sidebar-title">JUMP TO...</p>
      <ul className="sidebar-list">
        {headings.map((heading) => {
          const isActive = activeId === heading.id;
          return (
            <li
              key={heading.id}
              className="sidebar-item"
              style={{ paddingLeft: (heading.level - minLevel) * 14 }}
            >
            <a 
                href={`#${heading.id}`}
                className={`sidebar-link${isActive ? " active" : ""}`}
                aria-current={isActive ? "location" : undefined}
                onClick={(e) => handleClick(e, heading.id)}
              >
                <span className="sidebar-dot" aria-hidden="true" />
                <span className="sidebar-label">{heading.text}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

