import { buildMetadata } from "../lib/seo";
import "../home.css";
import "../components/brand/brand.css";
import { Downloads, PRESS_KIT } from "../components/brand/Downloads";
import { KitParts } from "../components/brand/KitParts";
import { LogoRules } from "../components/brand/LogoRules";
import { Colours } from "../components/brand/Colours";
import { TwoInks } from "../components/brand/TwoInks";
import { Typefaces } from "../components/brand/Typefaces";
import { NextPage } from "../components/page/NextPage";
import { PageTop } from "../components/page/PageTop";

export const metadata = buildMetadata({
  title: "Brand",
  description:
    "Verana brand assets: the logo and how to use it, the colours, the typefaces, the photographs and the press kit.",
  path: "/brand",
});

export default function Brand() {
  return (
    <div className="brp">
      <PageTop
        title="Verana brand"
        intro="The logo, the colours, the typefaces and the pictures, with the files to use them."
      >
        <a href={PRESS_KIT} download className="btn btn-paper">
          Download the press kit
        </a>
        <a href="#downloads" className="link py-2.5">
          Single files
        </a>
      </PageTop>
      <LogoRules />
      <Colours />
      <Typefaces />
      <KitParts />
      <TwoInks />
      <Downloads />
      <NextPage
        href="/about"
        title="About"
        line="Who looks after Verana, and what comes next."
        photo="building"
      />
    </div>
  );
}
