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
import './SearchBar.css';

const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.userAgent);

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function SearchIcon({ className, size = 18 }: { className?: string; size?: number }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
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
          <mark key={i} className="search-highlight">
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

  // Stop the page behind the palette from scrolling (matters most on phones).
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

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
      <div className="search-overlay">
        <div ref={panelRef} className="search-panel" role="dialog" aria-modal="true" aria-label="Search">
          <div className={`search-input-row${hasQuery ? ' has-query' : ''}`}>
            <SearchIcon className="search-input-icon" />
            <input
              className="search-input"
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
            />
            {/* Only shown on small screens, where there's no Esc key or visible backdrop */}
            <button type="button" className="search-cancel" onClick={closePalette}>
              Cancel
            </button>
          </div>

          {hasQuery && (
            <ul ref={listRef} id="search-results" role="listbox" className="search-results">
              {results.length === 0 ? (
                <li className="search-empty">No results for "{query.trim()}"</li>
              ) : (
                results.map(({ item, matchType, snippet }, i) => (
                  <li
                    key={item.path}
                    id={`search-result-${i}`}
                    role="option"
                    aria-selected={activeIndex === i}
                    className="search-result"
                    onClick={() => goTo(item.path)}
                    onMouseMove={() => {
                      if (activeIndex !== i) {
                        scrollActiveIntoView.current = false;
                        setActiveIndex(i);
                      }
                    }}
                  >
                    <div className="search-result-header">
                      <span className="search-result-title">
                        <Highlighted text={item.title} query={query} />
                      </span>
                      <span className="search-result-path">{item.path}</span>
                    </div>
                    {matchType === 'content' && snippet && (
                      <div className="search-result-snippet">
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
        className="search-trigger"
        onClick={openPalette}
        aria-label="Open search"
        aria-keyshortcuts={isMac ? 'Meta+K' : 'Control+K'}
      >
        <SearchIcon className="search-trigger-icon" size={17} />
        <span className="search-trigger-label">{placeholder}</span>
        <span className="search-trigger-kbd">{isMac ? '⌘K' : 'Ctrl K'}</span>
      </button>
      {popup}
    </div>
  );
}
