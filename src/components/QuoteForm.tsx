"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, CircleCheck, LoaderCircle, Pencil } from "lucide-react";
import { ErrorSummary, FieldError } from "./FieldError";
import { ServiceSymbol, serviceTone } from "./ServiceSymbol";
import { business, formatPrice, services } from "@/lib/site";
import { demoReference, email, type Errors, fakeSend, phone, required } from "@/lib/validate";

const stepNames = ["Services", "Your yard", "Budget and timing", "Your details"] as const;

const yardAreas = [
  { value: "front", label: "Front yard" },
  { value: "back", label: "Back yard" },
  { value: "both", label: "Front and back" },
  { value: "side", label: "Side yard or strip" },
];
const sizes = [
  { value: "small", label: "Small", hint: "Under 500 sq ft, about two parking spaces" },
  { value: "medium", label: "Medium", hint: "500 to 1,500 sq ft, a typical city front yard" },
  { value: "large", label: "Large", hint: "Over 1,500 sq ft, or a whole lot" },
  { value: "unsure", label: "Not sure", hint: "We will measure it on the site walk" },
];
const budgets = [
  { value: "under-2k", label: "Under $2,000" },
  { value: "2k-5k", label: "$2,000 to $5,000" },
  { value: "5k-15k", label: "$5,000 to $15,000" },
  { value: "15k-plus", label: "Over $15,000" },
  { value: "unsure", label: "Not sure yet" },
];
const timings = [
  { value: "asap", label: "As soon as possible" },
  { value: "season", label: "In the next three months" },
  { value: "later", label: "Later this year" },
  { value: "planning", label: "Just planning for now" },
];

type Values = {
  services: string[];
  area: string;
  size: string;
  town: string;
  budget: string;
  timing: string;
  notes: string;
  name: string;
  email: string;
  phone: string;
  contactBy: string;
};

type Key = keyof Values;

const initial: Values = {
  services: [],
  area: "",
  size: "",
  town: "",
  budget: "",
  timing: "",
  notes: "",
  name: "",
  email: "",
  phone: "",
  contactBy: "email",
};

const labels: Record<Key, string> = {
  services: "Services",
  area: "Which part of the yard",
  size: "Rough size",
  town: "Town",
  budget: "Budget",
  timing: "Timing",
  notes: "Anything else",
  name: "Your name",
  email: "Email",
  phone: "Phone",
  contactBy: "How should we reach you",
};

const stepFields: Key[][] = [["services"], ["area", "size", "town"], ["budget", "timing", "notes"], ["name", "email", "phone"]];

function validateStep(step: number, v: Values): Errors<Key> {
  if (step === 0) return { services: v.services.length ? undefined : "Pick at least one service." };
  if (step === 1)
    return {
      area: required(v.area, "Choose which part of the yard."),
      size: required(v.size, "Choose a rough size, or pick Not sure."),
      town: required(v.town, "Choose your town."),
    };
  if (step === 2)
    return {
      budget: required(v.budget, "Choose a budget range, or pick Not sure yet."),
      timing: required(v.timing, "Choose when you would like the work done."),
      notes: v.notes.length > 1000 ? "Keep notes under 1,000 characters." : undefined,
    };
  return {
    name: required(v.name, "Enter your name."),
    email: email(v.email),
    phone: v.contactBy === "phone" ? phone(v.phone, false) : phone(v.phone),
  };
}

const labelOf = (list: { value: string; label: string }[], value: string) => list.find((o) => o.value === value)?.label ?? "";

