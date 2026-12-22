import Link from "next/link";

const FILES = [
  { file: "verana-logo-aubergine", title: "Logo", line: "For light grounds", dark: false, width: 1965 },
  { file: "verana-logo-paper", title: "Logo", line: "For dark grounds", dark: true, width: 1965 },
  { file: "verana-mark-aubergine", title: "The V alone", line: "For light grounds", dark: false, width: 524 },
  { file: "verana-mark-paper", title: "The V alone", line: "For dark grounds", dark: true, width: 524 },
];

export const PRESS_KIT = "/images/brand/verana-press-kit.zip";

export function Downloads() {
  return (
    <section id="downloads" className="brp-down on-lilac" aria-labelledby="downloads-title">
      <div className="wrap brp-down-in">
        <div className="brp-down-copy">
          <h2 id="downloads-title" className="display h2">
            Take the files
          </h2>
          <p>
            The press kit holds the logo in SVG and PNG, the colours, the typefaces and the CSS
            values.
          </p>
          <a href={PRESS_KIT} download className="btn btn-primary">
            Download the press kit
          </a>
          <p className="brp-licence">
            The Verana name and logo are licensed CC-BY 4.0. See the{" "}
            <Link href="/terms" className="link">
              terms of use
            </Link>
            .
          </p>
        </div>
        <ul className="brp-files">
          {FILES.map(({ file, title, line, dark, width }) => (
            <li key={file}>
              <span className="brp-file-view" data-dark={dark}>
                <img src={`/images/brand/${file}.svg`} alt="" width={width} height="501" loading="lazy" />
              </span>
              <span className="brp-file-name">
                <span className="display">{title}</span>
                <span>{line}</span>
              </span>
              <span className="brp-file-links">
                {["svg", "png"].map((ext) => (
                  <a
                    key={ext}
                    href={`/images/brand/${file}.${ext}`}
                    download
                    className="link"
                    aria-label={`${title}, ${line.toLowerCase()}, ${ext.toUpperCase()}`}
                  >
                    {ext.toUpperCase()}
                  </a>
                ))}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
