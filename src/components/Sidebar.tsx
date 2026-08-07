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