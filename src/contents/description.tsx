import TableOfContents from "../components/Sidebar";
import "./universal.css";


export function Description() {
  return (
    <div>
      <TableOfContents containerSelector="#content" scrollOffset={80} />

      <article id="content">
        <h2>Overview</h2>

      </article>
    </div>
  );
}