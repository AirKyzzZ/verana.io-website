import { Scene } from "./Scene";
import "./about.css";

const TERMS = [
  {
    name: "Open standards",
    text: "Every service, organisation, person and AI agent can be verified before the first interaction.",
    instead: "No closed identity silo.",
  },
  {
    name: "Open-source software",
    text: "The code that does the checking is there for anyone to read and run.",
    instead: "No vendor stack.",
  },
  {
    name: "A public network",
    text: "It is permissionless. Anyone can join a trust ecosystem, or build a sovereign one.",
    instead: "No consortium chain you must be admitted to.",
  },
];

function Course({ name, job, stones }: { name: string; job: string; stones: number[] }) {
  return (
    <li className="abp-course">
      <span className="abp-stone abp-stone-text">
        <span className="display abp-course-name">{name}</span>
        <span className="abp-course-job">{job}</span>
      </span>
      {stones.map((size, i) => (
        <i key={i} className="abp-stone" style={{ flexGrow: size }} aria-hidden />
      ))}
    </li>
  );
}

export function Mission() {
  return (
    <section className="abp-mission on-paper">
      <div className="wrap abp-mission-head">
        <h2 className="display abp-statement">
          The web learned to keep a message private. It never learned to prove who sent it.
        </h2>
        <p className="abp-mission-lead">
          Verana’s mission is to make verifiable trust public infrastructure, like DNS or the web
          itself. It is the course that was left out of the wall.
        </p>
      </div>

      <Scene className="abp-wall" amount={0.55}>
        <ol className="abp-courses" role="list">
          <Course name="The web" job="Shows you the page." stones={[3, 5, 4]} />
          <li className="abp-course abp-course-new">
            <span className="abp-stone abp-stone-text">
              <span className="display abp-course-name">Verifiable trust</span>
              <span className="abp-course-job">Tells you who is really there.</span>
            </span>
            <ul className="abp-terms" role="list">
              {TERMS.map((term) => (
                <li key={term.name} className="abp-term">
                  <h3 className="display abp-term-name">{term.name}</h3>
                  <p>{term.text}</p>
                  <p className="abp-term-instead">{term.instead}</p>
                </li>
              ))}
            </ul>
          </li>
          <Course name="Encryption" job="Keeps the message private." stones={[2, 4, 5]} />
          <Course name="DNS" job="Finds the address." stones={[5, 3, 4]} />
        </ol>
      </Scene>
    </section>
  );
}
