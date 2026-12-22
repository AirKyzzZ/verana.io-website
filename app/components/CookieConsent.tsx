"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CONSENT_KEY, CONSENT_EVENT } from "./Analytics";

export default function CookieConsent() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(localStorage.getItem(CONSENT_KEY) === null);
  }, []);

  function setConsent(value: "all" | "essential") {
    try {
      localStorage.setItem(CONSENT_KEY, value);
      window.dispatchEvent(new Event(CONSENT_EVENT));
    } catch {
      console.warn("Cookie choice could not be saved in this browser.");
    }
    setShow(false);
  }

  if (!show) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="consent on-paper"
    >
      <p className="text-sm text-ink">
        We use essential cookies to run this site and, with your consent,
        analytics cookies to improve it. We do not sell data. See the{" "}
        <Link href="/privacy" className="underline underline-offset-4">
          Privacy Policy
        </Link>
        .
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setConsent("all")}
          className="btn btn-primary px-4 py-2 text-sm"
        >
          Accept all
        </button>
        <button
          type="button"
          onClick={() => setConsent("essential")}
          className="btn btn-ghost px-4 py-2 text-sm"
        >
          Essential only
        </button>
        <Link href="/cookies" className="btn btn-ghost px-4 py-2 text-sm">
          Preferences
        </Link>
      </div>
    </div>
  );
}
