export type ActorKind = "person" | "wallet" | "agent" | "registry";

export type FlowActor = { id: string; label: string; who: string; kind: ActorKind };

export type FlowMessage = {
  type: "msg";
  from: string;
  to: string;
  label: string;
  kind: "msg" | "reply" | "verified" | "session";
  plain: string;
  carries: "question" | "cards" | "card" | "seal" | "yes" | "talk";
  proves?: string;
};

export type FlowNote = { type: "note"; over: [string, string]; label: string; plain: string };

export type FlowStep = FlowMessage | FlowNote;

export type Flow = {
  id: string;
  eyebrow: string;
  title: string;
  lead: string;
  intro: string;
  actors: FlowActor[];
  steps: FlowStep[];
};

export const FLOWS: Flow[] = [
  {
    id: "vua-vs",
    eyebrow: "Verifiable User Agent to Verifiable Service",
    title: "A person connects to a service",
    lead: "The app checks the service, the person says yes, then the service checks the app.",
    intro:
      "An AG-UI compatible frontend (a Verifiable User Agent) connects to an enterprise AI agent (a Verifiable Service). The frontend resolves the agent’s DID, checks its ECS-Service and ECS-Org or ECS-Persona credentials and their issuers, and shows a Proof-of-Trust. After the user accepts, it opens a DIDComm session, presents an ECS-UserAgent credential (and optionally an ECS-Badge for the human), then the AG-UI session is bootstrapped over the DIDComm session.",
    actors: [
      { id: "user", label: "User", who: "the person", kind: "person" },
      { id: "vua", label: "Frontend (VUA)", who: "the app they use", kind: "wallet" },
      { id: "vs", label: "AI Agent (VS)", who: "the service", kind: "agent" },
      { id: "vpr", label: "Public Registry", who: "the public list", kind: "registry" },
    ],
    steps: [
      {
        type: "msg",
        from: "vua",
        to: "vs",
        label: "resolve DID, read DID Document",
        kind: "msg",
        plain: "The app looks up the agent’s address and reads what is published there.",
        carries: "question",
      },
      {
        type: "msg",
        from: "vs",
        to: "vua",
        label: "Linked VPs (ECS-Service + ECS-Org/Persona)",
        kind: "reply",
        plain: "The agent answers with two cards: which service it is, and who runs it.",
        carries: "cards",
      },
      {
        type: "msg",
        from: "vua",
        to: "vpr",
        label: "trust resolution (TRQP): issuers accredited?",
        kind: "msg",
        plain:
          "The app asks the registry: were these cards signed by someone allowed to sign them?",
        carries: "question",
      },
      {
        type: "msg",
        from: "vpr",
        to: "vua",
        label: "verified, recursive to the ecosystem root",
        kind: "verified",
        plain: "The registry says yes, all the way up to the root of the ecosystem.",
        carries: "seal",
        proves: "vs",
      },
      {
        type: "msg",
        from: "vua",
        to: "user",
        label: "show Proof-of-Trust",
        kind: "msg",
        plain:
          "The app shows the person who they are about to talk to. This is the Proof-of-Trust.",
        carries: "cards",
      },
      {
        type: "msg",
        from: "user",
        to: "vua",
        label: "accept",
        kind: "reply",
        plain: "The person accepts.",
        carries: "yes",
      },
      {
        type: "msg",
        from: "vua",
        to: "vs",
        label: "open DIDComm session",
        kind: "session",
        plain: "The app opens a DIDComm session, the channel for everything that follows.",
        carries: "talk",
      },
      {
        type: "msg",
        from: "vs",
        to: "vua",
        label: "request ECS-UserAgent",
        kind: "msg",
        plain: "Now it is the agent’s turn. It asks the app for its card.",
        carries: "question",
      },
      {
        type: "msg",
        from: "vua",
        to: "vs",
        label: "present ECS-UserAgent (+ optional ECS-Badge)",
        kind: "reply",
        plain: "The app shows its own card, and a badge for the person if there is one.",
        carries: "card",
      },
      {
        type: "msg",
        from: "vs",
        to: "vpr",
        label: "verify ECS-UserAgent issuer accredited",
        kind: "msg",
        plain: "The agent asks the registry: was this card signed by someone allowed to sign it?",
        carries: "question",
      },
      {
        type: "msg",
        from: "vpr",
        to: "vs",
        label: "verified, genuine VUA",
        kind: "verified",
        plain: "The registry says yes. This is a genuine app.",
        carries: "seal",
        proves: "vua",
      },
      {
        type: "msg",
        from: "vua",
        to: "vs",
        label: "bootstrap AG-UI session over DIDComm",
        kind: "session",
        plain: "Both sides are checked. The person and the agent can talk.",
        carries: "talk",
      },
    ],
  },
  {
    id: "vs-vs",
    eyebrow: "Verifiable Service to Verifiable Service",
    title: "A service connects to another service",
    lead: "Two AI agents from two companies check each other, then start working together.",
    intro:
      "An AI agent from Company A connects to an AI agent from Company B (both Verifiable Services). Each verifies the credentials the other presents in its DID Document (ECS-Service plus ECS-Org or ECS-Persona, as Linked Verifiable Presentations). If both agree, a DIDComm session starts and an A2A session is bootstrapped over it.",
    actors: [
      { id: "a", label: "AI Agent A (Company A)", who: "a service", kind: "agent" },
      { id: "b", label: "AI Agent B (Company B)", who: "another service", kind: "agent" },
      { id: "vpr", label: "Public Registry", who: "the public list", kind: "registry" },
    ],
    steps: [
      {
        type: "msg",
        from: "a",
        to: "b",
        label: "resolve DID, read DID Document",
        kind: "msg",
        plain: "Agent A looks up agent B’s address.",
        carries: "question",
      },
      {
        type: "msg",
        from: "b",
        to: "a",
        label: "Linked VPs (ECS-Service + ECS-Org/Persona)",
        kind: "reply",
        plain: "Agent B answers with two cards: which service it is, and who runs it.",
        carries: "cards",
      },
      {
        type: "msg",
        from: "b",
        to: "a",
        label: "resolve DID, read DID Document",
        kind: "msg",
        plain: "Agent B looks up agent A’s address in turn.",
        carries: "question",
      },
      {
        type: "msg",
        from: "a",
        to: "b",
        label: "Linked VPs (ECS-Service + ECS-Org/Persona)",
        kind: "reply",
        plain: "Agent A answers with its own two cards.",
        carries: "cards",
      },
      {
        type: "msg",
        from: "a",
        to: "vpr",
        label: "trust resolution: B issuers accredited?",
        kind: "msg",
        plain: "Agent A asks the registry: were B’s cards signed by someone allowed to sign them?",
        carries: "question",
      },
      {
        type: "msg",
        from: "b",
        to: "vpr",
        label: "trust resolution: A issuers accredited?",
        kind: "msg",
        plain: "Agent B asks the same about A’s cards.",
        carries: "question",
      },
      {
        type: "msg",
        from: "vpr",
        to: "a",
        label: "verified",
        kind: "verified",
        plain: "The registry says yes to agent A. B is who it says it is.",
        carries: "seal",
        proves: "b",
      },
      {
        type: "msg",
        from: "vpr",
        to: "b",
        label: "verified",
        kind: "verified",
        plain: "The registry says yes to agent B. A is who it says it is.",
        carries: "seal",
        proves: "a",
      },
      {
        type: "note",
        over: ["a", "b"],
        label: "both agree",
        plain: "Both agents agree to go on.",
      },
      {
        type: "msg",
        from: "a",
        to: "b",
        label: "open DIDComm session",
        kind: "session",
        plain: "Agent A opens a DIDComm session with agent B.",
        carries: "talk",
      },
      {
        type: "msg",
        from: "a",
        to: "b",
        label: "bootstrap A2A session over DIDComm",
        kind: "session",
        plain: "The two agents start working together.",
        carries: "talk",
      },
    ],
  },
  {
    id: "vua-vua",
    eyebrow: "Verifiable User Agent to Verifiable User Agent",
    title: "Two people open a private connection",
    lead: "Here the connection comes first, by QR code. The two apps then check each other.",
    intro:
      "Alice and Bob use a chat application (each a Verifiable User Agent) and want a private peer-to-peer DIDComm connection. Alice shows a QR code, an out-of-band DIDComm invitation, that Bob scans. Once connected, both agents present an ECS-UserAgent credential, and each verifies through the public registry that the credential’s issuer is accredited, so each knows the other is a legitimate user agent. They can then optionally share more credentials over the channel.",
    actors: [
      { id: "alice", label: "Alice’s VUA", who: "the app Alice uses", kind: "wallet" },
      { id: "bob", label: "Bob’s VUA", who: "the app Bob uses", kind: "wallet" },
      { id: "vpr", label: "Public Registry", who: "the public list", kind: "registry" },
    ],
    steps: [
      {
        type: "msg",
        from: "alice",
        to: "bob",
        label: "show QR, out-of-band DIDComm invitation",
        kind: "msg",
        plain: "Alice shows a QR code. It is an invitation to connect.",
        carries: "card",
      },
      {
        type: "msg",
        from: "bob",
        to: "alice",
        label: "scan, establish DIDComm connection",
        kind: "session",
        plain: "Bob scans it. The two apps are now connected.",
        carries: "talk",
      },
      {
        type: "msg",
        from: "alice",
        to: "bob",
        label: "request ECS-UserAgent",
        kind: "msg",
        plain: "Alice’s app asks Bob’s app for its card.",
        carries: "question",
      },
      {
        type: "msg",
        from: "bob",
        to: "alice",
        label: "present ECS-UserAgent",
        kind: "reply",
        plain: "Bob’s app shows its card.",
        carries: "card",
      },
      {
        type: "msg",
        from: "alice",
        to: "vpr",
        label: "verify ECS-UserAgent issuer accredited",
        kind: "msg",
        plain: "Alice’s app asks the registry: was this card signed by someone allowed to sign it?",
        carries: "question",
      },
      {
        type: "msg",
        from: "vpr",
        to: "alice",
        label: "verified",
        kind: "verified",
        plain: "The registry says yes. Bob’s app is genuine.",
        carries: "seal",
        proves: "bob",
      },
      {
        type: "msg",
        from: "bob",
        to: "alice",
        label: "request ECS-UserAgent",
        kind: "msg",
        plain: "Now the other way round. Bob’s app asks Alice’s app for its card.",
        carries: "question",
      },
      {
        type: "msg",
        from: "alice",
        to: "bob",
        label: "present ECS-UserAgent",
        kind: "reply",
        plain: "Alice’s app shows its card.",
        carries: "card",
      },
      {
        type: "msg",
        from: "bob",
        to: "vpr",
        label: "verify ECS-UserAgent issuer accredited",
        kind: "msg",
        plain: "Bob’s app asks the registry the same question.",
        carries: "question",
      },
      {
        type: "msg",
        from: "vpr",
        to: "bob",
        label: "verified",
        kind: "verified",
        plain: "The registry says yes. Alice’s app is genuine.",
        carries: "seal",
        proves: "alice",
      },
      {
        type: "note",
        over: ["alice", "bob"],
        label: "both verified as genuine VUAs",
        plain: "Each app now knows that the other one is genuine.",
      },
      {
        type: "msg",
        from: "alice",
        to: "bob",
        label: "optionally share more credentials, then chat",
        kind: "msg",
        plain: "Alice and Bob can chat, and share more cards if they want to.",
        carries: "talk",
      },
    ],
  },
];
