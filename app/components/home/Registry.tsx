import {
  isRootDidOf,
  listEcosystems,
  NETWORK_APP_URL,
  NETWORK_NAME,
  participantDid,
  resolveDid,
  resolvedName,
  resolveServiceHost,
  withIssuers,
  type EcsCredential,
  type Resolution,
} from "../../lib/verana";
import { Emblem, type EmblemName } from "./kit/Emblem";
import RegistryBoard, {
  EcosystemSeals,
  Rosette,
  type Fact,
  type LookupRow,
} from "./RegistryBoard";
import "./registry.css";

type Answer = Pick<LookupRow, "sentence" | "lead" | "seal" | "facts" | "technical">;

type Lookup = {
  key: string;
  name: string;
  what: string;
  emblem: EmblemName;
  host?: string;
  did?: string;
  read: (r: Resolution, name: string) => Answer | Promise<Answer>;
};

const CITIZEN_ID = 46;
const LEGAL_REPRESENTATIVE = 45;
const APPROVED_REPAIRER = 43;
const COUNCIL_HOST = `council.${NETWORK_NAME}.verana.network`;
const IBERIA_HOST = `vesta-iberia.playground.${NETWORK_NAME}.verana.network`;
const FAILED = "Its entry did not pass the check";
const LOOKUP_DEADLINE_MS = 12_000;
const DRAWER_DEADLINE_MS = 20_000;

const withoutTag = (name: string) => name.replace(/\s*\((demo|testnet)\)\s*$/i, "");

const text = (value: unknown) =>
  typeof value === "string" && value.trim() ? value.trim() : null;

const organisationOf = (r: Resolution) =>
  r.ecsCredentials?.find((c) => c.ecsSchema === "OrganizationCredential");

const confirmedByCouncil = (org: EcsCredential | undefined) =>
  Boolean(org?.issuerDid && isRootDidOf(org.issuerDid, COUNCIL_HOST));

const refusal = (r: Resolution) => (r.trusted ? "barred" : "none");

function withDeadline<T>(work: Promise<T>, ms: number): Promise<T> {
  let timer: ReturnType<typeof setTimeout>;
  const late = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error(`no answer after ${ms} ms`)), ms);
  });
  return Promise.race([work, late]).finally(() => clearTimeout(timer));
}

function identityFacts(r: Resolution): Fact[] {
  const org = organisationOf(r);
  const claims = org?.credentialSubject ?? {};
  const name = text(claims.name);
  if (!name || !r.trusted) return [{ label: "Who runs it", value: "Nobody has confirmed it" }];

  const address = text(claims.address);
  const company = text(claims.registryId);
  const note = [address, company && `Company ${company}`].filter(Boolean).join(". ");
  const facts: Fact[] = [{ label: "Who runs it", value: name, note: note || undefined }];
  if (confirmedByCouncil(org))
    facts.push({ label: "Who confirmed that", value: "Verana Council, test network" });
  return facts;
}

function readAsker(r: Resolution, name: string): Answer {
  if (!r.participations) throw new Error("answer came without its list of entries");
  const types = r.participations
    .filter((p) => p.role === "VERIFIER" && p.state === "ACTIVE")
    .map((p) => p.credentialSchemaId);
  const allowed = r.trusted && types.includes(CITIZEN_ID);
  const alsoRepresentative = types.includes(LEGAL_REPRESENTATIVE);
  const list = "on the list of who may ask for this ID";

  return {
    sentence: `${name} ${allowed ? "may" : "may not"} ask for your Citizen ID`,
    lead: allowed
      ? `It is ${list}.`
      : r.trusted
        ? `It is registered, but it is not ${list}.`
        : undefined,
    seal: allowed ? "real" : refusal(r),
    facts: [
      ...identityFacts(r),
      {
        label: "What it may ask for",
        value: allowed
          ? `Citizen ID${alsoRepresentative ? ", legal representative card" : ""}`
          : r.trusted
            ? "No entry for the Citizen ID"
            : FAILED,
      },
    ],
    technical: [
      { label: "Card type for the Citizen ID", value: String(CITIZEN_ID) },
      { label: "Card types it may ask for", value: types.join(", ") || "none" },
    ],
  };
}

