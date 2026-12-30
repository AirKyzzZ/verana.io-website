import { PagePhoto } from "../page/PagePhoto";
import { GRAPH_URL } from "../../lib/graph";
import { LINKS } from "../../lib/site";
import "./readers.css";

const READERS = [
  {
    name: "People",
    text: "Through a browser or a wallet that checks for them, called a Verifiable User Agent.",
  },
  {
    name: "AI agents",
    text: "They ask over the API or an MCP server. Every result carries verifiable provenance, so an agent can check it before it acts on it.",
  },
  {
    name: "Search engines",
    text: "They index the open graph.",
  },
  {
    name: "Auditors",
    text: "They use it for analytics and compliance.",
  },
];

const DOORS = [
  { name: "GraphQL", text: "The discovery API, for searching the graph." },
  { name: "MCP", text: "Model Context Protocol, the way AI agents call outside tools." },
  { name: "REST Q1-Q4", text: "Questions put straight to the resolver." },
];

export function Readers() {
  return (
    <section className="disp-readers on-paper">
      <PagePhoto
        name="library"
        alt=""
        sizes="(min-width: 64rem) 90vw, 160vw"
        position="50% 50%"
        className="disp-hall"
      />
      <div className="wrap disp-readers-in">
        <h2 className="display h2">Who asks the graph</h2>
        <ul className="disp-readers-list">
          {READERS.map((reader) => (
            <li key={reader.name}>
              <h3 className="display">{reader.name}</h3>
              <p>{reader.text}</p>
            </li>
          ))}
        </ul>
        <div className="disp-doors">
          <h3 className="display h3">Three ways to ask</h3>
          <dl>
            {DOORS.map((door) => (
              <div key={door.name}>
                <dt className="font-mono">{door.name}</dt>
                <dd>{door.text}</dd>
              </div>
            ))}
          </dl>
          <div className="disp-doors-act">
            <a href={LINKS.docs} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Read the docs
            </a>
            <a href={`${GRAPH_URL}/docs`} target="_blank" rel="noopener noreferrer" className="link">
              Trust Graph API
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
