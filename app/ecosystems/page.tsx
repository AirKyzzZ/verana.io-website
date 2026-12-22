import "../home.css";
import "../components/home/kit/kit.css";
import { Baseline } from "../components/ecosystems/Baseline";
import { Deposit } from "../components/ecosystems/Deposit";
import { Fees } from "../components/ecosystems/Fees";
import { Model } from "../components/ecosystems/Model";
import { EcosystemExplorer } from "../components/EcosystemExplorer";
import { NextPage } from "../components/page/NextPage";
import { PageTop } from "../components/page/PageTop";
import { buildMetadata } from "../lib/seo";
import { LINKS } from "../lib/site";

export const metadata = buildMetadata({
  title: "Sovereign ecosystems",
  description:
    "Build your own trust ecosystem: governance framework, credential schemas, accreditation tree, and a built-in business model, anchored on the Verifiable Public Registry. Or join existing ecosystems as an accredited issuer, verifier, or holder.",
  path: "/ecosystems",
});

export default function Ecosystems() {
  return (
    <>
      <PageTop
        layout="wide"
        photo="chamber"
        title="Build and join sovereign ecosystems"
        intro="Verana is public, permissionless infrastructure. Anyone can create their own trust ecosystem, or join the ones they want."
      />
      <Model />
      <Fees />
      <Deposit />
      <Baseline />
      <section className="ecop-cases">
        <div className="wrap">
          <div className="ecop-cases-head">
            <h2 className="display h2">Corporations join, governments build</h2>
            <div className="ecop-prose">
              <p>
                A corporation registers itself, then it can do two things, and most participants do
                both. It joins any number of ecosystems as an accredited issuer, verifier or holder.
                It controls any number of its own.
              </p>
              <p>Acme Corp, the Republic of Verandia and everyone in them are fictional.</p>
            </div>
          </div>
          <EcosystemExplorer />
          <div className="ecop-start">
            <p className="display h3">Build yours on the public test network.</p>
            <div className="ecop-start-links">
              <a href={LINKS.docs} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Read the docs
              </a>
              <a href={LINKS.vprSpec} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center">
                Verifiable Public Registry (VPR) spec
              </a>
            </div>
          </div>
        </div>
      </section>
      <NextPage
        href="/identity"
        title="Identity"
        line="Each side checks who the other one is before the first message."
        photo="handover"
      />
    </>
  );
}