async function readRepairer(r: Resolution, name: string): Promise<Answer> {
  if (!r.presentations) throw new Error("answer came without its list of approvals");
  const signers = await Promise.all(
    r.presentations
      .flatMap((p) => p.vtcCredentials ?? [])
      .filter((c) => c.credentialSchemaId === APPROVED_REPAIRER)
      .map((c) => participantDid(c.issuerParticipantId))
  );
  const approver = signers.find((did) => isRootDidOf(did, IBERIA_HOST)) ?? null;
  const approved = r.trusted && approver;
  const approverRecord = approver ? await resolveDid(approver, 5_000).catch(() => null) : null;
  const approverName = approverRecord ? resolvedName(approverRecord) : null;

  return {
    sentence: approved
      ? `${name} is an approved Vesta repairer`
      : `${name} is not an approved Vesta repairer`,
    seal: approved ? "real" : refusal(r),
    facts: [
      ...identityFacts(r),
      {
        label: "Who approved it",
        value: approved
          ? (approverName ?? "Vesta Iberia (demo)")
          : r.trusted
            ? "No approval on record"
            : FAILED,
      },
    ],
    technical: [
      { label: "Card type for repairers", value: String(APPROVED_REPAIRER) },
      { label: "Approved by", value: approver ?? "none" },
    ],
  };
}

function readAgent(r: Resolution): Answer {
  const org = organisationOf(r);
  const operator = r.trusted ? text(org?.credentialSubject.name) : null;
  const service = r.ecsCredentials?.find((c) => c.ecsSchema === "ServiceCredential");
  const answersForIt =
    operator && service?.issuerDid && service.issuerDid === text(org?.credentialSubject.id);

  return {
    sentence: operator
      ? `This agent is run by ${operator}`
      : "Nobody has confirmed who runs this agent",
    seal: operator ? "real" : "none",
    facts: [
      ...identityFacts(r),
      ...(answersForIt ? [{ label: "Who answers for the agent", value: operator }] : []),
    ],
    technical: [{ label: "Company confirmed by", value: org?.issuerDid ?? "none" }],
  };
}

function readAddress(r: Resolution): Answer {
  return {
    sentence: "This address is in the registry",
    seal: "none",
    facts: identityFacts(r),
    technical: [],
  };
}

const LOOKUPS: Lookup[] = [
  {
    key: "meridian-bank",
    name: "Meridian Bank",
    what: "A bank in Verandia",
    emblem: "bank",
    host: `meridian-bank.verandia.playground.${NETWORK_NAME}.verana.network`,
    read: readAsker,
  },
  {
    key: "quickcash",
    name: "QuickCash Loans",
    what: "A lender in Verandia",
    emblem: "lender",
    host: `quickcash.verandia.playground.${NETWORK_NAME}.verana.network`,
    read: readAsker,
  },
  {
    key: "zenith",
    name: "Zenith Repairs",
    what: "A repairer in Lisbon",
    emblem: "repairer",
    host: `zenith.playground.${NETWORK_NAME}.verana.network`,
    read: readRepairer,
  },
  {
    key: "hologram",
    name: "Welcome to Hologram",
    what: "An AI agent",
    emblem: "agent",
    host: "welcome.hologram.2060.io",
    read: readAgent,
  },
  {
    key: "unregistered",
    name: "example.com",
    what: "An address with no entry",
    emblem: "address",
    did: "did:web:example.com",
    read: readAddress,
  },
];

const evaluatedOn = (iso: string) => {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" }).format(date);
};

const plateOf = ({ key, name, what, emblem }: Lookup) => ({ key, name, what, emblem });

const unavailable = (lookup: Lookup): LookupRow => ({
  ...plateOf(lookup),
  status: "unavailable",
  sentence: "The registry did not answer",
  lead: "Reload the page in a few minutes.",
  seal: "silent",
  facts: [],
  evaluatedAt: null,
  technical: [],
});

async function readRow(lookup: Lookup): Promise<LookupRow> {
  if (lookup.did) {
    const found = await resolveDid(lookup.did, LOOKUP_DEADLINE_MS);
    if (!found)
      return {
        ...plateOf(lookup),
        status: "unregistered",
        sentence: "This address is not in the registry",
        lead: "Your app would tell you to stop.",
        seal: "none",
        facts: [
          { label: "Address looked up", value: lookup.name },
          { label: "In the registry", value: "No entry" },
          { label: "Who runs it", value: "Nobody has confirmed it" },
        ],
        evaluatedAt: null,
        technical: [
          { label: "Address asked for", value: lookup.did },
          { label: "Answer", value: "404, no record" },
        ],
      };
    return answered(lookup, await withIssuers(found));
  }

  const record = lookup.host ? await resolveServiceHost(lookup.host) : null;
  const found = record && (await withIssuers(record));
  if (!found) throw new Error(`no record read for ${lookup.key}`);
  // resolveServiceHost drops failed reads and can hand back a retired record instead.
  if (found.trusted && !confirmedByCouncil(organisationOf(found)))
    throw new Error(`only a retired record read for ${lookup.key}`);
  return answered(lookup, found);
}

