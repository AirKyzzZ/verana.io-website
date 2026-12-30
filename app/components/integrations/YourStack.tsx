import { LINKS } from "../../lib/site";
import { Scene } from "../about/Scene";
import { stonePath } from "../about/arc";
import "./integrations.css";

const RING = { total: 7, inner: 210, outer: 330, joint: 6 };
const KEY = 3;
const KEYSTONE = stonePath(KEY, { ...RING, outer: 356 });

const COURSES = ["Your credential platform", "OpenID4VC", "DIDComm"];

export function YourStack() {
  return (
    <section className="itp-stack on-purple">
      <div className="wrap itp-stack-in">
        <div className="itp-stack-copy">
          <h2 className="display h2">Integrate your stack</h2>
          <p className="itp-stack-text">
            Building on OpenID4VC, DIDComm or an existing credential platform? Keep it. Verana adds
            the trust layer without replacing what you run.
          </p>
          <div className="itp-stack-actions">
            <a href={LINKS.docs} target="_blank" rel="noopener noreferrer" className="btn btn-paper">
              Read the docs
            </a>
            <a
              href={LINKS.discord}
              target="_blank"
              rel="noopener noreferrer"
              className="link itp-stack-link"
            >
              Ask on Discord
            </a>
          </div>
        </div>

        <Scene className="itp-gate" delays={[500]} amount={0.6}>
          <svg viewBox="-336 -372 672 372" className="itp-gate-ring" role="img" aria-label="The Verana keystone closes an arch that stands on the stack you already run">
            {Array.from({ length: RING.total }, (_, i) =>
              i === KEY ? null : <path key={i} d={stonePath(i, RING)} fill="#c9b4ff" />
            )}
            <g className="itp-gate-key">
              <path d={KEYSTONE} fill="#1b0836" />
              <text y="-272" textAnchor="middle" fill="#ffffff">
                Verana
              </text>
            </g>
          </svg>
          <ul className="itp-courses" role="list">
            {COURSES.map((name) => (
              <li key={name} className="display itp-course">
                {name}
              </li>
            ))}
          </ul>
        </Scene>
      </div>
      <div className="itp-stack-floor" aria-hidden />
    </section>
  );
}
