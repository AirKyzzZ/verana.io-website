import type { EmblemName } from "../components/home/kit/Emblem";

export type ExplorerNode = {
  id: string;
  label: string;
  sub: string;
  emblem: EmblemName;
  x: number;
  row: number;
  detail: string[];
};

export type ExplorerEdge = {
  id: string;
  from: string;
  to: string;
  verb: string;
  caption: string;
  path: [number, number][];
  slip?: { text: string; x: number; y: number; anchor?: "start"; narrow?: boolean };
};

export type ExplorerStep = {
  title: string;
  caption: string;
  focus: string[];
};

export type ExplorerFixture = {
  id: string;
  name: string;
  verb: string;
  intro: string;
  nodes: ExplorerNode[];
  edges: ExplorerEdge[];
  steps: ExplorerStep[];
};

const CERT_BODY =
  "Independent certification body, accredited by the ISO Certification Ecosystem to issue ISO 9001 credentials.";

const ISO_ACCREDITS =
  "The ISO Certification Ecosystem accredits three independent certification bodies as issuers of the ISO 9001 credential.";

const MINISTRY_ACCREDITS =
  "The ministry accredits the regional civil registries as issuers of the Citizen ID.";

const REGISTRIES_ISSUE =
  "Civil registries issue the Citizen ID to citizens, who hold it in their own wallets.";

