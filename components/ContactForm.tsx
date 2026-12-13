"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { contact, mailtoHref } from "@/content";
import { ArrowIcon } from "./ui";

type Values = {
  name: string;
  email: string;
  organisation: string;
  topic: string;
  message: string;
  consent: boolean;
};
type Required = "name" | "email" | "topic" | "message" | "consent";
type Errors = Partial<Record<Required, string>>;
type Status = "idle" | "sending" | "success" | "error";

const t = contact.form;
const ORDER: Required[] = ["name", "email", "topic", "message", "consent"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const EMPTY: Values = { name: "", email: "", organisation: "", topic: "", message: "", consent: false };

function validate(field: Required, v: Values): string | undefined {
  switch (field) {
    case "name":
      return v.name.trim() ? undefined : t.errors.name;
    case "email":
      return EMAIL_RE.test(v.email.trim()) ? undefined : t.errors.email;
    case "topic":
      return v.topic ? undefined : t.errors.topic;
    case "message":
      return v.message.trim() ? undefined : t.errors.message;
    case "consent":
      return v.consent ? undefined : t.errors.consent;
  }
}

const fieldClass = (invalid: boolean) =>
  `w-full rounded-[2px] border bg-white px-4 text-base text-ink ${invalid ? "border-error" : "border-field"}`;

function ErrorText({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className="m-0 flex items-start gap-1.5 text-sm leading-5 text-error">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="mt-0.5 shrink-0">
        <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.3" />
        <path d="M8 4.75v3.75M8 10.6v.15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      {children}
    </p>
  );
}

function Field({
  id,
  label,
  error,
  className = "",
  children,
}: {
  id: string;
  label: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label htmlFor={id} className="text-sm leading-5 font-medium text-ink">
        {label}
      </label>
      {children}
      {error && <ErrorText id={`${id}-error`}>{error}</ErrorText>}
    </div>
  );
}

export default function ContactForm({ endpoint, email }: { endpoint: string; email: string }) {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const successRef = useRef<HTMLHeadingElement>(null);

  // Partner cards link to #contact with data-topic; pre-select that topic.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = e.target instanceof Element ? e.target.closest("a[data-topic]") : null;
      const topic = link instanceof HTMLElement ? link.dataset.topic : undefined;
      if (!topic) return;
      setValues((v) => ({ ...v, topic }));
      setErrors((er) => ({ ...er, topic: undefined }));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  const subject = `${t.subjectPrefix}: ${values.topic || t.topics[t.topics.length - 1]}`;

  // No endpoint configured: show the email address instead of the form.
  if (!endpoint) {
    return (
      <div className="flex flex-col gap-3 rounded-[2px] border border-line bg-surface p-[clamp(24px,3.33vw,48px)] shadow-card">
        <p className="m-0 text-xs leading-4 font-semibold tracking-[0.14em] text-muted uppercase">
          {contact.fallbackLabel}
        </p>
        <a
          href={mailtoHref(values.topic ? subject : undefined)}
          className="text-[clamp(24px,2.5vw,36px)] leading-[1.25] font-light tracking-[-0.015em] text-ink no-underline [overflow-wrap:anywhere]"
        >
          <span className="u-link">{email}</span>
        </a>
      </div>
    );
  }

  if (status === "success") {
    return (
      <div role="status" className="flex flex-col gap-3 rounded-[2px] border border-line bg-surface p-[clamp(24px,3.33vw,48px)] shadow-card">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="15" stroke="#123B40" strokeWidth="1.5" />
          <path d="M10 16.5l4 4 8-9" stroke="#123B40" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <h3
          ref={successRef}
          tabIndex={-1}
          className="m-0 text-[28px] leading-[1.2] font-light tracking-[-0.02em] text-ink outline-none"
        >
          {t.successTitle}
        </h3>
        <p className="m-0 text-base leading-[1.6] text-body">{t.successBody}</p>
      </div>
    );
  }

  const update = <K extends keyof Values>(field: K, value: Values[K]) => {
    const next = { ...values, [field]: value };
    setValues(next);
    // Once a field shows an error, re-check it as the visitor fixes it.
    if (field !== "organisation" && errors[field as Required]) {
      setErrors({ ...errors, [field]: validate(field as Required, next) });
    }
  };

  // Check a field when the visitor leaves it, unless it's still empty.
  const blur = (field: Required) => {
    const value = values[field];
    if (typeof value === "string" && !value.trim() && !errors[field]) return;
    setErrors({ ...errors, [field]: validate(field, values) });
  };

  const invalid = (field: Required) =>
    errors[field] ? { "aria-invalid": true as const, "aria-describedby": `contact-${field}-error` } : {};

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const found: Errors = {};
    for (const field of ORDER) {
      const message = validate(field, values);
      if (message) found[field] = message;
    }
    setErrors(found);
    const first = ORDER.find((field) => found[field]);
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    const data = new FormData(form);
    // Honeypot: people never see this field, so anything in it is a bot. Pretend it worked.
    if (String(data.get("_gotcha") ?? "").trim()) {
      setStatus("success");
      return;
    }

    setStatus("sending");
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 15000);
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
        signal: controller.signal,
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setValues(EMPTY);
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      window.clearTimeout(timer);
    }
  };

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="relative grid grid-cols-1 gap-x-5 gap-y-6 rounded-[2px] border border-line bg-surface p-[clamp(24px,3.33vw,48px)] shadow-card sm:grid-cols-2"
    >
      <Field id="contact-name" label={t.name} error={errors.name}>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          value={values.name}
          onChange={(e) => update("name", e.target.value)}
          onBlur={() => blur("name")}
          className={`${fieldClass(!!errors.name)} h-12`}
          {...invalid("name")}
        />
      </Field>

      <Field id="contact-email" label={t.email} error={errors.email}>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          required
          value={values.email}
          onChange={(e) => update("email", e.target.value)}
          onBlur={() => blur("email")}
          className={`${fieldClass(!!errors.email)} h-12`}
          {...invalid("email")}
        />
      </Field>

      <Field id="contact-organisation" label={t.organisation}>
        <input
          id="contact-organisation"
          name="organisation"
          type="text"
          autoComplete="organization"
          value={values.organisation}
          onChange={(e) => update("organisation", e.target.value)}
          className={`${fieldClass(false)} h-12`}
        />
      </Field>

      <Field id="contact-topic" label={t.topic} error={errors.topic}>
        <div className="relative">
          <select
            id="contact-topic"
            name="topic"
            required
            value={values.topic}
            onChange={(e) => update("topic", e.target.value)}
            onBlur={() => blur("topic")}
            className={`${fieldClass(!!errors.topic)} h-12 cursor-pointer appearance-none pr-11 ${
              values.topic ? "" : "text-muted"
            }`}
            {...invalid("topic")}
          >
            <option value="" disabled>
              {t.topicPlaceholder}
            </option>
            {t.topics.map((topic) => (
              <option key={topic} value={topic} className="text-ink">
                {topic}
              </option>
            ))}
          </select>
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-ink"
          >
            <path d="M4 6l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </Field>

      <Field id="contact-message" label={t.message} error={errors.message} className="sm:col-span-2">
        <textarea
          id="contact-message"
          name="message"
          required
          rows={6}
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          onBlur={() => blur("message")}
          className={`${fieldClass(!!errors.message)} min-h-40 resize-y py-3 leading-[1.5]`}
          {...invalid("message")}
        />
      </Field>

      <div className="flex flex-col gap-2 sm:col-span-2">
        <div className="flex items-start gap-3">
          <input
            id="contact-consent"
            name="consent"
            type="checkbox"
            value="yes"
            required
            checked={values.consent}
            onChange={(e) => update("consent", e.target.checked)}
            className="mt-0.5 size-5 shrink-0 cursor-pointer accent-teal"
            {...invalid("consent")}
          />
          <label htmlFor="contact-consent" className="text-sm leading-[1.5] text-body">
            {t.consentBefore}
            <Link
              href="/privacy"
              target="_blank"
              className="font-medium text-teal underline underline-offset-2"
            >
              {t.consentLink}
            </Link>
            {t.consentAfter}
          </label>
        </div>
        {errors.consent && <ErrorText id="contact-consent-error">{errors.consent}</ErrorText>}
      </div>

      {/* Honeypot: hidden from people and assistive tech, often filled in by bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="contact-gotcha">{t.honeypot}</label>
        <input id="contact-gotcha" type="text" name="_gotcha" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      <input type="hidden" name="_subject" value={subject} />

      <div className="flex flex-col items-start gap-4 sm:col-span-2">
        {status === "error" && (
          <p
            role="alert"
            className="m-0 rounded-[2px] border border-error/30 bg-white px-4 py-3 text-sm leading-5 text-error"
          >
            {t.failure}{" "}
            <a href={mailtoHref()} className="font-medium text-error underline underline-offset-2">
              {email}
            </a>
            .
          </p>
        )}
        <button type="submit" className="btn btn-teal" disabled={status === "sending"}>
          {status === "sending" ? t.sending : t.submit}
          <ArrowIcon />
        </button>
      </div>
    </form>
  );
}
