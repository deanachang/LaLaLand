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