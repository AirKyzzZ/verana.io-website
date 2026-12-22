export const AGENT_JOBS = [
  {
    name: "Identifier",
    text: "Gives your service a resolvable DID, a public identifier anyone can look up.",
  },
  {
    name: "Credentials",
    text: "Manages its credentials and its Linked Verifiable Presentations, the ones anyone may see.",
  },
  {
    name: "Trust checks",
    text: "Resolves trust before every exchange.",
  },
  {
    name: "Registry work",
    text: "Runs the registry operations for you.",
  },
];

type SpecEntry = { name: string; plain: string; terms: [string, string][] };

export const AGENT_SPEC: SpecEntry[] = [
  {
    name: "Holder, issuer and verifier",
    plain: "One runtime plays all three roles, under the accreditation of an ecosystem.",
    terms: [
      ["Holder", "Holds its own credentials"],
      ["Issuer", "Issues credentials to peers"],
      ["Verifier", "Verifies what others present"],
      ["Revocation", "Supported on every rail"],
    ],
  },
  {
    name: "Dual transport",
    plain: "Two ways to exchange credentials, in the same agent.",
    terms: [
      ["DIDComm", "Issue Credential v2, Present Proof v2, vt-flow"],
      ["OpenID4VCI, OpenID4VP", "SD-JWT VC, DCQL, Presentation Exchange"],
      ["Revocation", "Token Status List"],
    ],
  },
  {
    name: "The right format for each credential",
    plain: "A public proof and a private one do not need the same format.",
    terms: [
      ["Public", "JSON-LD Linked VPs, with their digest anchored on chain"],
      ["Unlinkable", "AnonCreds, where two presentations must not be linked"],
      ["OpenID4VC", "SD-JWT VC, for interoperability"],
    ],
  },
  {
    name: "Ecosystem-driven lifecycle",
    plain:
      "What an ecosystem decides on chain reaches the wallet by itself, through the vt-flow protocol. No polling.",
    terms: [
      ["Onboarded", "Onboarding a participant triggers issuance"],
      [
        "Revoked",
        "The credential is revoked, the change is pushed to the holder, and it is cleaned up automatically",
      ],
    ],
  },
  {
    name: "Trust resolution built in",
    plain: "The other side is checked against the Verana registry before it is accepted.",
    terms: [
      ["Checked", "Every DIDComm connection and every OpenID4VP presentation"],
      ["Method", "Proof-of-Trust, on both transports"],
      ["No proof", "Fail closed: the exchange is refused"],
    ],
  },
  {
    name: "Any service shape",
    plain: "A chat, an agent or an API, all declared under one DID.",
    terms: [
      ["Services", "Chat services on Hologram, MCP servers, A2A agents, plain HTTP APIs"],
      ["Hosting", "Docker, on your own machines"],
      ["Control", "REST admin API, NestJS and JS clients"],
      ["Extension", "Plugin architecture"],
    ],
  },
];
