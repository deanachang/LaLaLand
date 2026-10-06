import { useState, type KeyboardEvent, type CSSProperties } from "react";
import "./parts.css";
import TableOfContents from "../components/Sidebar";
import "./universal.css";


import binder from "../assets/binder_.png";
import core from "../assets/core3.png";
import tf from "../assets/tfactor.png";

/**
 * Interactive synNotch anatomy diagram.
 * Click (or tab + Enter) a receptor component to see what it does
 * and which variants can go in that slot.
 *
 * The receptor is built from image assets layered on a CSS stage.
 * The stage keeps a fixed 560 x 600 aspect ratio and every piece is
 * positioned in percentages of that box, so the whole thing scales
 * with its container. To nudge a piece, edit the --x / --y / --w
 * custom properties in the CSS below.
 *
 * Pieces without art yet (target marker, cut sites, DNA site, output
 * gene) are drawn in CSS and marked with a comment.
 */

type PartId = "tag" | "binder" | "stick" | "tf" | "re" | "gene";

interface Option {
  name: string;
  description: string;
}

interface Part {
  title: string;
  role: string;
  color: string; // css custom property name
  body: string[];
  optionsHeading: string;
  options: Option[];
  note: string;
}

const PARTS: Record<PartId, Part> = {
  tag: {
    title: "Tag",
    role: "Text",
    color: "--c-tag",
    body: [
      "something, more text",
    ],
    optionsHeading: "What we put in this slot:",
    options: [
      {
        name: "Myc",
        description:
          "Bla bla bla bla bla bla bla.Bla bla bla bla bla bla bla.",
      },
      {
        name: "FLAG",
        description:
          "Bla bla bla bla bla bla bla.Bla bla bla bla bla bla bla.",
      },
    ],
    note: " add additional notes if needed",
  },


  binder: {
    title: "Binding Sites",
    role: "the grabbing end · interchangeable",
    color: "--c-binder",
    body: [
      "Whatever explanation needed",
    ],
    optionsHeading: "What we put in this slot:",
    options: [
      { name: "anti-GFP",  
        description: "Bla bla bla bla bla bla bla." 
      },

      { name: "anti-CD19", 
        description: "Bla bla bla bla bla bla bla." 
      },

      {
        name: "anti-HLA-A2 - fab?",
        description: "Bla bla bla bla bla bla bla..",
      },
      
      { name: "anti-VCAM1 - cameloid ab",  
        description: "Bla bla bla bla bla bla bla.." 
      },
    ],
    note: "more text, can delete this code line if not needed",
  },
  
  stick: {
    title: "Notch core",
    role: "the stick · holds the binder and the message together",
    color: "--c-stick",
    body: [
      "explanation or smth",
    ],
    optionsHeading: "What we put in this slot:",
    options: [
      {
        name: "SynNotch",
        description:
          "Bla bla bla bla bla bla bla.Bla bla bla bla bla bla bla.Bla bla bla bla bla bla bla.Bla bla bla bla bla bla bla.",
      },
    ],
    note: "“synNotch” is just this middle section with a chosen binder on top and a chosen message underneath.",
  },
  tf: {
    title: "Transcription factor",
    role: "the message · decides which gene turns on",
    color: "--c-tf",
    body: [
      "something.",
    ],
    optionsHeading: "What we put in this slot:",
    options: [
      { name: "Gal4VP64", 
        description: "Bla bla bla bla bla bla bla.Bla bla bla bla bla bla bla.Bla bla bla bla bla bla bla." },
      { name: "tetR", 
        description: "Bla bla bla bla bla bla bla.Bla bla bla bla bla bla bla.Bla bla bla bla bla bla bla." },
    ],
    note: "Our two receptors must use different factors. If both released the same one, the first gate alone would make the payload and the AND gate would collapse into an OR gate.",
  },
  re: {
    title: "Response element",
    role: "the landing site on the DNA",
    color: "--dna",
    body: [
      "A short stretch of DNA we place directly in front of the output gene. The transcription factor binds here and nowhere else in the genome. Lock and key: each factor has its own.",
    ],
    optionsHeading: "What we put in this slot:",
    options: [
      { name: "UAS", description: "The matching site for Gal4–VP64." },
      { name: "TRE / tetO", description: "The matching site for tTA." },
    ],
    note: "Pairing matters more than the specific names: whichever factor goes in the receptor, its own site goes in front of the gene.",
  },
  gene: {
    title: "Reporters",
    role: "what the cell builds once the gate opens",
    color: "--dna",
    body: [
      "Reports smth ig",
    ],
    optionsHeading: "What we put in this slot:",
    options: [
      {
        name: "mCherry",
        description:
          " roses are red",
      },
      {
        name: "tBPF",
        description:
          "violets are blue",
      },
      {
        name: "IL-10",
        description: "and i guess il-10 supresses too what stupid joke",
      },
    ],
    note: "Chaining one receptor's output into the next receptor is what turns two detectors into an AND gate.",
  },
};

