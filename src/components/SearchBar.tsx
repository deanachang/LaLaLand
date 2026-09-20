import {
  useState,
  useEffect,
  useRef,
  useMemo,
  useCallback,
  type ChangeEvent,
  type KeyboardEvent,
} from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { searchPages, tokenize } from './SearchIndex';

const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.userAgent);

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Highlights every word of the query inside `text`. */
function Highlighted({ text, query }: { text: string; query: string }) {
  const tokens = tokenize(query).sort((a, b) => b.length - a.length);
  if (tokens.length === 0) return <>{text}</>;

  // With a capture group, split() puts the matches at the odd indexes.
  const parts = text.split(new RegExp(`(${tokens.map(escapeRegExp).join('|')})`, 'gi'));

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

export function SearchBar({ placeholder = 'Search our wiki...' }: SearchBarProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate();
  const panelRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  // Only auto-scroll the list for keyboard navigation, not when the mouse hovers a row.
  const scrollActiveIntoView = useRef(true);

  const hasQuery = query.trim() !== '';
  const results = useMemo(() => searchPages(query), [query]);

  const openPalette = useCallback(() => {
    setQuery('');
    setActiveIndex(0);
    setOpen(true);
  }, []);

  const closePalette = useCallback(() => {
    setOpen(false);
    setQuery('');
    setActiveIndex(0);
  }, []);

  // Cmd/Ctrl + K toggles the palette from anywhere.
  useEffect(() => {
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) closePalette();
        else openPalette();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, openPalette, closePalette]);

  // Click on the dimmed backdrop closes the palette.
  useEffect(() => {
    if (!open) return;
    const onMouseDown = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) closePalette();
    };
    document.addEventListener('mousedown', onMouseDown);
    return () => document.removeEventListener('mousedown', onMouseDown);
  }, [open, closePalette]);

  // Keep the highlighted row visible while arrowing through a long list.
  useEffect(() => {
    if (!scrollActiveIntoView.current) return;
    listRef.current
      ?.querySelector<HTMLElement>('[aria-selected="true"]')
      ?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex, results]);

  const goTo = (path: string) => {
    navigate(path);
    closePalette();
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    scrollActiveIntoView.current = true;
    setQuery(e.target.value);
    setActiveIndex(0);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing) return; // don't hijack IME input

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        if (results.length) {
          scrollActiveIntoView.current = true;
          setActiveIndex((i) => (i + 1) % results.length);
        }
        break;
      case 'ArrowUp':
        e.preventDefault();
        if (results.length) {
          scrollActiveIntoView.current = true;
          setActiveIndex((i) => (i - 1 + results.length) % results.length);
        }
        break;
      case 'Enter': {
        e.preventDefault();
        const selected = results[activeIndex];
        if (selected) goTo(selected.item.path);
        break;
      }
      case 'Escape':
        e.preventDefault();
        closePalette();
        break;
    }
  };

  const popup =
    open &&
    createPortal(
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
          role="dialog"
          aria-modal="true"
          aria-label="Search"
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
              borderBottom: hasQuery ? '1px solid #eef0f2' : 'none',
            }}
          >
            <input
              type="text"
              value={query}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
              placeholder={placeholder}
              aria-label="Search wiki"
              role="combobox"
              aria-expanded={hasQuery && results.length > 0}
              aria-controls="search-results"
              aria-autocomplete="list"
              aria-activedescendant={results[activeIndex] ? `search-result-${activeIndex}` : undefined}
              autoComplete="off"
              spellCheck={false}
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
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </div>

          {hasQuery && (
            <ul
              ref={listRef}
              id="search-results"
              role="listbox"
              style={{
                listStyle: 'none',
                margin: 0,
                padding: 8,
                maxHeight: '55vh',
                overflowY: 'auto',
              }}
            >
              {results.length === 0 ? (
                <li
                  style={{
                    padding: '32px 16px',
                    color: '#9aa0a6',
                    textAlign: 'center',
                    fontSize: 14,
                  }}
                >
                  No results for "{query.trim()}"
                </li>
              ) : (
                results.map(({ item, matchType, snippet }, i) => (
                  <li
                    key={item.path}
                    id={`search-result-${i}`}
                    role="option"
                    aria-selected={activeIndex === i}
                    onClick={() => goTo(item.path)}
                    onMouseMove={() => {
                      if (activeIndex !== i) {
                        scrollActiveIntoView.current = false;
                        setActiveIndex(i);
                      }
                    }}
                    style={{
                      padding: '10px 12px',
                      borderRadius: 10,
                      cursor: 'pointer',
                      background: activeIndex === i ? '#f4f5f7' : 'transparent',
                      transition: 'background 0.1s ease',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'baseline',
                        justifyContent: 'space-between',
                        gap: 12,
                      }}
                    >
                      <span style={{ fontSize: 14.5, fontWeight: 500, color: '#1a1a1a' }}>
                        <Highlighted text={item.title} query={query} />
                      </span>
                      <span style={{ fontSize: 12, color: '#b0b5bb', flexShrink: 0 }}>{item.path}</span>
                    </div>
                    {matchType === 'content' && snippet && (
                      <div
                        style={{
                          fontSize: 12.5,
                          color: '#767b83',
                          marginTop: 4,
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
          )}

        </div>
      </div>,
      document.body
    );

  return (
    <div className="search-bar-container">
      <button
        type="button"
        onClick={openPalette}
        aria-label="Open search"
        aria-keyshortcuts={isMac ? 'Meta+K' : 'Control+K'}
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
          marginRight: '1rem',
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
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>

        <span style={{ color: '#9aa0a6', fontSize: 14, flex: 1 }}>{placeholder}</span>
        <span style={{ color: '#b0b5bb', fontSize: 12 }}>{isMac ? '⌘K' : 'Ctrl K'}</span>
      </button>
      {popup}
    </div>
  );
}
