import TableOfContents from "../components/Sidebar";
import "./universal.css";


export function Sustainability() {
  return (
    <div>
      <TableOfContents containerSelector="#content" scrollOffset={80} />

      <article id="content">
        <h2>SDG Goal 3: Good Health and Well-Being </h2>
        <p>Our project supports SDG 3: “Ensure healthy lives and promote well-being for all at all ages.” Our engineered system responds to relevant biomarkers to trigger localized immunosuppression, aiming to protect the transplanted organ while limiting effects on the rest of the immune system. Through this approach, we hope to reduce the side effects associated with immunosuppressive drugs and improve transplant recipients’ quality of life.  
        </p>
        <br/>

        <h2>SDG Goal 4: Quality Education </h2>
        <p>Our educational initiatives align with SDG 4, particularly Target 4.5, which calls for equal access to education for vulnerable groups, including people with disabilities. We aim to make synthetic biology more accessible by offering different ways to learn: </p>
        <ul>
          <li><strong>Instagram educational post</strong>: Our free, interactive quizzes break scientific concepts into short questions, letting people test their understanding and learn as they go.</li>
          <li><strong>Board game</strong>: We offer a hands-on, interactive way to explore synthetic biology, providing an alternative format that may support some neurodivergent learners and people with learning difficulties. </li>
          <li><strong>Quizzy Extension</strong>: Users can explore iGEM projects and other websites through summaries, quizzes and a built-in AI-bot, helping them engage with information at their own pace.</li>
        </ul>
        <p>Through these tools, we aim to reduce learning barriers and encourage participation across different backgrounds and learning needs. </p>
        <br/>
        <h2>SDG Goal 9: Industry, Innovation, and Infrastructure</h2>
        <p>Our project aligns with SDG 9, particularly Target 9.5, which supports scientific research and technological innovation. By investigating how engineered biological systems can respond to transplant-related biomarkers, we aim to contribute to scientific understanding and the development of a more targeted therapeutic strategy. 
          
          <br/><br/>The value of our research extends beyond a future treatment. By documenting our design decisions, experimental methods and findings, we help future iGEM teams and the wider research community understand our results, identify limitations and build on our approach. </p>
        <br/>
        <h2>SDG Goal 17: Partnerships for the Goals </h2>
        <p>Developing a transplant therapy requires scientific expertise, clinical insight and an understanding of patient experiences. Our project aligns with SDG 17 by bringing these perspectives together through collaboration and shared knowledge.  
          <br/><br/>Through meetings with experts and post-transplant patients, we refined our project’s direction. The resulting improvements are documented on our <a href="https://2026.igem.wiki/tu-eindhoven/engineering">Engineering page</a>, while our <a href="https://2026.igem.wiki/tu-eindhoven/human-practices">Integrated Human Practices page</a> details who we consulted and how their feedback informed our work.</p>
        <br/>
        <h2>Reference</h2>
        <ol>
          <li>United Nations. (2015). The 17 sustainable development goals. United Nations. <a href="https://sdgs.un.org/goals">https://sdgs.un.org/goals</a>  </li>
        </ol>

      </article>
    </div>
  );
}