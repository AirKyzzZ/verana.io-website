import { buildMetadata } from "../lib/seo";
import { LINKS } from "../lib/site";
import { NextPage } from "../components/page/NextPage";
import { PageTop } from "../components/page/PageTop";
import { AgentStory } from "../components/use-cases/AgentStory";
import { GovernmentStory } from "../components/use-cases/GovernmentStory";
import { IdeaRegister } from "../components/use-cases/IdeaRegister";
import { ObjectsStory } from "../components/use-cases/ObjectsStory";
import { SectorStory } from "../components/use-cases/SectorStory";
import { StoryIndex } from "../components/use-cases/StoryIndex";

export const metadata = buildMetadata({
  title: "Use cases",
  description:
    "One trust infrastructure, many entry points: governments, sectorial ecosystems (health, transport, notaries), connected objects (IoT), and agentic AI, told as concrete stories.",
  path: "/use-cases",
});

export default function UseCases() {
  return (
    <>
      <PageTop
        layout="arch"
        photo="station"
        position="50% 60%"
        title={"One trust infrastructure, many\u00a0entry points"}
        intro="The four below overlap, and you may recognise yourself in several. A bank that reuses identity checks on its customers (KYC) today runs AI agents tomorrow."
      >
        <a href={LINKS.playground} target="_blank" rel="noopener noreferrer" className="btn btn-paper">
          Open the Playground
        </a>
        <a href={LINKS.docs} target="_blank" rel="noopener noreferrer" className="link py-2.5">
          Read the docs
        </a>
      </PageTop>
      <StoryIndex />
      <GovernmentStory />
      <SectorStory />
      <ObjectsStory />
      <AgentStory />
      <IdeaRegister />
      <NextPage
        href="/infrastructure"
        title="Build"
        line="The open stack behind these stories, for the people who build with it."
        photo="mason"
      />
    </>
  );
}
