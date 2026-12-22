import { buildMetadata } from "../lib/seo";
import "../home.css";
import { ContactForm } from "../components/ContactForm";
import { OtherWays } from "../components/contact/OtherWays";
import { NextPage } from "../components/page/NextPage";
import { PageTop } from "../components/page/PageTop";

export const metadata = buildMetadata({
  title: "Contact",
  description:
    "Get in touch with the Verana team.",
  path: "/contact",
});

export default function Contact() {
  return (
    <div className="ctp">
      <PageTop
        layout="arch"
        photo="letterboxes"
        position="49% 50%"
        title="Get in touch"
        intro="Building, adopting, integrating, or press. Pick an inquiry type and we will route it to the right people."
      />
      <section className="ctp-write on-paper">
        <div className="wrap ctp-write-in">
          <div className="ctp-aside">
            <h2 className="display h2">Write to us</h2>
            <p>
              We never publish an email address. Every inquiry goes through this form and is routed
              internally.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
      <OtherWays />
      <NextPage
        href="/use-cases"
        title="Use cases"
        line="One trust infrastructure, many entry points."
        photo="station"
      />
    </div>
  );
}
