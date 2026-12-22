import "../home.css";
import { buildMetadata } from "../lib/seo";
import { MosipCase } from "../components/integrations/MosipCase";
import { YourStack } from "../components/integrations/YourStack";
import { NextPage } from "../components/page/NextPage";
import { PageTop } from "../components/page/PageTop";

export const metadata = buildMetadata({
  title: "Integrations",
  description:
    "Third-party software integrated with Verana. The MOSIP Inji suite issues and verifies Resident ID credentials through the Verana trust layer, in a pilot on the public test network.",
  path: "/integrations",
});

export default function Integrations() {
  return (
    <>
      <PageTop
        title="Software integrated with Verana"
        intro="Verana is built on open standards: DIDs, verifiable credentials, DIDComm and OpenID4VC. So the identity software you already have can integrate with it instead of being replaced."
      />
      <MosipCase />
      <YourStack />
      <NextPage
        href="/infrastructure"
        title="Infrastructure"
        line="Every part of the stack, for the people who build with it."
        photo="mason"
      />
    </>
  );
}
