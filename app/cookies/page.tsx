import { buildMetadata } from "../lib/seo";
import { LegalPage, LegalSection } from "../components/legal/LegalPage";

export const metadata = buildMetadata({
  title: "Cookie policy",
  description:
    "How verana.io uses cookies and local storage.",
  path: "/cookies",
});

export default function Cookies() {
  return (
    <LegalPage title="Cookie policy">
      <p>
        We keep cookies and local storage to a minimum. We use local storage
        only to remember your theme choice (light or dark) and whether you
        dismissed the announcement bar. These never leave your browser.
      </p>

      <LegalSection title="Analytics">
        <p>
          If analytics are enabled, they are consent-gated and used only to
          understand aggregate usage. They are disabled where no measurement id
          is configured.
        </p>
      </LegalSection>

      <LegalSection title="No advertising">
        <p>We do not use advertising or cross-site tracking cookies.</p>
      </LegalSection>
    </LegalPage>
  );
}
