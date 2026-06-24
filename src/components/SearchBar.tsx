import { useState, ChangeEvent, KeyboardEvent, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { searchIndex, SearchItem } from './SearchIndex';

interface SearchBarProps {
  placeholder?: string;
}

export function SearchBar({ placeholder = 'Search our wiki...' }: SearchBarProps) {
  const [showResults, setShowResults] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchItem[]>([]);
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Close on outside click (inside the portal panel only)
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
    const matches = searchIndex.filter((item) =>
      item.keywords.includes(trimmed)
    );
    setResults(matches);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    runSearch(value); // live filtering as you type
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
            results.map((item, i) => (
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
                {item.title}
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
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: '8px',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      </button>
      {popup}
    </div>
  );
}

/*
import { useState, ChangeEvent, KeyboardEvent, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { searchIndex, SearchItem } from './SearchIndex';

interface SearchBarProps {
  placeholder?: string;
}

export function SearchBar({ placeholder = 'Search the wiki...' }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchItem[]>([]);
  const [showResults, setShowResults] = useState(false);
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Close on outside click (checks the portal panel, not the original container)
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (panelRef.current && !panelRef.current.contains(event.target as Node)) {
        setShowResults(false);
      }
    }
    if (showResults) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showResults]);

  // Close on Escape
  useEffect(() => {
    function handleEscape(e: globalThis.KeyboardEvent) {
      if (e.key === 'Escape') setShowResults(false);
    }
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  const runSearch = (searchTerm: string) => {
    const trimmed = searchTerm.trim().toLowerCase();
    if (!trimmed) {
      setResults([]);
      return;
    }
    const matches = searchIndex.filter((item) =>
      item.keywords.includes(trimmed)
    );
    setResults(matches);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    runSearch(e.target.value); // live search instead of waiting for Enter
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      runSearch(query);
    }
  };

  const handleResultClick = (path: string) => {
    navigate(path);
    setShowResults(false);
    setQuery('');
    setResults([]);
  };

  const openPalette = () => {
    setShowResults(true);
    // Focus the (portal-rendered) input on next tick
    setTimeout(() => inputRef.current?.focus(), 0);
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
        zIndex: 1000,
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
          className="form-control search-bar-input"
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
          className="search-results-dropdown"
          style={{
            listStyle: 'none',
            margin: 0,
            padding: '6px',
            maxHeight: '50vh',
            overflowY: 'auto',
          }}
        >
          {query.trim() === '' ? null : results.length === 0 ? (
            <li className="search-no-results" style={{ padding: '10px 12px', color: '#888' }}>
              No results found.
            </li>
          ) : (
            results.map((item, i) => (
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
                {item.title}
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
      <input
        type="text"
        value=""
        onChange={() => {}}
        onFocus={openPalette}
        onClick={openPalette}
        placeholder={placeholder}
        aria-label="Search wiki"
        className="form-control search-bar-input"
        readOnly
      />
      {popup}
    </div>
  );
}


*/