import "../home.css";
import { buildMetadata } from "../lib/seo";
import { Council } from "../components/about/Council";
import { Foundation } from "../components/about/Foundation";
import { Mission } from "../components/about/Mission";
import { Stewards } from "../components/about/Stewards";
import { NextPage } from "../components/page/NextPage";
import { PageTop } from "../components/page/PageTop";
import { Roadmap } from "../components/Roadmap";
import { LINKS } from "../lib/site";

export const metadata = buildMetadata({
  title: "About",
  description:
    "Vision and mission of Verana, the open, public, neutral trust infrastructure; the roles of the Verana Foundation and the Verana Council; owned by no one. Plus the roadmap to mainnet.",
  path: "/about",
});

export default function About() {
  return (
    <>
      <PageTop
        layout="wide"
        photo="building"
        position="50% 12%"
        title="The trust layer the internet never had"
        intro="Verana is open, public, neutral infrastructure. It lets people, organisations, services and AI agents prove who they are and check each other before they connect."
      >
        <a href={LINKS.docs} target="_blank" rel="noopener noreferrer" className="btn btn-paper">
          Read the docs
        </a>
        <a href="#roadmap" className="link py-2.5">
          See the roadmap
        </a>
      </PageTop>
      <Mission />
      <Stewards />
      <Foundation />
      <Council />
      <Roadmap />
      <NextPage
        href="/ecosystems"
        title="Ecosystems"
        line="See how a group sets its own rules and decides who may take part."
        photo="chamber"
      />
    </>
  );
}
