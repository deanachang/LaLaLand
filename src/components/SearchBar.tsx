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
            style={{ background: '#fff3b0', padding: '0 1px', borderRadius: 2 }}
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
const SNIPPET_RADIUS = 40; // chars of context on each side of the match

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
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    runSearch(value);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      runSearch(query);
    } else if (e.key === 'Escape') {
      closePalette();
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
  };

  const popup = showResults && createPortal(
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.45)',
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
          width: 'min(560px, 90vw)',
          background: '#fff',
          borderRadius: 12,
          boxShadow: '0 12px 40px rgba(0,0,0,0.25)',
          overflow: 'hidden',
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
          className="form-control"
          style={{
            width: '100%',
            border: 'none',
            borderBottom: '1px solid #eee',
            borderRadius: 0,
            padding: '14px 16px',
            fontSize: 15,
            outline: 'none',
            boxSizing: 'border-box',
          }}
        />
        <ul
        style={{
            listStyle: 'none',
            margin: 0,
            padding: '6px',
            maxHeight: '50vh',
            overflowY: 'auto',
        }}
        >
        {query.trim() === '' ? null : results.length === 0 ? (
            <li style={{ padding: '10px 12px', color: '#888' }}>
            No results found.
            </li>
        ) : (
            results.map(({ item, matchType, snippet }, i) => (
            <li
                key={i}
                onClick={() => handleResultClick(item.path)}
                style={{
                padding: '10px 12px',
                borderRadius: 8,
                cursor: 'pointer',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = '#f1f3f5')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
            >
                <span>
                  <Highlighted text={item.title} query={query} />
                </span>
                {matchType === 'content' && snippet && (
                <div style={{ fontSize: 12.5, color: '#888', marginTop: 2, lineHeight: 1.4 }}>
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
          background: '#fff',
          border: '2px solid #ddd',
          borderRadius: '20px',
          padding: '6px 14px',
          cursor: 'pointer',
          width: '300px',
          height: '40px',
          textAlign: 'left',
        }}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ flexShrink: 0, color: '#888' }}
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>

        <span style={{ color: '#888', fontSize: 14 }}>
          {placeholder}
        </span>
      </button>
      {popup}
    </div>    
  );
}