async function answered(lookup: Lookup, r: Resolution): Promise<LookupRow> {
  const answer = await lookup.read(r, withoutTag(resolvedName(r) ?? lookup.name));
  return {
    ...plateOf(lookup),
    status: "answered",
    ...answer,
    evaluatedAt: evaluatedOn(r.evaluatedAtTime),
    technical: [
      { label: "Address in the registry", value: r.did },
      { label: "Evaluated at block", value: String(r.evaluatedAtBlock) },
      ...answer.technical,
    ],
  };
}

async function lookUp(key: string): Promise<LookupRow | null> {
  "use server";
  const lookup = LOOKUPS.find((l) => l.key === key);
  if (!lookup) return null;
  try {
    return await withDeadline(readRow(lookup), LOOKUP_DEADLINE_MS);
  } catch (error) {
    console.error("registry lookup failed", lookup.key, error);
    return unavailable(lookup);
  }
}

type Stamp = {
  id: number;
  line: string;
  emblem: EmblemName;
  petals: number;
  turn: number;
};

const DRAWER: Stamp[] = [
  { id: 32, line: "A national ID", emblem: "citizen", petals: 12, turn: -4 },
  { id: 31, line: "Who may sign for a company", emblem: "registry", petals: 8, turn: 3 },
  { id: 30, line: "Approved repairers", emblem: "network", petals: 9, turn: -2 },
  { id: 38, line: "Event tickets", emblem: "ticket", petals: 16, turn: 5 },
  { id: 35, line: "Right to work", emblem: "work", petals: 10, turn: -3 },
  { id: 47, line: "A product passport", emblem: "product", petals: 6, turn: 2 },
  { id: 39, line: "Passport and phone checks", emblem: "phone", petals: 14, turn: -5 },
];
const REAL_COMPANY = 39;

async function readDrawer() {
  const listed = new Map((await listEcosystems(200)).map((e) => [e.id, e.did]));
  const read = await Promise.all(
    DRAWER.map(async (stamp) => {
      const did = listed.get(stamp.id);
      const record = did ? await resolveDid(did, 8_000).catch(() => null) : null;
      const name = record?.trusted ? resolvedName(record) : null;
      return name ? [{ ...stamp, name: withoutTag(name) }] : [];
    })
  );
  return read.flat();
}

export default async function Registry() {
  const [rows, drawer] = await Promise.all([
    Promise.all(LOOKUPS.map(async (l) => (await lookUp(l.key)) ?? unavailable(l))),
    withDeadline(readDrawer(), DRAWER_DEADLINE_MS).catch((error: unknown) => {
      console.error("registry drawer failed", error);
      return [];
    }),
  ]);

  return (
    <section className="reg on-paper bg-bg" aria-labelledby="reg-title">
      <div className="wrap">
        <div className="reg-top">
          <h2 id="reg-title" className="display h2">
            Look them up yourself
          </h2>
          <p className="reg-sub">
            These are five examples. The bank, the lender and the repairer are
            demonstrations. Their entries on the public test network are real, and these
            answers are read from it.
          </p>
        </div>
        <RegistryBoard rows={rows} lookUp={lookUp} />
        {drawer.length ? (
          <>
            <div className="reg-drawer-top">
              <h3 className="display h3">Already on the public test network</h3>
              <p className="text-muted">
                {drawer.some((e) => e.id === REAL_COMPANY)
                  ? "All but 2060 OÜ are demonstrations."
                  : "All of them are demonstrations."}
              </p>
            </div>
            <EcosystemSeals>
              {drawer.map((e, i) => (
                <li key={e.id} style={{ "--i": i } as React.CSSProperties}>
                  <a href={`${NETWORK_APP_URL}/ecosystems/${e.id}`} target="_blank" rel="noopener noreferrer" className="reg-eco">
                    <span
                      className="reg-stamp"
                      style={{ "--turn": `${e.turn}deg` } as React.CSSProperties}
                    >
                      <Rosette id={`reg-eco-${e.id}`} petals={e.petals} ticks />
                      <Emblem name={e.emblem} className="reg-stamp-mark" />
                      <span className="reg-stamp-ink">
                        <Emblem name={e.emblem} className="reg-stamp-mark" />
                      </span>
                    </span>
                    <span className="reg-eco-name">{e.name}</span>
                    <span className="reg-eco-line">{e.line}</span>
                  </a>
                </li>
              ))}
            </EcosystemSeals>
          </>
        ) : null}
        <a href={`${NETWORK_APP_URL}/discover`} target="_blank" rel="noopener noreferrer" className="link reg-all">
          See the full registry
        </a>
      </div>
    </section>
  );
}
