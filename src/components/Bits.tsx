import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { business } from "@/lib/site";

/** Small terracotta survey flag, used as a list bullet. */
export function FlagBullet({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 20" aria-hidden="true" focusable="false" className={className}>
      <path d="M3 2v17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M3 2.5l11 3.2-11 3.3z" fill="#e2673a" stroke="currentColor" strokeWidth="0.8" strokeLinejoin="round" />
    </svg>
  );
}

/** Soft sun glow, the only gradient in the system. */
export function SunGlow({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute rounded-full bg-[radial-gradient(circle,rgb(244_183_64/0.35),transparent_65%)] ${className}`}
    />
  );
}

/** Page head: a rounded forest-green panel, like the home hero. */
export function PageHead({ title, intro, children }: { title: string; intro: string; children?: React.ReactNode }) {
  return (
    <section className="wrap pt-2 md:pt-4">
      <div className="on-dark relative overflow-hidden rounded-[28px] bg-spruce px-5 py-9 text-paper sm:px-10 md:rounded-[36px] md:py-14 lg:px-14 lg:py-16">
        <SunGlow className="-right-28 -top-36 h-[26rem] w-[26rem]" />
        <div className="relative">
          <h1 className="max-w-[18ch] font-display text-h1">{title}</h1>
          <p className="mt-5 max-w-[60ch] text-lg text-mist">{intro}</p>
          {children}
        </div>
      </div>
    </section>
  );
}

export function CtaBand({
  title = "Tell us about your yard.",
  text = "The quote form has four short steps and takes about three minutes. We reply within two working days to book a site walk.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section aria-labelledby="cta-heading" className="wrap py-10 md:py-16">
      <div className="on-clay grid gap-6 rounded-[28px] bg-clay px-5 py-8 text-white sm:px-10 md:rounded-[32px] md:py-12 lg:grid-cols-12 lg:items-center lg:px-14">
        <div className="lg:col-span-7">
          <h2 id="cta-heading" className="font-display text-h2">
            {title}
          </h2>
          <p className="mt-4 max-w-[52ch] text-lg">{text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:col-span-5 lg:justify-end">
          <Link href="/quote" className="btn btn-white min-h-[3.375rem]">
            Start my quote
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
          <a href={business.phoneHref} className="btn btn-on-clay min-h-[3.375rem]">
            Call {business.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