export const ACME: ExplorerFixture = {
  id: "acme",
  name: "Acme Corp",
  verb: "joins",
  intro:
    "A corporation that joins two ecosystems. The ECS Ecosystem identifies everyone. An ISO certification ecosystem adds a claim that can be proven on top.",
  nodes: [
    {
      id: "ecs",
      label: "ECS Ecosystem",
      sub: "Identity baseline",
      emblem: "network",
      x: 0.5,
      row: 0,
      detail: [
        "Root of the five Essential Credential Schemas (ECS).",
        "Every other ecosystem relies on it to identify and mutually verify the parties of an interaction.",
        "Governed by the Verana Council.",
      ],
    },
    {
      id: "iso",
      label: "ISO Certification Ecosystem",
      sub: "Domain ecosystem",
      emblem: "diploma",
      x: 2.5,
      row: 0,
      detail: [
        "Root of the ISO 9001 Credential schema. It is a domain schema, separate from the five ECS.",
        "Accredits three independent certification bodies as issuers.",
        "Anyone can verify an ISO 9001 claim against the public registry instead of trusting a logo on a web page.",
      ],
    },
    {
      id: "cert1",
      label: "CertBody A",
      sub: "Accredited issuer",
      emblem: "registry",
      x: 1.5,
      row: 1,
      detail: [CERT_BODY],
    },
    {
      id: "cert2",
      label: "CertBody B",
      sub: "Accredited issuer",
      emblem: "registry",
      x: 2.5,
      row: 1,
      detail: [CERT_BODY, "Issued Acme Corp’s ISO 9001 credential after auditing it."],
    },
    {
      id: "cert3",
      label: "CertBody C",
      sub: "Accredited issuer",
      emblem: "registry",
      x: 3.5,
      row: 1,
      detail: [CERT_BODY],
    },
    {
      id: "org",
      label: "Main Organization service",
      sub: "Acme Corp",
      emblem: "bank",
      x: 0.5,
      row: 2,
      detail: [
        "Holder of ECS-Organization: identifies Acme Corp, the legal organisation.",
        "Holder of ECS-Service: identifies this service itself.",
        "Issuer of ECS-Service: identifies Acme’s other services.",
        "Issuer of ECS-Badge: identifies Acme’s employees.",
        "Holder of an ISO 9001 Credential, issued by CertBody B.",
        "All ECS schemas come from the ECS Ecosystem.",
      ],
    },
    {
      id: "support",
      label: "Customer Support service",
      sub: "Holder only",
      emblem: "phone",
      x: 0.5,
      row: 3,
      detail: [
        "Holder of ECS-Service, issued by the Main Organization service.",
        "It is identified and verifiable, but it issues and verifies nothing itself.",
      ],
    },
    {
      id: "agent",
      label: "Corporate AI Agent",
      sub: "Holder and verifier",
      emblem: "agent",
      x: 1.8,
      row: 3,
      detail: [
        "Holder of ECS-Service, issued by the Main Organization service.",
        "Verifier of ECS-Badge: before an employee can use the agent, it checks their badge against the registry.",
        "Verifier of ECS-UserAgent: it also checks that the software connecting to it is a genuine user agent.",
      ],
    },
    {
      id: "users",
      label: "Employees",
      sub: "Badge holders",
      emblem: "work",
      x: 3.4,
      row: 3,
      detail: [
        "Each person holds an ECS-Badge, issued by the Main Organization service.",
        "The software they connect with (their Verifiable User Agent) holds an ECS-UserAgent credential, issued by its product line.",
      ],
    },
  ],
  edges: [
    {
      id: "e-ecs-org",
      from: "ecs",
      to: "org",
      verb: "defines the schemas held by",
      caption:
        "Acme’s Main Organization service holds ECS-Organization and ECS-Service credentials. Their schemas come from the ECS Ecosystem, so anyone can verify who Acme is.",
      path: [
        [0.5, 0.31],
        [0.5, 2.1],
      ],
      slip: { text: "ECS-Org + ECS-Service", x: 0.06, y: 0.98, anchor: "start" },
    },
    {
      id: "e-org-support",
      from: "org",
      to: "support",
      verb: "issues ECS-Service to",
      caption:
        "Acme identifies its own services: the Main Organization service issues an ECS-Service credential to the Customer Support service.",
      path: [
        [0.5, 2.31],
        [0.5, 3.1],
      ],
    },
    {
      id: "e-org-agent",
      from: "org",
      to: "agent",
      verb: "issues ECS-Service to",
      caption:
        "The Corporate AI Agent is identified the same way, with an ECS-Service credential issued by the Main Organization service. The organisation stands behind its agent.",
      path: [
        [0.5, 2.31],
        [0.5, 3],
        [1.8, 3],
        [1.8, 3.1],
      ],
      slip: { text: "ECS-Service", x: 1.15, y: 3 },
    },
    {
      id: "e-org-users",
      from: "org",
      to: "users",
      verb: "issues ECS-Badge to",
      caption:
        "Acme identifies its people: the Main Organization service issues ECS-Badge credentials to employees.",
      path: [
        [0.5, 2.31],
        [0.5, 3],
        [3.4, 3],
        [3.4, 3.1],
      ],
      slip: { text: "ECS-Badge", x: 2, y: 3 },
    },
    {
      id: "e-agent-users",
      from: "agent",
      to: "users",
      verb: "verifies ECS-Badge and ECS-UserAgent of",
      caption:
        "Before an employee can talk to the Corporate AI Agent, the agent verifies their ECS-Badge and their software’s ECS-UserAgent against the registry. Verify first, then connect.",
      path: [
        [1.8, 3.31],
        [3.4, 3.31],
      ],
      slip: { text: "checks Badge + UserAgent", x: 2.58, y: 3.31, narrow: true },
    },
    {
      id: "e-iso-cert1",
      from: "iso",
      to: "cert1",
      verb: "accredits as issuer",
      caption: ISO_ACCREDITS,
      path: [
        [2.5, 0.31],
        [2.5, 1],
        [1.5, 1],
        [1.5, 1.1],
      ],
    },
    {
      id: "e-iso-cert2",
      from: "iso",
      to: "cert2",
      verb: "accredits as issuer",
      caption: ISO_ACCREDITS,
      path: [
        [2.5, 0.31],
        [2.5, 1.1],
      ],
    },
    {
      id: "e-iso-cert3",
      from: "iso",
      to: "cert3",
      verb: "accredits as issuer",
      caption: ISO_ACCREDITS,
      path: [
        [2.5, 0.31],
        [2.5, 1],
        [3.5, 1],
        [3.5, 1.1],
      ],
      slip: { text: "may issue ISO 9001", x: 2.5, y: 0.98 },
    },
    {
      id: "e-cert2-org",
      from: "cert2",
      to: "org",
      verb: "issues ISO 9001 to",
      caption:
        "CertBody B audited Acme and issued its ISO 9001 credential. Acme now proves its certification with a verifiable credential from an accredited body.",
      path: [
        [2.5, 1.31],
        [2.5, 2.31],
        [0.5, 2.31],
      ],
      slip: { text: "ISO 9001", x: 1.6, y: 2.31 },
    },
  ],
  steps: [
    {
      title: "Acme registers itself",
      focus: ["org", "e-ecs-org", "ecs"],
      caption:
        "Acme Corp registers its Main Organization service. It holds ECS-Organization and ECS-Service credentials, so anyone can verify who Acme is and who stands behind the service.",
    },
    {
      title: "It identifies its services",
      focus: ["org", "support", "agent", "e-org-support", "e-org-agent"],
      caption:
        "The Main Organization service issues ECS-Service credentials to the Customer Support service and to the Corporate AI Agent.",
    },
    {
      title: "It identifies its people",
      focus: ["org", "users", "e-org-users"],
      caption: "Employees receive ECS-Badge credentials from the Main Organization service.",
    },
    {
      title: "The AI agent checks first",
      focus: ["agent", "users", "e-agent-users"],
      caption:
        "Services differ by role. Customer Support only holds. The AI Agent also verifies: it checks each employee’s badge and their software’s ECS-UserAgent before any conversation starts.",
    },
    {
      title: "A second ecosystem, for ISO",
      focus: ["iso", "cert1", "cert2", "cert3", "e-iso-cert1", "e-iso-cert2", "e-iso-cert3"],
      caption:
        "The ISO Certification Ecosystem covers one domain. It defines the ISO 9001 credential schema and accredits three independent certification bodies as issuers.",
    },
    {
      title: "Acme proves its certificate",
      focus: ["cert2", "org", "e-cert2-org"],
      caption:
        "One of them, CertBody B, audits Acme and issues its ISO 9001 credential. The certification can now be proven: identity from the ECS Ecosystem, the domain claim from the ISO ecosystem.",
    },
    {
      title: "One company, both ecosystems",
      focus: ["ecs", "iso", "org", "cert2", "e-ecs-org", "e-iso-cert2", "e-cert2-org"],
      caption:
        "Acme is a holder, issuer and verifier in the ECS Ecosystem, and a holder in the ISO Certification Ecosystem. A participant can combine roles in any way it needs.",
    },
  ],
};

