import TableOfContents from "../components/Sidebar";
import "./universal.css";


export function Implementation() {
  return (
    <div>
      <TableOfContents containerSelector="#content" scrollOffset={80} />

      <article id="content">
        <h2>Heading </h2>
        <p>Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.
        </p>
        <br/>

        <h2>Heading </h2>
        <p>Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos. 
        </p>
        <br/>
        
        <h2>Reference</h2>
        <ol>
          <li>United Nations. (2015). The 17 sustainable development goals. United Nations. <a href="https://sdgs.un.org/goals">https://sdgs.un.org/goals</a>  </li>
        </ol>

      </article>
    </div>
  );
}