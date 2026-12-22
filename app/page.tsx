import "./home.css";
import "./components/home/kit/kit.css";
import Hero from "./components/home/Hero";
import Messages from "./components/home/Messages";
import Tunnel from "./components/home/Tunnel";
import BothSides from "./components/home/BothSides";
import Ecosystem from "./components/home/Ecosystem";
import UseCases from "./components/home/UseCases";
import Found from "./components/home/Found";
import Registry from "./components/home/Registry";
import Owned from "./components/home/Owned";
import Watch from "./components/home/Watch";
import Closing from "./components/home/Closing";
import { SITE_TAGLINE, SITE_DESCRIPTION } from "./lib/site";
import { buildMetadata } from "./lib/seo";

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
      <Messages />
      <Tunnel />
      <BothSides />
      <Ecosystem />
      <Found />
      <UseCases />
      <Registry />
      <Owned />
      <Watch />
      <Closing />
    </>
  );
}
