import Link from "next/link";
import HeroSky from "./HeroSky";
import { LINKS } from "../../lib/site";

const LAND = (ext: string) =>
  [1280, 1920, 2258].map((w) => `/images/home/aqueduct-${w}.${ext} ${w}w`).join(", ");
const PORT = (ext: string) =>
  [640, 960, 1512]
    .map((w) => `/images/home/aqueduct-portrait-${w}.${ext} ${w}w`)
    .join(", ");
const WIDE = "(min-width: 64rem) and (min-aspect-ratio: 1/1)";

export default function Hero() {
  return (
    <section className="hero on-purple">
      <HeroSky />
      <div className="hero-stone" aria-hidden>
        <div className="hero-rise">
          <picture>
            <source media={WIDE} type="image/avif" srcSet={LAND("avif")} sizes="100vw" />
            <source media={WIDE} type="image/webp" srcSet={LAND("webp")} sizes="100vw" />
            <source type="image/avif" srcSet={PORT("avif")} sizes="122vw" />
            <img
              src="/images/home/aqueduct-portrait-960.webp"
              srcSet={PORT("webp")}
              sizes="122vw"
              width={1512}
              height={1236}
              alt=""
              fetchPriority="high"
              decoding="async"
            />
          </picture>
          <span className="hero-key" />
          <span className="hero-key" />
          <span className="hero-key" />
        </div>
      </div>
      <div className="wrap hero-copy">
        <h1 className="display hero-title">
          <span>
            <span>The Open Trust Infrastructure </span>
          </span>
          <span>
            <span>for the Verifiable Internet</span>
          </span>
        </h1>
        <p className="mt-5 max-w-[27rem] text-[1.0625rem] leading-relaxed lg:mt-7 lg:text-lg">
          Build your own trust ecosystem on open standards, or join one. Give
          services and AI agents credentials anyone can check.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 lg:mt-8">
          <Link href="/contact" className="btn btn-paper">
            Talk to us
          </Link>
          <a href={LINKS.docs} className="link py-2.5">
            Read the docs
          </a>
        </div>
      </div>
    </section>
  );
}
