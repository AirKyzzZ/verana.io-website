import { buildMetadata } from "../lib/seo";
import { DEMO_SERVICES } from "../lib/content";
import { LINKS } from "../lib/site";
import { NETWORK_NAME, resolveServiceHost, withIssuers, type ResolvePayload } from "../lib/verana";
import { Conversations } from "../components/identity/Conversations";
import { FrontDoor } from "../components/identity/FrontDoor";
import { LiveProof } from "../components/identity/LiveProof";
import { Street } from "../components/identity/Street";
import { TryIt } from "../components/identity/TryIt";
import { NextPage } from "../components/page/NextPage";
import { PageTop } from "../components/page/PageTop";
import "../components/identity/identity.css";

export const metadata = buildMetadata({
  title: "Verifiable identity",
  description:
    "Verify first, then connect: services are resolvable DIDs, peers trust-resolve each other against the public registry, and a Proof-of-Trust is shown before the first interaction.",
  path: "/identity",
});

const FIRST_LOOKUP_DEADLINE_MS = 10_000;

async function readFirst(): Promise<ResolvePayload | null> {
  const first = DEMO_SERVICES[0];
  if (!("host" in first)) return null;
  const host = first.host.replaceAll("{network}", NETWORK_NAME);
  let timer: ReturnType<typeof setTimeout> | undefined;
  const late = new Promise<null>((done) => {
    timer = setTimeout(() => done(null), FIRST_LOOKUP_DEADLINE_MS);
  });
  try {
    const found = await Promise.race([
      resolveServiceHost(host).then((r) => r && withIssuers(r)),
      late,
    ]);
    return found ? { found: true, network: NETWORK_NAME, ...found } : null;
  } catch (error) {
    console.error("identity page: first lookup failed", error);
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export default async function Identity() {
  const first = await readFirst();

  return (
    <>
      <PageTop
        layout="arch"
        photo="handover"
        title={<>Verify first, then&nbsp;connect</>}
        intro="Verana inverts “connect first, verify later”. Each side checks who the other one is before the first message."
      >
        <a href={LINKS.docs} target="_blank" rel="noopener noreferrer" className="btn btn-paper">
          Read the docs
        </a>
        <a href="#resolve" className="link py-2.5">
          Check a live service
        </a>
      </PageTop>
      <FrontDoor />
      <Street />
      <LiveProof first={first} network={NETWORK_NAME} />
      <Conversations />
      <TryIt />
      <NextPage
        href="/discovery"
        title="Discovery"
        line="Find services by the credentials they hold."
        photo="drawers"
        position="68% 82%"
      />
    </>
  );
}
