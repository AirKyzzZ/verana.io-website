import { load as loadYaml } from "js-yaml";
import { z } from "zod";
import { LINKS } from "./site";

const PLAYGROUND_RAW =
  "https://raw.githubusercontent.com/verana-labs/playground/refs/heads/main";

export const PERSONAL_WALLETS_URL = `${PLAYGROUND_RAW}/personal-wallets.yaml`;

const WalletSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  vendor: z.string().min(1),
  icon: z.string().optional(),
  formats: z.array(z.string()).optional(),
  browser: z.boolean().optional(),
  status: z.string().optional(),
  hidden: z.boolean().optional(),
});

const FileSchema = z.object({ wallets: z.array(WalletSchema) });

export type PersonalWallet = {
  id: string;
  name: string;
  vendor: string;
  icon?: string;
  formats: string[];
  browser: boolean;
  playgroundUrl: string;
};

const FORMAT_LABELS: Record<string, string> = {
  anoncreds: "AnonCreds",
  "openid4vc-sdjwt": "SD-JWT VC",
};

function iconUrl(ref: string | undefined): string | undefined {
  if (!ref) return undefined;
  if (/^https?:\/\//.test(ref)) return ref;
  return `${PLAYGROUND_RAW}/wallets/${ref.replace(/^\.\//, "")}`;
}

export async function listPersonalWallets(): Promise<PersonalWallet[]> {
  const res = await fetch(PERSONAL_WALLETS_URL, {
    next: { revalidate: 3600 },
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) {
    throw new Error(`personal-wallets.yaml fetch failed: ${res.status}`);
  }
  const { wallets } = FileSchema.parse(loadYaml(await res.text()));
  return wallets
    .filter((w) => !w.hidden && w.status === "recommended")
    .map((w) => ({
      id: w.id,
      name: w.name,
      vendor: w.vendor,
      icon: iconUrl(w.icon),
      formats: (w.formats ?? []).map((f) => FORMAT_LABELS[f] ?? f),
      browser: w.browser ?? false,
      playgroundUrl: `${LINKS.playground}/personal-wallets?wallet=${encodeURIComponent(w.id)}`,
    }));
}