export function Parts() {
  const [selected, setSelected] = useState<PartId | null>(null);
  const part = selected ? PARTS[selected] : null;

  const onKey = (id: PartId) => (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setSelected(id);
    }
  };

  // position: --x / --y are the centre of the piece, --w its width,
  // all as a percentage of the 560 x 600 scene.
  const bind = (id: PartId, style: CSSProperties, extra = "") => ({
    type: "button" as const,
    className: `sn-part${extra ? ` ${extra}` : ""}${selected === id ? " is-sel" : ""}${
      selected && selected !== id ? " is-dim" : ""
    }`,
    style,
    "aria-pressed": selected === id,
    "aria-label": PARTS[id].title,
    onClick: () => setSelected(id),
    onKeyDown: onKey(id),
  });

  return (
    <div>
      <TableOfContents containerSelector="#content" scrollOffset={80} />

      <article id="content">
        <h2>Parts</h2>
        <div className="sn">
          <div className="sn-wrap">
            <div className="sn-stage">
              <div className="sn-board">
                <div className="sn-scene">
                  {/* backdrop: two cells and the membranes between them */}

                  <div className="sn-cell is-lower" />
                  <div className="sn-mem is-bottom" />
                  <span className="sn-caption is-ours">Our engineered cell</span>

                  {/* nucleus and DNA */}
                  <div className="sn-nucleus" />
                  <span className="sn-caption is-nucleus">Nucleus</span>
                  <div className="sn-dna" />
                  <div className="sn-trail" />

                  {/* tag — no artwork yet, drawn in CSS */}
                  <button
                    {...bind("tag", { "--x": "39%", "--y": "16.5%", "--w": "5.7%", height: "5.3%" } as CSSProperties)}
                  >
                    <img src={binder} alt="" />
                  </button>
                  <span className="sn-tag is-right" style={{ "--lx": "60%", "--ly": "18%" } as CSSProperties}>
                    <b>Tag</b>
                    <span>forgot what it does, but myc thing</span>
                  </span>

                  {/* binder — binder_.png */}
                  <button {...bind("binder", { "--x": "50%", "--y": "22%", "--w": "21%" } as CSSProperties)}>
                    <img src={binder} alt="" />
                  </button>
                  <span className="sn-tag is-right" style={{ "--lx": "56%", "--ly": "25.5%" } as CSSProperties}>
                    <b>Binder</b>
                    <span>the grabbing end</span>
                  </span>

                  {/* notch core — core3.png, sized by height so it crosses the membrane */}
                  <button
                    {...bind("stick", { "--x": "50%", "--y": "40%", "--h": "30%" } as CSSProperties, "is-core")}
                  >
                    <img src={core} alt="" />
                  </button>
                  <span className="sn-tag is-left" style={{ "--rx": "56%", "--ly": "32%" } as CSSProperties}>
                    <b>Notch core</b>
                    <span>the “stick”</span>
                  </span>


                  {/* transcription factor — tfactor.png */}
                  <button {...bind("tf", { "--x": "50%", "--y": "56%", "--w": "15%" } as CSSProperties)}>
                    <img src={tf} alt="" />
                  </button>
                  <span className="sn-tag is-right" style={{ "--lx": "57%", "--ly": "52.2%" } as CSSProperties}>
                    <b>Transcription factor</b>
                    <span>message</span>
                  </span>

                  {/* response element and output gene — no artwork yet, drawn in CSS */}
                  <button
                    {...bind("re", { "--x": "36%", "--y": "78.3%", "--w": "10%", height: "6%" } as CSSProperties)}
                  >
                    {/** <span className="sn-shape as-box">Site</span>*/}
                    
                  </button>
                  <span className="sn-tag is-under" style={{ "--lx": "36%", "--ly": "85%" } as CSSProperties}>
                    <span>where the message lands</span>
                  </span>

                  <button
                    {...bind("gene", { "--x": "57.5%", "--y": "78.3%", "--w": "27.8%", height: "6%" } as CSSProperties)}
                  >
                    <span className="sn-shape as-box">Reporters</span>
                  </button>
                  <span className="sn-tag is-under" style={{ "--lx": "57.5%", "--ly": "85%" } as CSSProperties}>
                    <span>whatever we want it to make</span>
                  </span>
                </div>
              </div>

              <aside className="sn-panel" aria-live="polite">
                {part ? (
                  <>
                    <h3>
                      <span className="sn-swatch" style={{ background: `var(${part.color})` } as CSSProperties} />
                      {part.title}
                    </h3>
                    {/** <p className="sn-role">{part.role}</p>*/}
                    
                    {part.body.map((text, i) => (
                      <p key={i}>{text}</p>
                    ))}
                    <p className="sn-optshead">{part.optionsHeading}</p>
                    <ul className="sn-opts">
                      {part.options.map((o) => (
                        <li key={o.name}>
                          <span className="sn-nm">{o.name}</span>
                          <span className="sn-ds">{o.description}</span>
                        </li>
                      ))}
                    </ul>

                    {/**<p className="sn-ask">{part.note}</p> */}
                  </>
                ) : (
                  <>
                    <h2>Click on a part</h2>
                    <p className="sn-role">bla bla bla</p>
                    <p className="sn-hint"> something </p>
                  </>
                )}
              </aside>
            </div>

            <p className="sn-foot">
                footnote ig
            </p>
          </div>
        </div>
        <h2>Next section</h2>
      </article>
    </div>


  );
}