export function QuoteForm() {
  const params = useSearchParams();
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Values>(initial);
  const [errors, setErrors] = useState<Errors<Key>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [reference, setReference] = useState("");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  // Preselect a service when arriving from a "Get a quote" button on the services page.
  useEffect(() => {
    const s = params.get("service");
    if (s && services.some((x) => x.slug === s)) {
      setValues((v) => (v.services.includes(s) ? v : { ...v, services: [...v.services, s] }));
    }
  }, [params]);

  // Move focus to the new step's heading so screen reader and keyboard users land in the right place.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step]);

  const update = <K extends Key>(k: K, value: Values[K]) => {
    const next = { ...values, [k]: value };
    setValues(next);
    if (errors[k]) setErrors({ ...errors, ...validateStep(step, next) });
  };

  const toggleService = (slug: string) =>
    update("services", values.services.includes(slug) ? values.services.filter((s) => s !== slug) : [...values.services, slug]);

  function next() {
    const found = validateStep(step, values);
    setErrors(found);
    if (Object.values(found).some(Boolean)) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setStep((s) => s + 1);
  }

  function back() {
    setErrors({});
    setStep((s) => s - 1);
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (step < 3) return next();
    const found = validateStep(3, values);
    setErrors(found);
    if (Object.values(found).some(Boolean)) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setStatus("sending");
    await fakeSend();
    setReference(demoReference("Q"));
    setStatus("sent");
    requestAnimationFrame(() => successRef.current?.focus());
  }

  const chosen = services.filter((s) => values.services.includes(s.slug));
  const startingTotal = chosen.reduce((sum, s) => sum + s.fromPrice, 0);

  if (status === "sent") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        data-testid="quote-success"
        className="focus:outline-none"
      >
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-moss-pale"><CircleCheck aria-hidden="true" className="h-8 w-8 text-spruce" /></span>
        <h2 className="mt-4 font-display text-h2">Request {reference} is in.</h2>
        <p className="mt-3 max-w-[60ch] text-lg">
          Thanks, {values.name.trim().split(" ")[0]}. {business.shortName} will {values.contactBy === "phone" ? "call" : "email"} you
          within two working days to book a free site walk in {values.town}.
        </p>
        <dl className="mt-6 grid gap-4 rounded-[20px] bg-paper p-5 sm:grid-cols-3">
          <div>
            <dt className="text-sm font-bold text-shale">Services</dt>
            <dd>{chosen.map((s) => s.name).join(", ")}</dd>
          </div>
          <div>
            <dt className="text-sm font-bold text-shale">Starting prices add up to</dt>
            <dd className="font-display text-h3">{formatPrice(startingTotal)}</dd>
          </div>
          <div>
            <dt className="text-sm font-bold text-shale">Your budget</dt>
            <dd>{labelOf(budgets, values.budget)}</dd>
          </div>
        </dl>
        <p className="mt-6 text-sm text-shale">
          Demo site: nothing was sent. The written quote in a live build follows the site walk.
        </p>
        <Link href="/" className="btn btn-secondary mt-6">
          Back to the home page
        </Link>
      </div>
    );
  }

  const describedBy = (k: Key) => (errors[k] ? `quote-${k}-error` : undefined);
  const visibleErrors = Object.fromEntries(stepFields[step].map((k) => [k, errors[k]]));

  return (
    <form noValidate onSubmit={onSubmit} aria-labelledby="quote-step-heading">
      {/* Progress */}
      <ol className="mb-10 grid grid-cols-4 gap-2" aria-label="Quote steps">
        {stepNames.map((name, i) => {
          const state = i < step ? "done" : i === step ? "current" : "todo";
          return (
            <li key={name} aria-current={state === "current" ? "step" : undefined} className="min-w-0">
              <span
                className={`block h-2 rounded-full ${state === "todo" ? "bg-gravel" : state === "current" ? "bg-clay" : "bg-spruce"}`}
              />
              <span className={`mt-2 flex items-center gap-1.5 text-xs sm:text-sm ${state === "current" ? "font-bold" : "text-shale"}`}>
                {state === "done" && <Check aria-hidden="true" className="h-3.5 w-3.5 flex-none" />}
                <span className="sr-only">
                  Step {i + 1}
                  {state === "done" ? ", done" : ""}:{" "}
                </span>
                <span className="hidden truncate sm:inline">{name}</span>
                <span aria-hidden="true" className="sm:hidden">
                  {i + 1}
                </span>
              </span>
            </li>
          );
        })}
      </ol>

      <p className="text-sm font-bold text-shale">
        Step {step + 1} of {stepNames.length}
      </p>
      <h2 id="quote-step-heading" ref={headingRef} tabIndex={-1} className="mt-1 mb-6 font-display text-h2 focus:outline-none">
        {step === 0 && "What do you need?"}
        {step === 1 && "Tell us about the yard"}
        {step === 2 && "Budget and timing"}
        {step === 3 && "Where should we send the quote?"}
      </h2>

      <ErrorSummary errors={visibleErrors} labels={labels} idPrefix="quote" summaryRef={summaryRef} />

      {step === 0 && (
        <fieldset aria-describedby={["quote-services-hint", describedBy("services")].filter(Boolean).join(" ")}>
          <legend className="field-label">{labels.services}</legend>
          <span id="quote-services-hint" className="field-hint">
            Pick everything that applies. Starting prices are for a typical city lot.
          </span>
          <div id="quote-services" tabIndex={-1} className="grid gap-3 sm:grid-cols-2 focus:outline-none">
            {services.map((s) => (
              <label key={s.slug} className="choice">
                <input
                  type="checkbox"
                  name="services"
                  value={s.slug}
                  checked={values.services.includes(s.slug)}
                  onChange={() => toggleService(s.slug)}
                />
                <span aria-hidden="true" className={`inline-flex h-10 w-10 flex-none items-center justify-center rounded-full ${serviceTone[s.symbol].chip}`}>
                  <ServiceSymbol kind={s.symbol} className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-bold">{s.name}</span>
                  <span className="block text-sm text-shale">
                    from {formatPrice(s.fromPrice)}
                    {s.unit ? ` ${s.unit}` : ""}
                  </span>
                </span>
              </label>
            ))}
          </div>
          <FieldError id="quote-services-error" message={errors.services} />
        </fieldset>
      )}

      {step === 1 && (
        <div className="space-y-8">
          <RadioGroup name="area" legend={labels.area} options={yardAreas} value={values.area} onChange={(v) => update("area", v)} error={errors.area} cols="sm:grid-cols-2" />
          <RadioGroup name="size" legend={labels.size} options={sizes} value={values.size} onChange={(v) => update("size", v)} error={errors.size} cols="sm:grid-cols-2" />
          <div>
            <label htmlFor="quote-town" className="field-label">
              {labels.town}
            </label>
            <span id="quote-town-hint" className="field-hint">
              We work within about 25 minutes of {business.town}.
            </span>
            <select
              id="quote-town"
              className="field sm:max-w-xs"
              value={values.town}
              onChange={(e) => update("town", e.target.value)}
              aria-invalid={errors.town ? true : undefined}
              aria-describedby={["quote-town-hint", describedBy("town")].filter(Boolean).join(" ")}
            >
              <option value="">Choose a town</option>
              {business.serviceArea.map((t) => (
                <option key={t}>{t}</option>
              ))}
              <option value="Somewhere else">Somewhere else</option>
            </select>
            <FieldError id="quote-town-error" message={errors.town} />
            {values.town === "Somewhere else" && (
              <p className="mt-2 text-sm text-shale">We may not reach you, but send the request and we will say so honestly.</p>
            )}
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-8">
          <RadioGroup name="budget" legend={labels.budget} options={budgets} value={values.budget} onChange={(v) => update("budget", v)} error={errors.budget} cols="sm:grid-cols-2" />
          <RadioGroup name="timing" legend={labels.timing} options={timings} value={values.timing} onChange={(v) => update("timing", v)} error={errors.timing} cols="sm:grid-cols-2" />
          <div>
            <label htmlFor="quote-notes" className="field-label">
              {labels.notes} <span className="font-normal text-shale">(optional)</span>
            </label>
            <span id="quote-notes-hint" className="field-hint">
              Slopes, soggy corners, a dog that digs, plants you want to keep.
            </span>
            <textarea
              id="quote-notes"
              className="field"
              value={values.notes}
              onChange={(e) => update("notes", e.target.value)}
              aria-invalid={errors.notes ? true : undefined}
              aria-describedby={["quote-notes-hint", describedBy("notes")].filter(Boolean).join(" ")}
            />
            <FieldError id="quote-notes-error" message={errors.notes} />
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-8">
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="quote-name" className="field-label">
                {labels.name}
              </label>
              <input
                id="quote-name"
                autoComplete="name"
                className="field"
                value={values.name}
                onChange={(e) => update("name", e.target.value)}
                aria-invalid={errors.name ? true : undefined}
                aria-describedby={describedBy("name")}
              />
              <FieldError id="quote-name-error" message={errors.name} />
            </div>
            <div>
              <label htmlFor="quote-email" className="field-label">
                {labels.email}
              </label>
              <input
                id="quote-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                className="field"
                value={values.email}
                onChange={(e) => update("email", e.target.value)}
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={describedBy("email")}
              />
              <FieldError id="quote-email-error" message={errors.email} />
            </div>
          </div>
          <RadioGroup
            name="contactBy"
            legend={labels.contactBy}
            options={[
              { value: "email", label: "Email me" },
              { value: "phone", label: "Call me" },
            ]}
            value={values.contactBy}
            onChange={(v) => update("contactBy", v)}
            cols="grid-cols-2 sm:max-w-md"
          />
          <div className="sm:max-w-sm">
            <label htmlFor="quote-phone" className="field-label">
              {labels.phone} {values.contactBy !== "phone" && <span className="font-normal text-shale">(optional)</span>}
            </label>
            <input
              id="quote-phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              className="field"
              value={values.phone}
              onChange={(e) => update("phone", e.target.value)}
              aria-invalid={errors.phone ? true : undefined}
              aria-describedby={describedBy("phone")}
            />
            <FieldError id="quote-phone-error" message={errors.phone} />
          </div>

          <section aria-labelledby="review-heading" className="rounded-[20px] bg-paper p-5 md:p-6">
            <h3 id="review-heading" className="font-sans text-base font-extrabold tracking-normal">
              Check your request
            </h3>
            <dl className="mt-4 grid gap-x-6 gap-y-4 sm:grid-cols-2">
              <ReviewItem label="Services" onEdit={() => setStep(0)}>
                {chosen.map((s) => s.name).join(", ")}
              </ReviewItem>
              <ReviewItem label="Yard" onEdit={() => setStep(1)}>
                {labelOf(yardAreas, values.area)}, {labelOf(sizes, values.size).toLowerCase()}, {values.town}
              </ReviewItem>
              <ReviewItem label="Budget and timing" onEdit={() => setStep(2)}>
                {labelOf(budgets, values.budget)}, {labelOf(timings, values.timing).toLowerCase()}
              </ReviewItem>
              <div>
                <dt className="text-sm font-bold text-shale">Starting prices add up to</dt>
                <dd className="font-display text-h3">{formatPrice(startingTotal)}</dd>
              </div>
            </dl>
          </section>
        </div>
      )}

      <div className="mt-10 flex flex-col-reverse gap-3 border-t border-gravel pt-6 sm:flex-row sm:items-center sm:justify-between">
        {step > 0 ? (
          <button type="button" className="btn btn-secondary" onClick={back}>
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            Back
          </button>
        ) : (
          <span className="hidden sm:block" />
        )}
        {step < 3 ? (
          <button type="submit" className="btn btn-primary">
            Next: {stepNames[step + 1]}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </button>
        ) : (
          <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
            {status === "sending" ? (
              <>
                <LoaderCircle aria-hidden="true" className="h-5 w-5 animate-spin motion-reduce:animate-none" />
                Sending
              </>
            ) : (
              "Send quote request"
            )}
          </button>
        )}
      </div>
    </form>
  );
}

