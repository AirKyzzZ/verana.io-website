"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import "./contact/contact.css";
import { LINKS } from "../lib/site";

const TOPICS = [
  { value: "build", label: "Build / technical" },
  { value: "integrator", label: "Integrator / partner" },
  { value: "use-case", label: "Use case / adoption" },
  { value: "press", label: "Press or analyst" },
  { value: "general", label: "General" },
];

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const MESSAGE = { min: 20, max: 4000 };

const ERRORS = {
  topic: "Choose an inquiry type.",
  name: "Enter your name.",
  email: "Enter an email address we can answer, such as name@example.com.",
  message: `Write between ${MESSAGE.min} and ${MESSAGE.max} characters.`,
  consent: "Tick the box so that we may process your details and answer.",
};

type FieldName = keyof typeof ERRORS;
type Status = "idle" | "submitting" | "ok" | "invalid" | "failed";

const FIELD_NAMES = Object.keys(ERRORS) as FieldName[];

function findErrors(fd: FormData): FieldName[] {
  const text = (name: FieldName) => String(fd.get(name) ?? "").trim();
  const length = text("message").length;
  const wrong: Record<FieldName, boolean> = {
    topic: !text("topic"),
    name: !text("name"),
    email: !EMAIL.test(text("email")),
    message: length < MESSAGE.min || length > MESSAGE.max,
    consent: !fd.get("consent"),
  };
  return FIELD_NAMES.filter((name) => wrong[name]);
}

function FieldError({ name, errors }: { name: FieldName; errors: FieldName[] }) {
  if (!errors.includes(name)) return null;
  return (
    <p id={`${name}-error`} className="ctp-error">
      {ERRORS[name]}
    </p>
  );
}

function Optional() {
  return <span className="ctp-optional"> (optional)</span>;
}

export function ContactForm() {
  const renderedAt = useMemo(() => Date.now(), []);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldName[]>([]);
  const form = useRef<HTMLFormElement>(null);
  const thanks = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "ok") thanks.current?.focus();
  }, [status]);

  const invalid = (name: FieldName) => ({
    "aria-invalid": errors.includes(name) || undefined,
    "aria-describedby": errors.includes(name) ? `${name}-error` : undefined,
  });

  function reject(fields: FieldName[]) {
    setErrors(fields);
    setStatus("invalid");
    const first = form.current?.elements.namedItem(fields[0]);
    if (first instanceof HTMLElement) first.focus();
  }

  function forget(e: React.ChangeEvent<HTMLFormElement>) {
    const { name } = e.target;
    setErrors((current) =>
      current.some((field) => field === name) ? current.filter((field) => field !== name) : current
    );
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    const fd = new FormData(e.currentTarget);
    const found = findErrors(fd);
    if (found.length > 0) return reject(found);

    setStatus("submitting");
    setErrors([]);
    const payload = Object.fromEntries(fd.entries());
    payload.rendered_at = String(renderedAt);
    payload.consent = fd.get("consent") ? "true" : "";

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json: { ok?: boolean; fields?: unknown } = await res.json().catch(() => ({}));
      if (res.ok && json.ok) return setStatus("ok");
      const fields = Array.isArray(json.fields)
        ? FIELD_NAMES.filter((name) => (json.fields as unknown[]).includes(name))
        : [];
      if (fields.length > 0) return reject(fields);
      setStatus("failed");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "ok") {
    return (
      <div ref={thanks} tabIndex={-1} className="ctp-thanks">
        <h2 className="display h2">Thanks, message received.</h2>
        <p>
          We will get back to you. In the meantime, the{" "}
          <a href={LINKS.docs} target="_blank" rel="noopener noreferrer" className="link">
            docs
          </a>{" "}
          and{" "}
          <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className="link">
            GitHub
          </a>{" "}
          are the fastest way to start.
        </p>
      </div>
    );
  }

  return (
    <form
      ref={form}
      method="post"
      onSubmit={onSubmit}
      onChange={forget}
      noValidate
      className="ctp-form"
    >
      <input
        type="text"
        name="website_hp"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden
      />

      <div className="ctp-field" data-wide>
        <label htmlFor="topic">Inquiry type</label>
        <select id="topic" name="topic" required defaultValue="" {...invalid("topic")}>
          <option value="" disabled>
            Choose one
          </option>
          {TOPICS.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
        <FieldError name="topic" errors={errors} />
      </div>

      <div className="ctp-field">
        <label htmlFor="name">Name</label>
        <input id="name" name="name" autoComplete="name" required {...invalid("name")} />
        <FieldError name="name" errors={errors} />
      </div>
      <div className="ctp-field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          {...invalid("email")}
        />
        <FieldError name="email" errors={errors} />
      </div>

      <div className="ctp-field">
        <label htmlFor="organization">
          Organisation
          <Optional />
        </label>
        <input id="organization" name="organization" autoComplete="organization" />
      </div>
      <div className="ctp-field">
        <label htmlFor="company_website">
          Website or LinkedIn
          <Optional />
        </label>
        <input id="company_website" name="company_website" />
      </div>

      <div className="ctp-field" data-wide>
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" required rows={5} {...invalid("message")} />
        <FieldError name="message" errors={errors} />
      </div>

      <div className="ctp-field" data-wide>
        <label htmlFor="source">
          How did you hear about us?
          <Optional />
        </label>
        <input id="source" name="source" />
      </div>

      <div className="ctp-consent">
        <label>
          <input type="checkbox" name="consent" required {...invalid("consent")} />
          <span>
            I agree that my details are processed to respond to this inquiry, per the{" "}
            <Link href="/privacy">privacy policy</Link>.
          </span>
        </label>
        <FieldError name="consent" errors={errors} />
      </div>

      <div className="ctp-send">
        <button type="submit" aria-disabled={status === "submitting"} className="btn btn-primary">
          {status === "submitting" ? "Sending..." : "Send message"}
        </button>
        <p role="status" className="ctp-status">
          {status === "invalid" && errors.length > 0
            ? "Your message was not sent. Please check the fields marked above."
            : null}
          {status === "failed"
            ? "Something went wrong and your message was not sent. Your text is still here, please try again."
            : null}
        </p>
        <p className="ctp-noscript">
          This form needs JavaScript. You can also reach us in the ways listed below.
        </p>
      </div>
    </form>
  );
}
