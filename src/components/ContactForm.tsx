"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { CircleCheck, LoaderCircle } from "lucide-react";
import { ErrorSummary, FieldError } from "./FieldError";
import { demoReference, email, type Errors, fakeSend, firstError, phone, required } from "@/lib/validate";

type Key = "name" | "email" | "phone" | "topic" | "message";
const order: Key[] = ["name", "email", "phone", "topic", "message"];
const labels: Record<Key, string> = {
  name: "Your name",
  email: "Email",
  phone: "Phone",
  topic: "What is it about?",
  message: "Message",
};

const topics = ["A new project", "Seasonal care visits", "A question about a quote", "Something else"];

const empty = { name: "", email: "", phone: "", topic: "", message: "" };

function validate(v: typeof empty): Errors<Key> {
  return {
    name: required(v.name, "Enter your name."),
    email: email(v.email),
    phone: phone(v.phone),
    topic: required(v.topic, "Choose what your message is about."),
    message:
      v.message.trim().length < 20
        ? "Write at least 20 characters so we know what you need."
        : v.message.length > 2000
          ? "Keep the message under 2,000 characters."
          : undefined,
  };
}

export function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Errors<Key>>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [reference, setReference] = useState("");
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const set = (k: Key) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const next = { ...values, [k]: e.target.value };
    setValues(next);
    // After the first submit, errors update as the visitor fixes them.
    if (submitted) setErrors(validate(next));
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    const found = validate(values);
    setErrors(found);
    if (firstError(order, found)) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setStatus("sending");
    await fakeSend();
    setReference(demoReference("MW"));
    setStatus("sent");
    requestAnimationFrame(() => successRef.current?.focus());
  }

  function reset() {
    setValues(empty);
    setErrors({});
    setSubmitted(false);
    setStatus("idle");
  }

  if (status === "sent") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        data-testid="contact-success"
        className="focus:outline-none"
      >
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-moss-pale"><CircleCheck aria-hidden="true" className="h-8 w-8 text-spruce" /></span>
        <h2 className="mt-4 font-display text-h2">Thanks, {values.name.trim().split(" ")[0]}. Message received.</h2>
        <p className="mt-3 text-lg">
          Your reference is <strong>{reference}</strong>. We reply within two working days, to{" "}
          <strong className="break-all">{values.email.trim()}</strong>.
        </p>
        <p className="mt-3 text-sm text-shale">
          Demo site: this form does not send anything. In a live build it would post to the business inbox.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/quote" className="btn btn-primary">
            Start a quote
          </Link>
          <button type="button" className="btn btn-secondary" onClick={reset}>
            Send another message
          </button>
        </div>
      </div>
    );
  }

  const describedBy = (k: Key, hint?: boolean) =>
    [hint ? `contact-${k}-hint` : "", errors[k] ? `contact-${k}-error` : ""].filter(Boolean).join(" ") || undefined;

  return (
    <form noValidate onSubmit={onSubmit} aria-labelledby="contact-form-heading">
      <h2 id="contact-form-heading" className="font-display text-h2">
        Send a message
      </h2>
      <p className="mt-2 mb-8 text-shale">All fields are required unless they say optional.</p>

      <ErrorSummary errors={errors} labels={labels} idPrefix="contact" summaryRef={summaryRef} />

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="field-label">
            {labels.name}
          </label>
          <input
            id="contact-name"
            name="name"
            autoComplete="name"
            className="field"
            value={values.name}
            onChange={set("name")}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={describedBy("name")}
          />
          <FieldError id="contact-name-error" message={errors.name} />
        </div>
        <div>
          <label htmlFor="contact-email" className="field-label">
            {labels.email}
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            className="field"
            value={values.email}
            onChange={set("email")}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={describedBy("email")}
          />
          <FieldError id="contact-email-error" message={errors.email} />
        </div>
        <div>
          <label htmlFor="contact-phone" className="field-label">
            {labels.phone} <span className="font-normal text-shale">(optional)</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            className="field"
            value={values.phone}
            onChange={set("phone")}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={describedBy("phone")}
          />
          <FieldError id="contact-phone-error" message={errors.phone} />
        </div>
        <div>
          <label htmlFor="contact-topic" className="field-label">
            {labels.topic}
          </label>
          <select
            id="contact-topic"
            name="topic"
            className="field"
            value={values.topic}
            onChange={set("topic")}
            aria-invalid={errors.topic ? true : undefined}
            aria-describedby={describedBy("topic")}
          >
            <option value="">Choose one</option>
            {topics.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          <FieldError id="contact-topic-error" message={errors.topic} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className="field-label">
            {labels.message}
          </label>
          <span id="contact-message-hint" className="field-hint">
            Tell us roughly where you are and what you have in mind.
          </span>
          <textarea
            id="contact-message"
            name="message"
            className="field"
            value={values.message}
            onChange={set("message")}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={describedBy("message", true)}
          />
          <FieldError id="contact-message-error" message={errors.message} />
        </div>
      </div>

      <button type="submit" className="btn btn-primary mt-8 w-full sm:w-auto" disabled={status === "sending"}>
        {status === "sending" ? (
          <>
            <LoaderCircle aria-hidden="true" className="h-5 w-5 animate-spin motion-reduce:animate-none" />
            Sending
          </>
        ) : (
          "Send message"
        )}
      </button>
    </form>
  );
}
