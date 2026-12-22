import { Keystone } from "../home/kit/Keystone";
import { PagePhoto, type PagePhotoName } from "../page/PagePhoto";
import "./story-index.css";

const STORIES: {
  id: string;
  name: string;
  line: string;
  photo: PagePhotoName;
  position: string;
}[] = [
  {
    id: "governments",
    name: "Governments",
    line: "Citizens prove who they are once, and every service can rely on it.",
    photo: "parliament",
    position: "44% 50%",
  },
  {
    id: "sectors",
    name: "Sector ecosystems",
    line: "Diplomas, ISO certificates and badges that any partner can verify.",
    photo: "library",
    position: "50% 50%",
  },
  {
    id: "objects",
    name: "Connected objects",
    line: "Devices prove they are genuine before they connect to the network.",
    photo: "pylons",
    position: "76% 50%",
  },
  {
    id: "agents",
    name: "Agentic AI",
    line: "Agents prove who operates them and who they act for, before they get access.",
    photo: "server-hall",
    position: "50% 50%",
  },
];

export function StoryIndex() {
  return (
    <nav aria-label="The four stories" className="uci on-paper bg-bg">
      <div className="wrap">
        <ol className="uci-list" role="list">
          {STORIES.map((story) => (
            <li key={story.id}>
              <a href={`#${story.id}`} className="uci-row">
                <span className="uci-door">
                  <PagePhoto name={story.photo} alt="" sizes="320px" position={story.position} />
                  <Keystone />
                </span>
                <span className="display uci-name">{story.name}</span>
                <span className="uci-line">{story.line}</span>
                <svg viewBox="0 0 24 48" className="uci-arrow" aria-hidden>
                  <path d="M12 0V45M2 35l10 10 10-10" fill="none" stroke="currentColor" strokeWidth="2" />
                </svg>
              </a>
            </li>
          ))}
        </ol>
        <p className="uci-note">
          Each one is a worked story. The Republic of Verandia, Acme Corp and everyone else in
          them are fictional, and they are the same cast as in the examples on the Ecosystems
          page.
        </p>
      </div>
    </nav>
  );
}
