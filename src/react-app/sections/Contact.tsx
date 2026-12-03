import { Check, Copy, Mail, MapPin, Phone, Send } from "lucide-react";
import { type FormEvent, useState } from "react";
import { shared } from "../data/shared";
import type { PortfolioContent } from "../data/types";
import { useLanguage } from "../i18n/context";
import { Container } from "../components/Container";
import { Reveal } from "../components/Reveal";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const sendTimeoutMs = 20000;

function deliveryError(copy: PortfolioContent["contact"], detail = "") {
  if (/activat/i.test(detail)) {
    return copy.activate(shared.email);
  }
  return copy.failed(shared.email);
}

async function deliverInquiry(
  name: string,
  email: string,
  message: string,
  subject: string,
  signal: AbortSignal,
) {
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, message }),
      signal,
    });
    const result = (await response.json().catch(() => null)) as {
      error?: string;
      ok?: boolean;
    } | null;
    if (response.ok && result?.ok) {
      return { ok: true as const };
    }
    if (result?.error && /activat/i.test(result.error)) {
      return { ok: false as const, error: result.error };
    }
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      throw error;
    }
  }

  const payload = new FormData();
  payload.set("name", name);
  payload.set("email", email);
  payload.set("message", message);
  payload.set("_captcha", "false");
  payload.set("_replyto", email);
  payload.set("_subject", subject);
  payload.set("_template", "table");

  const response = await fetch(`https://formsubmit.co/ajax/${shared.email}`, {
    method: "POST",
    headers: { Accept: "application/json" },
    body: payload,
    signal,
  });
  const result = (await response.json().catch(() => null)) as {
    success?: boolean | string;
    message?: string;
  } | null;

  if (result?.success === true || result?.success === "true") {
    return { ok: true as const };
  }

  return { ok: false as const, error: result?.message || "" };
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const { t } = useLanguage();
  const copy = t.contact;

  const copyEmail = async () => {
    await navigator.clipboard.writeText(shared.email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const honeypot = String(data.get("contact_hp") ?? "").trim();

    if (honeypot) {
      form.reset();
      setError("");
      setStatus(copy.sent);
      return;
    }

    if (!name || !email || !message || !emailPattern.test(email)) {
      setError(copy.invalid);
      setStatus("");
      return;
    }

    setSending(true);
    setError("");
    setStatus("");

    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), sendTimeoutMs);

    try {
      const delivered = await deliverInquiry(
        name,
        email,
        message,
        copy.subject(name),
        controller.signal,
      );
      if (!delivered.ok) {
        setError(deliveryError(copy, "error" in delivered ? delivered.error : ""));
        return;
      }

      form.reset();
      setStatus(copy.sent);
    } catch {
      setError(deliveryError(copy));
    } finally {
      window.clearTimeout(timer);
      setSending(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 py-16 sm:py-24">
      <Container className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] lg:gap-12">
        <Reveal>
          <p className="eyebrow">{copy.index}</p>
          <h2 className="display mt-4 text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
            {copy.titleLines.map((line, index) => (
              <span key={index} className="block">
                {line}
              </span>
            ))}
          </h2>
          <p className="mt-6 max-w-md text-base leading-7 text-muted">{copy.intro}</p>
          <ul className="mt-6 space-y-3 text-sm">
            <li className="flex flex-wrap items-center gap-2">
              <Mail size={15} className="text-accent" />
              <a
                href={`mailto:${shared.email}`}
                className="text-ink no-underline hover:text-accent"
              >
                {shared.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-line px-2.5 py-1 text-xs text-muted hover:text-ink"
              >
                {copied ? <Check size={12} /> : <Copy size={12} />}
                {copied ? copy.copied : copy.copy}
              </button>
            </li>
            <li>
              <a
                href={`tel:${shared.phone}`}
                className="inline-flex items-center gap-2 text-ink no-underline hover:text-accent"
              >
                <Phone size={15} className="text-accent" />
                {shared.phoneDisplay}
              </a>
            </li>
            <li className="inline-flex items-center gap-2 text-muted">
              <MapPin size={15} className="text-accent" />
              {t.profile.location}
            </li>
          </ul>
          <p className="mt-4 text-sm text-muted">{t.profile.languages}</p>
        </Reveal>

        <Reveal delay={0.06}>
          <form onSubmit={onSubmit} className="panel space-y-4 p-5 sm:p-6" noValidate>
            <input
              id="contact-hp"
              name="contact_hp"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="sr-only"
            />
            <label className="block text-sm text-muted">
              {copy.name}
              <input className="field mt-2" name="name" autoComplete="name" disabled={sending} />
            </label>
            <label className="block text-sm text-muted">
              {copy.email}
              <input
                className="field mt-2"
                name="email"
                type="email"
                autoComplete="email"
                disabled={sending}
              />
            </label>
            <label className="block text-sm text-muted">
              {copy.message}
              <textarea
                className="field mt-2 min-h-32 resize-y"
                name="message"
                disabled={sending}
              />
            </label>
            <button type="submit" className="btn btn-primary" disabled={sending}>
              <Send size={16} strokeWidth={2.25} />
              {sending ? copy.sending : copy.send}
            </button>
            {error ? <p className="text-sm text-accent">{error}</p> : null}
            {status ? <p className="text-sm text-muted">{status}</p> : null}
          </form>
        </Reveal>
      </Container>
    </section>
  );
}
