import "./universal.css";
import TableOfContents from "../components/Sidebar";

export function Parts() {
    return (
    <div>
      <TableOfContents containerSelector="#content" scrollOffset={80} />
      <article id="content">
        <h2>Overview</h2>
        <p>hello
        </p>
      </article>
    </div>
    );
}