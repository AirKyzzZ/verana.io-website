import "../home.css";
import { buildMetadata } from "../lib/seo";
import { searchGraph } from "../lib/graph";
import { NETWORK_APP_URL, NETWORK_NAME } from "../lib/verana";
import { Gate } from "../components/discovery/Gate";
import { ReadAloud } from "../components/discovery/ReadAloud";
import { Readers } from "../components/discovery/Readers";
import { NextPage } from "../components/page/NextPage";
import { PageTop } from "../components/page/PageTop";
import { TrustGraphSearch } from "../components/TrustGraphSearch";

export const metadata = buildMetadata({
  title: "Discovery",
  description:
    "The Trust Graph: discover services and ecosystems by the credentials they hold, scoped to an ecosystem, ranked by trust. A first-class surface for AI-agent discovery.",
  path: "/discovery",
});

export const revalidate = 60;

const START_WITH = "verana";

export default async function Discovery() {
  const initial = await searchGraph({ surface: "Did", freeText: START_WITH }).catch(() => null);

  return (
    <>
      <PageTop
        layout="wide"
        photo="drawers"
        position="50% 100%"
        title="Discover who you can trust"
        intro="Find services and ecosystems by the credentials they hold, look inside one ecosystem, and see the most trusted first."
      />
      <TrustGraphSearch
        network={NETWORK_NAME}
        appUrl={NETWORK_APP_URL}
        startWith={START_WITH}
        initial={initial}
      />
      <Gate />
      <ReadAloud />
      <Readers />
      <NextPage
        href="/use-cases"
        title="Use cases"
        line="What it changes for governments, industries, connected objects and AI agents."
        photo="station"
      />
    </>
  );
}
