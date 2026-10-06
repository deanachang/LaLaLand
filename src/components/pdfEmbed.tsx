import "./PdfEmbed.css";

type PdfEmbedProps = {
  src: string;
  title: string;
};

export default function PdfEmbed({ src, title }: PdfEmbedProps) {
  return (
    <figure className="pdf-embed">
      <object data={src} type="application/pdf" width="100%" height="100%">
        <iframe src={src} title={title} width="100%" height="100%" style={{ border: 0 }} />
        <p>
          Your browser can’t show this inline.{" "}
          <a href={src} target="_blank" rel="noreferrer">Open {title}</a>
        </p>
      </object>
      <figcaption>
        <a href={src} target="_blank" rel="noreferrer">Download {title} (PDF)</a>
      </figcaption>
    </figure>
  );
}