import { LINKS } from "../../lib/site";
import HeroSky, { HeroMotion, HeroPause } from "./HeroSky";
import "./hero.css";

const LAND = (ext: string) =>
  [1280, 1920, 2258].map((w) => `/images/home/aqueduct-${w}.${ext} ${w}w`).join(", ");
const PORT = (ext: string) =>
  [640, 960, 1512]
    .map((w) => `/images/home/aqueduct-portrait-${w}.${ext} ${w}w`)
    .join(", ");
const WIDE = "(min-width: 64rem) and (min-aspect-ratio: 1/1)";

const Aqueduct = ({ lead = false }) => (
  <>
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
      fetchPriority={lead ? "high" : undefined}
      decoding="async"
    />
  </>
);

export default function Hero() {
  return (
    <HeroMotion>
      <div className="hero-stone" aria-hidden>
        <div className="hero-rise">
          <picture className="hero-build">
            <Aqueduct lead />
          </picture>
          <div className="hero-weather">
            <span className="hero-cloud" />
          </div>
          <div className="hero-slot" />
          <picture className="hero-keystone">
            <Aqueduct />
          </picture>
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
        <p className="hero-in hero-lead mt-5 max-w-[27rem] text-pretty leading-relaxed lg:mt-7 lg:max-w-[30rem] lg:text-[1.0625rem]">
          <span className="hero-point">
            Check who is really behind a&nbsp;message, a&nbsp;service or an AI
            agent before you answer.
          </span>{" "}
          Governments and organisations set their own rules. A&nbsp;public
          registry keeps the record.
        </p>
        <div className="hero-in hero-actions mt-6 flex items-center gap-x-3 whitespace-nowrap min-[22.5rem]:gap-x-6 lg:mt-8">
          <a href={LINKS.docs} className="btn btn-paper">
            Read the docs
          </a>
          <a href="#messages" className="link py-2.5">
            See it work
          </a>
          <HeroPause className="hero-pause-row" />
        </div>
        <p className="hero-in hero-note mt-4 text-balance text-[0.9375rem]">
          Open source. Running on a public test network.
        </p>
      </div>
      <HeroSky />
    </HeroMotion>
  );
}
