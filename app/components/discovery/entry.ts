import type { EmblemName } from "../home/kit/Emblem";
import type {
  GraphDidHit,
  GraphEcosystemHit,
  GraphHit,
  GraphOperator,
  GraphSchemaHit,
} from "../../lib/graph";

export type EntryFact = { label: string; value: string; note?: string; mono?: boolean };

export type Entry = {
  key: string;
  name: string;
  kind: string;
  also?: string;
  by: { label: string; value: string; place?: string } | null;
  trust: "trusted" | "expired" | "untrusted" | null;
  observed: string;
  archived: boolean;
  logo: string | null;
  emblem: EmblemName;
  lead: string | null;
  facts: EntryFact[];
  link: { href: string; text: string } | null;
};

const SERVICE_TYPES: Record<string, { label: string; emblem: EmblemName }> = {
  AI_AGENT: { label: "AI agent", emblem: "agent" },
  CHATBOT: { label: "Chatbot", emblem: "agent" },
  WEB_PORTAL: { label: "Web portal", emblem: "address" },
  ISSUER: { label: "Issuer", emblem: "work" },
  VERIFIER: { label: "Verifier", emblem: "citizen" },
  IssuerService: { label: "Issuer service", emblem: "work" },
  VerifierService: { label: "Verifier service", emblem: "citizen" },
  EcosystemService: { label: "Ecosystem service", emblem: "network" },
  TrustRegistryService: { label: "Trust registry service", emblem: "registry" },
};

const ENDPOINT_LABELS: Record<string, string | null> = {
  "did-communication": "DIDComm v1",
  DIDCommMessaging: "DIDComm v2",
  LinkedDomains: "Linked domains",
  VsAgentAdminAPI: "VS Agent admin API",
  relativeRef: null,
  LinkedVerifiablePresentation: null,
};

const ROLES: [string, string, string][] = [
  ["ISSUER", "issuer", "issuers"],
  ["VERIFIER", "verifier", "verifiers"],
  ["HOLDER", "holder", "holders"],
  ["ECOSYSTEM", "ecosystem", "ecosystems"],
  ["ISSUER_GRANTOR", "issuer grantor", "issuer grantors"],
  ["VERIFIER_GRANTOR", "verifier grantor", "verifier grantors"],
];

const REGIONS = new Intl.DisplayNames(["en"], { type: "region", fallback: "code" });
const DAY = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export const count = (n: number, one: string, many: string) =>
  `${n.toLocaleString("en-US")} ${n === 1 ? one : many}`;

