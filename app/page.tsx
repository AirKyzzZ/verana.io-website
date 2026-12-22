import { Suspense } from "react";
import Link from "next/link";
import "./home.css";
import Hero from "./components/home/Hero";
import Impostor from "./components/home/Impostor";
import Arcade from "./components/home/Arcade";
import Parts from "./components/home/Parts";
import LiveResolve from "./components/home/LiveResolve";
import TestnetAqueduct from "./components/home/TestnetAqueduct";
import UseCases from "./components/home/UseCases";
import IntroVideo from "./components/IntroVideo";
import { LINKS, SITE_TAGLINE, SITE_DESCRIPTION } from "./lib/site";
import { buildMetadata } from "./lib/seo";
import { NETWORK_NAME } from "./lib/verana";

export const metadata = buildMetadata({
  title: SITE_TAGLINE,
  description: SITE_DESCRIPTION,
  path: "/",
});

export const revalidate = 600;

export default function Home() {
  return (
    <>
      <Hero />
      <Impostor />
      <Arcade />
      <Parts />

      <section className="on-purple py-24 lg:py-36">
        <div className="wrap grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="display h2 max-w-[12ch]">Check a real one yourself</h2>
            <p className="mt-6 max-w-[28rem] text-lg leading-relaxed">
              Pick a service and resolve its identifier against the {NETWORK_NAME}{" "}
              registry. You will see who operates it and which issuers vouch for
              it. Not every entry passes, and you will see why.
            </p>
          </div>
          <LiveResolve />
        </div>
      </section>

      <Suspense fallback={<div className="min-h-[50rem]" />}>
        <TestnetAqueduct />
      </Suspense>

      <UseCases />

      <section className="on-aubergine py-24 lg:py-36">
        <div className="wrap">
          <h2 className="display giant">Owned by no one</h2>
          <div className="reveal-stagger mt-12 grid gap-10 md:grid-cols-3 lg:mt-20 lg:gap-16">
            <div>
              <h3 className="text-xl font-semibold">Verana Foundation</h3>
              <p className="mt-3 leading-relaxed text-muted">
                The non-profit steward. It maintains the specifications and the
                open-source reference code, in public working groups.
              </p>
              <a href={LINKS.foundation} className="link mt-4 inline-block py-2">
                veranafoundation.org
              </a>
            </div>
            <div>
              <h3 className="text-xl font-semibold">Verana Council</h3>
              <p className="mt-3 leading-relaxed text-muted">
                A neutral Swiss association that governs the network. Up to 25
                seats, one vote each, and every member runs a validator node.
              </p>
              <a href={LINKS.council} className="link mt-4 inline-block py-2">
                veranacouncil.org
              </a>
            </div>
            <div>
              <h3 className="text-xl font-semibold">Your ecosystem</h3>
              <p className="mt-3 leading-relaxed text-muted">
                It stays yours. The Council has no instrument to reach inside
                the sovereign ecosystems built on the network.
              </p>
              <Link href="/about" className="link mt-4 inline-block py-2">
                How governance works
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="on-paper bg-bg py-24 lg:py-36">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[7fr_5fr] lg:gap-20">
          <IntroVideo />
          <div>
            <h2 className="display h2 max-w-[12ch]">Watch it, or try it on your phone</h2>
            <p className="mt-6 max-w-[28rem] text-lg leading-relaxed text-muted">
              In the Playground, a demo issuer sends a credential to the wallet on
              your phone and you present it to a demo verifier. It takes about
              five minutes, with no account and no setup.
            </p>
            <a href={LINKS.playground} className="btn btn-primary mt-8">
              Open the Playground
            </a>
          </div>
        </div>
      </section>

      <section className="closing on-lilac">
        <div className="wrap closing-copy">
          <h2 className="display giant">Build on it</h2>
          <p className="mt-6 max-w-[27rem] text-lg leading-relaxed">
            Tell us what your ecosystem needs to prove, or start from the docs and
            the open-source code.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/contact" className="btn btn-primary">
              Talk to us
            </Link>
            <a href={LINKS.docs} className="link py-2.5">
              Read the docs
            </a>
            <a href={LINKS.github} className="link py-2.5">
              GitHub
            </a>
          </div>
        </div>
        <picture>
          <source
            type="image/avif"
            srcSet="/images/home/aqueduct-1280.avif 1280w, /images/home/aqueduct-1920.avif 1920w, /images/home/aqueduct-2258.avif 2258w"
            sizes="(min-width: 48rem) 100vw, 160vw"
          />
          <img
            src="/images/home/aqueduct-1280.webp"
            alt=""
            width={2258}
            height={1512}
            loading="lazy"
            decoding="async"
          />
        </picture>
      </section>
    </>
  );
}
