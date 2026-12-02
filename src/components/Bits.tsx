import Link from "next/link";
import { Contours } from "./Brand";
import { business } from "@/lib/site";

/** Small pink survey flag, used as a list bullet. */
export function FlagBullet({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 20" aria-hidden="true" focusable="false" className={className}>
      <path d="M3 2v17" stroke="#14342a" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M3 2.5l11 3.2-11 3.3z" fill="#ff6fa8" stroke="#14342a" strokeWidth="0.8" strokeLinejoin="round" />
    </svg>
  );
}

/** Round reference tag, the way plans key plants and steps. */
export function Tag({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-10 w-10 flex-none items-center justify-center rounded-full border-[1.5px] border-spruce bg-sheet text-sm font-bold ${className}`}
    >
      {children}
    </span>
  );
}

export function PageHead({ title, intro, children }: { title: string; intro: string; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-rule">
      <Contours className="pointer-events-none absolute -right-24 top-0 hidden h-full w-[38rem] text-rule md:block" />
      <div className="wrap relative py-12 md:py-16 lg:py-20">
        <h1 className="max-w-[18ch] font-display text-h1">{title}</h1>
        <p className="mt-5 max-w-[60ch] text-lg text-shale">{intro}</p>
        {children}
      </div>
    </section>
  );
}

export function CtaBand({
  title = "Tell us about your yard",
  text = "The quote form has four short steps and takes about three minutes. We reply within two working days to book a site walk.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section aria-labelledby="cta-heading" className="on-dark relative overflow-hidden bg-spruce text-paper">
      <Contours className="pointer-events-none absolute inset-0 h-full w-full text-spruce-soft" />
      <div className="wrap relative grid gap-8 py-16 md:py-20 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <h2 id="cta-heading" className="font-display text-h2">
            {title}
          </h2>
          <p className="mt-4 max-w-[52ch] text-lg text-paper/90">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
          <Link href="/quote" className="btn btn-primary">
            Get a quote
          </Link>
          <a href={business.phoneHref} className="btn btn-on-dark">
            Call {business.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