export const VERANDIA: ExplorerFixture = {
  id: "verandia",
  name: "Republic of Verandia",
  verb: "builds",
  intro:
    "A government that builds its own ecosystem. It publishes a governance framework, defines a Citizen ID schema (a govID), and accredits who may issue and verify it.",
  nodes: [
    {
      id: "ecs",
      label: "ECS Ecosystem",
      sub: "Identity baseline",
      emblem: "network",
      x: 0.5,
      row: 0,
      detail: [
        "The shared identity baseline. The National Civil Registry holds ECS-Organization and ECS-Service credentials, like any other participant.",
      ],
    },
    {
      id: "goveco",
      label: "Verandia Citizen ID Ecosystem",
      sub: "Domain ecosystem",
      emblem: "citizen",
      x: 2.5,
      row: 0,
      detail: [
        "Publishes the ecosystem governance framework (EGF).",
        "Defines the Citizen ID credential schema. It is a domain schema, separate from the five ECS.",
        "Sets who is accredited to issue and verify, through an accreditation tree.",
      ],
    },
    {
      id: "registry",
      label: "National Civil Registry",
      sub: "Controls the ecosystem",
      emblem: "registry",
      x: 0.5,
      row: 1,
      detail: [
        "The government’s own verifiable service.",
        "Holder of ECS-Organization and ECS-Service (from the ECS Ecosystem).",
        "Controls the Verandia Citizen ID Ecosystem: publishes its governance framework and its credential schema.",
      ],
    },
    {
      id: "ministry",
      label: "Interior Ministry",
      sub: "Issuer grantor",
      emblem: "bank",
      x: 1.5,
      row: 1,
      detail: [
        "The issuer grantor of the Citizen ID schema: it accredits the regional civil registries that issue it.",
      ],
    },
    {
      id: "bank",
      label: "Banks",
      sub: "Accredited verifiers",
      emblem: "bank",
      x: 2.5,
      row: 1,
      detail: [
        "Accredited verifiers of the Citizen ID. Meridian Bank is one of them.",
        "They pay a fee per verification, shared up the accreditation tree: the ecosystem’s built-in business model.",
      ],
    },
    {
      id: "telco",
      label: "Telcos",
      sub: "Accredited verifiers",
      emblem: "phone",
      x: 3.5,
      row: 1,
      detail: ["Accredited verifiers of the Citizen ID, paying per verification like the banks."],
    },
    {
      id: "reg1",
      label: "Civil Registry North",
      sub: "Accredited issuer",
      emblem: "registry",
      x: 0.5,
      row: 2,
      detail: ["Accredited by the Interior Ministry to issue the Citizen ID to citizens."],
    },
    {
      id: "reg2",
      label: "Civil Registry South",
      sub: "Accredited issuer",
      emblem: "registry",
      x: 1.5,
      row: 2,
      detail: ["Accredited by the Interior Ministry to issue the Citizen ID to citizens."],
    },
    {
      id: "citizens",
      label: "Citizens",
      sub: "Citizen ID holders",
      emblem: "citizen",
      x: 1.5,
      row: 3,
      detail: [
        "Each citizen holds a Citizen ID in their wallet and presents it wherever it is accepted: a reusable, verifiable identity. Aria is one of them.",
      ],
    },
  ],
  edges: [
    {
      id: "a-ecs-registry",
      from: "ecs",
      to: "registry",
      verb: "defines the schemas held by",
      caption:
        "The National Civil Registry is itself identified through the ECS Ecosystem: the two credential layers work together.",
      path: [
        [0.5, 0.31],
        [0.5, 1.1],
      ],
      slip: { text: "ECS-Org + ECS-Service", x: 0.06, y: 0.98, anchor: "start" },
    },
    {
      id: "a-registry-goveco",
      from: "registry",
      to: "goveco",
      verb: "controls",
      caption:
        "Verandia controls its own ecosystem: it publishes the governance framework and defines the Citizen ID credential schema.",
      path: [
        [0.5, 1.31],
        [0.5, 0.99],
        [1.5, 0.99],
        [1.5, 0.31],
        [2.5, 0.31],
      ],
      slip: { text: "controls", x: 1.5, y: 0.7 },
    },
    {
      id: "a-goveco-ministry",
      from: "goveco",
      to: "ministry",
      verb: "names as issuer grantor",
      caption:
        "The ecosystem delegates: the Interior Ministry is the issuer grantor, responsible for accrediting issuers.",
      path: [
        [2.5, 0.31],
        [2.5, 1],
        [1.5, 1],
        [1.5, 1.1],
      ],
      slip: { text: "issuer grantor", x: 2, y: 0.99 },
    },
    {
      id: "a-goveco-bank",
      from: "goveco",
      to: "bank",
      verb: "accredits as verifier",
      caption:
        "Banks are accredited verifiers. Each verification is paid, and the fee is distributed up the tree: the ecosystem has a built-in business model.",
      path: [
        [2.5, 0.31],
        [2.5, 1.1],
      ],
    },
    {
      id: "a-goveco-telco",
      from: "goveco",
      to: "telco",
      verb: "accredits as verifier",
      caption: "Telcos are accredited verifiers too, paying per verification like the banks.",
      path: [
        [2.5, 0.31],
        [2.5, 1],
        [3.5, 1],
        [3.5, 1.1],
      ],
      slip: { text: "may verify", x: 2.95, y: 0.99 },
    },
    {
      id: "a-ministry-reg1",
      from: "ministry",
      to: "reg1",
      verb: "accredits as issuer",
      caption: MINISTRY_ACCREDITS,
      path: [
        [1.5, 1.31],
        [1.5, 2],
        [0.5, 2],
        [0.5, 2.1],
      ],
      slip: { text: "may issue", x: 1, y: 1.99 },
    },
    {
      id: "a-ministry-reg2",
      from: "ministry",
      to: "reg2",
      verb: "accredits as issuer",
      caption: MINISTRY_ACCREDITS,
      path: [
        [1.5, 1.31],
        [1.5, 2.1],
      ],
    },
    {
      id: "a-reg1-citizens",
      from: "reg1",
      to: "citizens",
      verb: "issues the Citizen ID to",
      caption: REGISTRIES_ISSUE,
      path: [
        [0.5, 2.31],
        [0.5, 3],
        [1.5, 3],
        [1.5, 3.1],
      ],
      slip: { text: "Citizen ID", x: 1, y: 2.99 },
    },
    {
      id: "a-reg2-citizens",
      from: "reg2",
      to: "citizens",
      verb: "issues the Citizen ID to",
      caption: REGISTRIES_ISSUE,
      path: [
        [1.5, 2.31],
        [1.5, 3.1],
      ],
    },
    {
      id: "a-bank-citizens",
      from: "bank",
      to: "citizens",
      verb: "verifies the Citizen ID of",
      caption:
        "A citizen opens a bank account with their Citizen ID. The bank verifies the credential against the registry in real time, and pays a verification fee that flows up the tree.",
      path: [
        [2.5, 1.31],
        [2.5, 3.31],
        [1.5, 3.31],
      ],
      slip: { text: "checks the Citizen ID", x: 2.85, y: 2.5 },
    },
  ],
  steps: [
    {
      title: "It starts like anyone else",
      focus: ["ecs", "registry", "a-ecs-registry"],
      caption:
        "Verandia is a participant like any other. Its National Civil Registry holds ECS-Organization and ECS-Service credentials from the identity baseline.",
    },
    {
      title: "Then it builds",
      focus: ["registry", "goveco", "a-registry-goveco"],
      caption:
        "Verandia creates the Citizen ID Ecosystem, publishes its governance framework and defines the Citizen ID credential schema.",
    },
    {
      title: "It delegates",
      focus: ["goveco", "ministry", "a-goveco-ministry"],
      caption: "In the accreditation tree, the Interior Ministry becomes the issuer grantor.",
    },
    {
      title: "The ministry names the issuers",
      focus: ["ministry", "reg1", "reg2", "a-ministry-reg1", "a-ministry-reg2"],
      caption: MINISTRY_ACCREDITS,
    },
    {
      title: "Banks and telcos join",
      focus: ["goveco", "bank", "telco", "a-goveco-bank", "a-goveco-telco"],
      caption:
        "They join as accredited verifiers and pay per verification: the business model is built into the ecosystem.",
    },
    {
      title: "Citizens receive their card",
      focus: ["reg1", "reg2", "citizens", "a-reg1-citizens", "a-reg2-citizens"],
      caption:
        "Citizens receive their Citizen ID and hold it in their own wallets: an identity they can reuse and take with them.",
    },
    {
      title: "Aria opens an account",
      focus: ["bank", "citizens", "a-bank-citizens"],
      caption:
        "Aria, a citizen, opens an account at Meridian Bank. The bank verifies her Citizen ID against the registry in real time. Identity comes from the ECS layer, the domain claim from Verandia’s own schema.",
    },
  ],
};

export const EXPLORER_FIXTURES = [ACME, VERANDIA];
