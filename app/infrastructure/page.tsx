import "../home.css";
import { VsAgent } from "../components/infrastructure/VsAgent";
import { Stack } from "../components/infrastructure/Stack";
import { PostQuantum } from "../components/infrastructure/PostQuantum";
import { PersonalWallets } from "../components/PersonalWallets";
import { NextPage } from "../components/page/NextPage";
import { PageTop } from "../components/page/PageTop";
import { buildMetadata } from "../lib/seo";
import { LINKS } from "../lib/site";

export const metadata = buildMetadata({
  title: "Infrastructure",
  description:
    "The Verana stack, credentials first: build Verifiable Services with VS-Agent, hold and present credentials with the integrated personal wallets, then the network underneath. Open source, run your own instance.",
  path: "/infrastructure",
});

export const revalidate = 3600;

export default function Infrastructure() {
  return (
    <>
      <PageTop
        layout="arch"
        photo="mason"
        position="52% 60%"
        title="The stack, credentials first"
        intro="Everything that runs Verana is open source. Run the whole stack or any piece of it, in your own datacenter. First the software that issues, holds and checks credentials, then the network underneath."
      >
        <a href={LINKS.docs} target="_blank" rel="noopener noreferrer" className="btn btn-paper">
          Read the docs
        </a>
        <a href="#stack" className="link py-2.5">
          See the network
        </a>
      </PageTop>
      <VsAgent />
      <PersonalWallets />
      <Stack />
      <PostQuantum />
      <NextPage
        href="/about"
        title="About Verana"
        line="Who looks after it, and what is being built next."
        photo="building"
        position="52% 40%"
      />
    </>
  );
}
