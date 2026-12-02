import Link from "next/link";
import { Info } from "lucide-react";
import { HeroPlan, planSchedule } from "@/components/HeroPlan";
import { ServiceSymbol } from "@/components/ServiceSymbol";
import { CtaBand, FlagBullet, Tag } from "@/components/Bits";
import { formatPrice, sampleTestimonials, services, steps } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Home",
  description:
    "Garden design, planting, stone paths and rain gardens in Wrenhollow. Every Mosswright project starts with a scaled planting plan and a written price.",
  path: "/",
});

const heroFacts = [
  "Free site walk inside our service area",
  "Written price, broken out by area of the yard",
  "Plants replaced free if they fail in the first season",
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-rule">
        <div className="wrap grid gap-10 py-10 md:py-14 lg:grid-cols-12 lg:gap-12 lg:py-20">
          <div className="lg:col-span-5 lg:pt-4">
            <h1 className="font-display text-display">We draw your garden before we dig it.</h1>
            <p className="mt-6 max-w-[34rem] text-lg">
              Mosswright is a design-and-build landscaping crew in Wrenhollow. Every project starts with a scaled
              planting plan, so you see what goes in the ground and what it costs before work begins.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/quote" className="btn btn-primary">
                Get a quote
              </Link>
              <Link href="/services" className="btn btn-secondary">
                See services and prices
              </Link>
            </div>
            <ul className="mt-10 space-y-3">
              {heroFacts.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <FlagBullet className="mt-0.5 h-5 w-4 flex-none" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <figure className="lg:col-span-7">
            <div className="rounded-sheet shadow-[0_1px_0_rgb(20_52_42/0.08),0_22px_44px_-22px_rgb(20_52_42/0.45)] lg:-rotate-[0.8deg]">
              <HeroPlan />
            </div>
            <figcaption className="mt-6">
              <p className="text-sm font-bold">Plant schedule for sheet L-1</p>
              <dl className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 text-sm min-[400px]:grid-cols-2 md:grid-cols-3">
                {planSchedule.map((p) => (
                  <div key={p.code} className="flex items-baseline gap-2.5">
                    <dt className="inline-flex h-7 w-7 flex-none translate-y-1.5 items-center justify-center rounded-full border border-spruce bg-sheet text-[0.6875rem] font-bold">
                      {p.code}
                    </dt>
                    <dd>
                      <span className="botanical">{p.botanical}</span>
                      <span className="text-shale">, {p.common}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Services overview */}
      <section aria-labelledby="services-heading" className="py-16 md:py-24">
        <div className="wrap">
          <div className="grid gap-5 lg:grid-cols-12 lg:items-end">
            <h2 id="services-heading" className="font-display text-h2 lg:col-span-6">
              Services and starting prices
            </h2>
            <p className="max-w-[52ch] text-lg text-shale lg:col-span-6">
              These are starting prices for a typical city lot. Your written quote follows the site walk and only
              changes if the job does.
            </p>
          </div>
          <ul className="mt-10 border-t-2 border-spruce">
            {services.map((s) => (
              <li key={s.slug} className="border-b border-rule">
                <Link
                  href={`/services#${s.slug}`}
                  className="group grid grid-cols-[3rem_1fr] items-center gap-x-4 gap-y-1 px-1 py-5 transition-colors duration-150 hover:bg-sheet sm:grid-cols-[3.5rem_1fr_auto] md:grid-cols-[3.5rem_15rem_1fr_auto] md:gap-x-6 md:px-3"
                >
                  <ServiceSymbol kind={s.symbol} className="row-span-2 h-12 w-12 sm:row-span-1 md:h-14 md:w-14" />
                  <span className="font-display text-h3 decoration-flag decoration-[3px] underline-offset-4 group-hover:underline">
                    {s.name}
                  </span>
                  <span className="hidden text-shale md:block">{s.summary}</span>
                  <span className="col-start-2 text-shale sm:col-start-auto sm:text-right">
                    from <span className="font-display text-xl text-spruce">{formatPrice(s.fromPrice)}</span>
                    {s.unit && <span> {s.unit}</span>}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Process: a real sequence, so it is numbered */}
      <section aria-labelledby="process-heading" className="border-y border-rule bg-sheet py-16 md:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 id="process-heading" className="font-display text-h2">
              How a project runs
            </h2>
            <p className="mt-4 max-w-[40ch] text-lg text-shale">
              From first call to finished beds, a front-yard project usually takes six to ten weeks.
            </p>
          </div>
          <ol className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-8">
            {steps.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <Tag>{i + 1}</Tag>
                <div>
                  <h3 className="font-display text-h3">{step.title}</h3>
                  <p className="mt-2 text-shale">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Sample testimonials */}
      <section aria-labelledby="testimonials-heading" className="py-16 md:py-24">
        <div className="wrap">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <h2 id="testimonials-heading" className="font-display text-h2">
              What clients say
            </h2>
            <p className="inline-flex max-w-[44ch] items-start gap-2 self-start rounded-[var(--radius-field)] border-2 border-dashed border-shale px-4 py-2.5 text-sm font-bold md:self-auto">
              <Info aria-hidden="true" className="mt-0.5 h-4 w-4 flex-none" />
              Sample testimonials. These are placeholder quotes written for this demo, not reviews from real customers.
            </p>
          </div>
          <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
            {sampleTestimonials.map((t, i) => (
              <figure key={t.project} className={i === 0 ? "lg:col-span-6" : "lg:col-span-3"}>
                <span aria-hidden="true" className="block font-display text-6xl leading-[0.6] text-flag">
                  &ldquo;
                </span>
                <blockquote className={`mt-3 ${i === 0 ? "font-display text-[1.625rem] leading-snug" : "text-lg"}`}>
                  <p>{t.quote}</p>
                </blockquote>
                <figcaption className="mt-5 flex flex-wrap items-center gap-2 text-sm">
                  <span className="rounded-full bg-paper-deep px-2.5 py-0.5 font-bold">{t.who}</span>
                  <span className="text-shale">{t.project}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
