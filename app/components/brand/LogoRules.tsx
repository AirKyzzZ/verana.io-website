import { HEX } from "./inks";

const LOGO = "/images/brand/verana-logo-aubergine.svg";
const MARK = "/images/brand/verana-mark-aubergine.svg#mark";

const MARK_W = 524;
const MARK_H = 501;

function Construction({ of }: { of: "logo" | "mark" }) {
  const width = of === "logo" ? 1965 : MARK_W;
  const [cx, cy] = [width / 2, MARK_H / 2];
  const ghost = `translate(${-MARK_W / 2} ${-MARK_H / 2}) translate(-141 -154)`;
  const sides = [
    `translate(${cx} ${-MARK_H / 2})`,
    `translate(${cx} ${MARK_H * 1.5})`,
    `translate(${-MARK_H / 2} ${cy}) rotate(90)`,
    `translate(${width + MARK_H / 2} ${cy}) rotate(-90)`,
  ];

  return (
    <svg
      viewBox={`${-MARK_H - 6} ${-MARK_H - 6} ${width + MARK_H * 2 + 12} ${MARK_H * 3 + 12}`}
      className="brp-plan"
      data-of={of}
      role="img"
      aria-label="The Verana logo with empty space around it. On every side the space is as wide as the V is high."
    >
      <g className="brp-plan-lines">
        <rect x={-MARK_H} y={-MARK_H} width={width + MARK_H * 2} height={MARK_H * 3} />
        <path
          d={`M0 ${-MARK_H}V${MARK_H * 2}M${width} ${-MARK_H}V${MARK_H * 2}M${-MARK_H} 0H${width + MARK_H}M${-MARK_H} ${MARK_H}H${width + MARK_H}`}
        />
      </g>
      {sides.map((side) => (
        <g key={side} transform={side} className="brp-plan-ghost">
          <use href={MARK} transform={ghost} />
        </g>
      ))}
      <use
        href={of === "logo" ? `${LOGO}#logo` : MARK}
        transform="translate(-141 -154)"
        fill={HEX.Aubergine}
      />
    </svg>
  );
}

const DONTS = [
  {
    title: "Do not recolour it",
    line: "It is aubergine or paper. Nothing else.",
    alt: "The logo in green, crossed out",
    art: <use href={`${LOGO}#logo`} fill={HEX.Green} />,
  },
  {
    title: "Do not skew it",
    line: "Scale the width and the height together.",
    alt: "The logo leaning to one side, crossed out",
    art: <use href={`${LOGO}#logo`} fill={HEX.Aubergine} transform="translate(140 0) skewX(-22) translate(110 0)" />,
  },
  {
    title: "Do not add effects",
    line: "No shadow, no outline, no depth.",
    alt: "The logo with a thick drop shadow, crossed out",
    art: (
      <>
        {Array.from({ length: 14 }, (_, i) => (
          <use key={i} href={`${LOGO}#logo`} fill={HEX.Lilac} x={(14 - i) * 7} y={(14 - i) * 7} />
        ))}
        <use href={`${LOGO}#logo`} fill={HEX.Aubergine} />
      </>
    ),
  },
  {
    title: "Do not change the drawing",
    line: "The V stands on its point, to the left of the name.",
    alt: "The logo with the V upside down after the name, crossed out",
    art: (
      <g fill={HEX.Aubergine}>
        <use href={`${LOGO}#word`} x="-607" />
        <use href={MARK} transform="translate(2247 809) rotate(180)" />
      </g>
    ),
  },
];

export function LogoRules() {
  return (
    <section id="logo" className="brp-logo on-paper">
      <div className="wrap brp-logo-top">
        <h2 className="display h2">The bull-horn V</h2>
        <p className="brp-lead">
          Leave the logo alone in its space. On every side, keep it clear by the height of the V.
        </p>
      </div>
      <div className="wrap">
        <Construction of="logo" />
        <Construction of="mark" />
      </div>
      <div className="brp-grounds">
        <figure className="brp-ground on-purple">
          <img src="/images/brand/verana-logo-paper.svg" alt="Verana logo in paper on purple" width="1965" height="501" loading="lazy" />
        </figure>
        <figure className="brp-ground on-aubergine">
          <img src="/images/brand/verana-logo-paper.svg" alt="Verana logo in paper on aubergine" width="1965" height="501" loading="lazy" />
        </figure>
      </div>
      <div className="wrap brp-inks">
        <p className="display h3">
          Aubergine on light grounds. Paper on purple, on aubergine and on photographs.
        </p>
        <div className="brp-small">
          <img src="/images/brand/verana-logo-aubergine.svg" alt="" width="94" height="24" />
          <p>The smallest it may be: 24&nbsp;px on screen, 8&nbsp;mm in&nbsp;print.</p>
        </div>
      </div>
      <ul className="wrap brp-donts">
        {DONTS.map((item) => (
          <li key={item.title} className="brp-dont">
            <div>
              <h3 className="display brp-dont-title">{item.title}</h3>
              <p>{item.line}</p>
            </div>
            <svg viewBox="101 104 2085 611" role="img" aria-label={item.alt}>
              {item.art}
              <path d="M101 715L2186 104" className="brp-strike" />
            </svg>
          </li>
        ))}
      </ul>
    </section>
  );
}
