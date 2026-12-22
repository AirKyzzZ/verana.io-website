import type { EcsCredential, Participation, ResolvePayload } from "../../lib/verana";

const ECS_NAMES: Record<EcsCredential["ecsSchema"], string> = {
  ServiceCredential: "ECS-Service",
  OrganizationCredential: "ECS-Organization",
  PersonaCredential: "ECS-Persona",
  UserAgentCredential: "ECS-UserAgent",
  BadgeCredential: "ECS-Badge",
};

const ROLES: Record<Participation["role"], string> = {
  HOLDER: "Holds the card",
  ISSUER: "May give the card",
  VERIFIER: "May ask for the card",
  ISSUER_GRANTOR: "May appoint who gives the card",
  VERIFIER_GRANTOR: "May appoint who asks for the card",
  ECOSYSTEM: "Sets the rules of the card",
};

export type CardFacts = {
  schema: string;
  name: string | null;
  details: { label: string; value: string }[];
  logo?: string;
  signer: { did: string | null; host: string; self: boolean };
};

export type Link = { schema: string; from: string; ids: string };

export type Proof = {
  verdict: "trusted" | "refused" | "absent";
  did: string;
  network: string;
  block?: number;
  date: string | null;
  service: CardFacts | null;
  operator: CardFacts | null;
  chain: Link[];
  permissions: {
    id: number;
    role: string;
    plain: string;
    schema: number;
    ecosystem: number;
    state: string;
  }[];
  presentations: string[];
  failed: { id: string; reason: string }[];
};

function claim(c: EcsCredential, key: string): string | null {
  const value = c.credentialSubject?.[key];
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

function logoOf(c: EcsCredential): string | undefined {
  return [claim(c, "logoUri"), claim(c, "logo")].find((v): v is string =>
    Boolean(v && (v.startsWith("https://") || v.startsWith("data:image/"))),
  );
}

function issuerOf(c: EcsCredential): string | null {
  const did = c.id.split("#")[0];
  return did.startsWith("did:") ? did : null;
}

export function hostOf(did: string): string | null {
  const parts = did.split(":");
  const raw = parts[1] === "web" ? parts[2] : parts[1] === "webvh" ? parts[3] : undefined;
  if (!raw) return null;
  try {
    const host = decodeURIComponent(raw);
    return /^[a-zA-Z0-9.-]+(?::\d+)?$/.test(host) ? host : null;
  } catch {
    return null;
  }
}

function readDate(iso: string): string | null {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" }).format(date);
}

function readCard(
  c: EcsCredential | undefined,
  did: string,
  fields: [key: string, label: string][],
): CardFacts | null {
  if (!c) return null;
  const issuer = issuerOf(c);
  return {
    schema: ECS_NAMES[c.ecsSchema] ?? c.ecsSchema,
    name: claim(c, "name"),
    logo: logoOf(c),
    details: fields.flatMap(([key, label]) => {
      const value = claim(c, key);
      return value ? [{ label, value }] : [];
    }),
    signer: {
      did: issuer,
      host: issuer ? (hostOf(issuer) ?? issuer) : `participant ${c.issuerParticipantId}`,
      self: issuer === did,
    },
  };
}

export function readProof(result: ResolvePayload): Proof {
  if (!result.found)
    return {
      verdict: "absent",
      did: result.did,
      network: result.network,
      date: null,
      service: null,
      operator: null,
      chain: [],
      permissions: [],
      presentations: [],
      failed: [],
    };

  const credentials = result.ecsCredentials ?? [];
  const linked = result.presentations ?? [];
  const failed = linked.flatMap((p) => [
    ...(p.invalidCredentialIds ?? []).map((id) => ({
      id,
      reason: "Presented, but failed verification.",
    })),
    // The indexer lists the schema credentials of a trusted DID as unresolvable, with no effect.
    ...(result.trusted ? [] : (p.unresolvableCredentialIds ?? [])).map((id) => ({
      id,
      reason: "Presented, but could not be dereferenced.",
    })),
  ]);

  return {
    verdict: result.trusted ? "trusted" : "refused",
    did: result.did,
    network: result.network,
    block: result.evaluatedAtBlock,
    date: readDate(result.evaluatedAtTime),
    service: readCard(
      credentials.find((c) => c.ecsSchema === "ServiceCredential"),
      result.did,
      [
        ["description", "What it does"],
        ["type", "Type"],
      ],
    ),
    operator: readCard(
      credentials.find(
        (c) => c.ecsSchema === "OrganizationCredential" || c.ecsSchema === "PersonaCredential",
      ),
      result.did,
      [
        ["address", "Address"],
        ["registryId", "Company number"],
        ["countryCode", "Country code"],
      ],
    ),
    chain: credentials.map((c) => ({
      schema: ECS_NAMES[c.ecsSchema] ?? c.ecsSchema,
      from: issuerOf(c) ?? `participant ${c.issuerParticipantId}`,
      ids: `Ecosystem ${c.ecosystemId}, credential schema ${c.credentialSchemaId}`,
    })),
    permissions: (result.participations ?? []).map((p) => ({
      id: p.id,
      role: p.role,
      plain: ROLES[p.role] ?? p.role,
      schema: p.credentialSchemaId,
      ecosystem: p.ecosystemId,
      state: p.state,
    })),
    presentations: [...new Set(linked.map((p) => p.id).filter((u) => u.startsWith("https://")))],
    failed: [...new Map(failed.map((f) => [f.id, f])).values()],
  };
}
