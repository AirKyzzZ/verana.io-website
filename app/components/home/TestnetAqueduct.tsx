import {
  getUniqueTrustedEcosystems,
  NETWORK_APP_URL,
  NETWORK_NAME,
  type TrustedEcosystem,
} from "../../lib/verana";

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

export default async function TestnetAqueduct() {
  let list: TrustedEcosystem[] = [];
  try {
    list = await getUniqueTrustedEcosystems();
  } catch (error) {
    console.error("Testnet ecosystems could not be loaded", error);
  }

  return (
    <section className="on-paper bg-bg pt-24 lg:pt-36">
      <div className="wrap">
        <h2 className="display h2 max-w-[20ch]">
          {list.length > 0 ? (
            <>
              {plural(list.length, "ecosystem")} on {NETWORK_NAME} verify as{" "}
              <span className="text-success-ink">trusted</span> right now
            </>
          ) : (
            `The ${NETWORK_NAME} registry is not answering right now`
          )}
        </h2>
        <p className="mt-6 max-w-[36rem] text-lg leading-relaxed text-muted">
          {list.length > 0
            ? "Each arch is one ecosystem, read from the public registry. The green keystone means its credentials verify. Entries marked demo are demonstrations."
            : "This section reads live data. Reload the page in a few minutes."}
        </p>
      </div>
      {list.length > 0 ? (
        <ul className="aqueduct play">
          {list.map((e, i) => (
            <li key={e.id} style={{ "--i": i } as React.CSSProperties}>
              <a
                href={`${NETWORK_APP_URL}/ecosystems/${e.id}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg viewBox="0 0 160 120" preserveAspectRatio="none" aria-hidden>
                  <path
                    d="M0 0H160V120H142V80A62 62 0 0 0 18 80V120H0Z"
                    fill="currentColor"
                  />
                  <path d="M70 -1H90L86 21H74Z" className="keystone" />
                </svg>
                <span className="aqueduct-name">{e.name}</span>
                <span className="aqueduct-meta">
                  {plural(e.activeSchemas, "schema")},{" "}
                  {plural(e.participants, "participant")}
                </span>
              </a>
            </li>
          ))}
        </ul>
      ) : null}
      <div className="wrap mt-10">
        <a
          href={`${NETWORK_APP_URL}/ecosystems`}
          target="_blank"
          rel="noopener noreferrer"
          className="link inline-block py-2"
        >
          Explore the {NETWORK_NAME} registry
        </a>
      </div>
    </section>
  );
}
