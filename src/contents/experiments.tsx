import { useEffect } from "react";
import TableOfContents from "../components/Sidebar";
import "./universal.css";
import "./protocol.css";
import PdfEmbed from "../components/pdfEmbed";

type ProtocolProps = {
  title: string;
  children: React.ReactNode;
};

function Protocol({ title, children }: ProtocolProps) {
  return (
    <details className="protocol">
      <summary>
        <h3 className="protocol-title">{title}</h3>
        <span className="protocol-icon" aria-hidden="true" />
      </summary>
      <div className="protocol-body">{children}</div>
    </details>
  );
}


export function Experiments() {
  // Open a collapsed protocol when its sidebar link is clicked.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement).closest<HTMLAnchorElement>(
        ".sidebar-link"
      );
      if (!link) return;
      const id = decodeURIComponent(link.getAttribute("href")?.slice(1) ?? "");
      document.getElementById(id)?.closest("details")?.setAttribute("open", "");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <div>
      <TableOfContents
        containerSelector="#content"
        headingSelector="summary > h3"
        scrollOffset={80}
      />

      <article id="content">
        <h2>Lab protocols</h2>
        <p>Click a protocol to expand it.</p>

        <Protocol title="Cell Passaging">
          <PdfEmbed
            src="/tu-eindhoven/Cell%20passaging%20protocol.pdf"
            title="Cell Passaging"
          />
        </Protocol>
      </article>
    </div>
  );
}