export function serviceTypeName(code: string) {
  const known = SERVICE_TYPES[code];
  if (known) return known.label;
  const words = code
    .replace(/_/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

function countryName(code: string) {
  if (code.toUpperCase() === "VD") return "Verandia (fictional)";
  if (!/^[A-Za-z]{2}$/.test(code)) return code || undefined;
  return REGIONS.of(code.toUpperCase());
}

function dayOf(iso: string) {
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? "" : DAY.format(date);
}

const usableLogo = (...sources: (string | null | undefined)[]) =>
  sources.find((src) => src && /^(https:\/\/|data:image\/)/.test(src)) ?? null;

const trustOf = (card: { trusted: boolean; isTrustExpired: boolean }): Entry["trust"] =>
  card.isTrustExpired ? "expired" : card.trusted ? "trusted" : "untrusted";

function runBy(operator: GraphOperator | null | undefined): Entry["by"] {
  if (!operator) return { label: "Run by", value: "Operator not yet verified" };
  return {
    label: "Run by",
    value: operator.name,
    place: countryName(operator.countryCode),
  };
}

function operatorFacts(operator: GraphOperator | null | undefined): EntryFact[] {
  if (!operator) return [{ label: "Who runs it", value: "Operator not yet verified" }];
  return [
    {
      label: "Who runs it",
      value: operator.name,
      note: [
        operator.kind === "Persona" ? "Person" : "Organisation",
        operator.address ?? countryName(operator.countryCode),
      ]
        .filter(Boolean)
        .join(", "),
    },
    ...(operator.registryId
      ? [{ label: "Registration number", value: operator.registryId, mono: true }]
      : []),
  ];
}

function didEntry({ id, snippet: s }: GraphDidHit): Entry {
  const kind = s.service ? serviceTypeName(s.service.type) : "Service";
  const ways = [
    ...new Set(
      (s.endpoints ?? [])
        .map((e) => (e.type in ENDPOINT_LABELS ? ENDPOINT_LABELS[e.type] : e.type))
        .filter((label): label is string => Boolean(label))
    ),
  ];
  return {
    key: `Did:${id}`,
    name: s.service?.name ?? s.did,
    kind,
    also: s.isEcosystem ? "runs an ecosystem" : undefined,
    by: runBy(s.operator),
    trust: trustOf(s),
    observed: dayOf(s.lastObservedAtTime),
    archived: false,
    logo: usableLogo(s.service?.logoUri, s.operator?.logoUri),
    emblem: (s.service && SERVICE_TYPES[s.service.type]?.emblem) ?? "address",
    lead: s.service?.description ?? null,
    facts: [
      ...operatorFacts(s.operator),
      ...(s.isEcosystem ? [{ label: "Role", value: "Runs an ecosystem" }] : []),
      ...(ways.length ? [{ label: "How to connect", value: ways.join(", ") }] : []),
      { label: "Last observed", value: dayOf(s.lastObservedAtTime) },
      { label: "Permanent address (DID)", value: s.did, mono: true },
    ],
    link: null,
  };
}

function ecosystemEntry({ id, snippet: s }: GraphEcosystemHit, appUrl: string): Entry {
  const card = s.didCard;
  const roles = ROLES.flatMap(([role, one, many]) => {
    const n = s.stats?.participants[role] ?? 0;
    return n > 0 ? [count(n, one, many)] : [];
  });
  const schemas = (s.schemas ?? []).filter((schema) => !schema.archived).slice(0, 6);
  return {
    key: `Ecosystem:${id}`,
    name: card?.service?.name ?? s.did,
    kind: `Ecosystem ${s.id}`,
    by: runBy(card?.operator),
    trust: card ? trustOf(card) : null,
    observed: dayOf(s.lastObservedAtTime),
    archived: s.archived,
    logo: usableLogo(card?.service?.logoUri, card?.operator?.logoUri),
    emblem: "network",
    lead: card?.service?.description ?? null,
    facts: [
      ...operatorFacts(card?.operator),
      ...(roles.length
        ? [
            {
              label: "Who takes part",
              value: roles.join(", "),
              note: "Issuers give credentials, holders carry them, verifiers may ask for them.",
            },
          ]
        : []),
      ...(s.stats
        ? [
            {
              label: "Credentials issued",
              value: s.stats.issuedCredentials.toLocaleString("en-US"),
            },
          ]
        : []),
      ...(schemas.length
        ? [{ label: "Credentials it defines", value: schemas.map((x) => x.title).join(", ") }]
        : []),
      { label: "Last observed", value: dayOf(s.lastObservedAtTime) },
      { label: "Permanent address (DID)", value: s.did, mono: true },
    ],
    link: { href: `${appUrl}/ecosystems/${s.id}`, text: "Open it in the network app" },
  };
}

function schemaEntry({ id, snippet: s }: GraphSchemaHit, appUrl: string): Entry {
  return {
    key: `CredentialSchema:${id}`,
    name: s.schema?.title ?? `Schema ${s.id}`,
    kind: `Schema ${s.id}`,
    by: s.ecosystem ? { label: "Defined by", value: `Ecosystem ${s.ecosystem.id}` } : null,
    trust: null,
    observed: dayOf(s.lastObservedAtTime),
    archived: s.archived,
    logo: null,
    emblem: "registry",
    lead: s.schema?.description ?? null,
    facts: [
      { label: "Last observed", value: dayOf(s.lastObservedAtTime) },
      ...(s.schema?.type ? [{ label: "Format", value: s.schema.type, mono: true }] : []),
      ...(s.schema?.digestSri
        ? [{ label: "Fingerprint of the file", value: s.schema.digestSri, mono: true }]
        : []),
    ],
    link: s.ecosystem
      ? {
          href: `${appUrl}/ecosystems/${s.ecosystem.id}`,
          text: `Open ecosystem ${s.ecosystem.id} in the network app`,
        }
      : null,
  };
}

export function toEntry(hit: GraphHit, appUrl: string): Entry {
  switch (hit.type) {
    case "Did":
      return didEntry(hit);
    case "Ecosystem":
      return ecosystemEntry(hit, appUrl);
    case "CredentialSchema":
      return schemaEntry(hit, appUrl);
  }
}