function RadioGroup({
  name,
  legend,
  options,
  value,
  onChange,
  error,
  cols = "",
}: {
  name: string;
  legend: string;
  options: { value: string; label: string; hint?: string }[];
  value: string;
  onChange: (v: string) => void;
  error?: string;
  cols?: string;
}) {
  return (
    <fieldset aria-describedby={error ? `quote-${name}-error` : undefined}>
      <legend className="field-label">{legend}</legend>
      <div id={`quote-${name}`} tabIndex={-1} className={`grid gap-3 focus:outline-none ${cols}`}>
        {options.map((o) => (
          <label key={o.value} className="choice">
            <input type="radio" name={name} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} />
            <span>
              <span className="block font-bold">{o.label}</span>
              {o.hint && <span className="block text-sm text-shale">{o.hint}</span>}
            </span>
          </label>
        ))}
      </div>
      <FieldError id={`quote-${name}-error`} message={error} />
    </fieldset>
  );
}

function ReviewItem({ label, onEdit, children }: { label: string; onEdit: () => void; children: React.ReactNode }) {
  return (
    <div>
      <dt className="flex items-center gap-2 text-sm font-bold text-shale">
        {label}
        <button type="button" onClick={onEdit} className="inline-flex items-center gap-1 rounded-full px-1.5 text-spruce underline underline-offset-2 min-h-6 hover:decoration-flag hover:decoration-2">
          <Pencil aria-hidden="true" className="h-3 w-3" />
          Edit<span className="sr-only"> {label.toLowerCase()}</span>
        </button>
      </dt>
      <dd>{children}</dd>
    </div>
  );
}
