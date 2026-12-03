import Link from "next/link";
import { ArrowRight, Check, Info } from "lucide-react";
import { HeroPlan, planSchedule } from "@/components/HeroPlan";
import { GardenArch } from "@/components/GardenArch";
import { ServiceSymbol, serviceTone } from "@/components/ServiceSymbol";
import { CtaBand, SunGlow } from "@/components/Bits";
import { business, formatPrice, sampleTestimonials, services, steps } from "@/lib/site";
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

// Step numerals: large text, each at least 3:1 on the cream card.
const stepColours = ["text-clay", "text-sun-deep", "text-sky-deep", "text-moss"];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="wrap pt-2 md:pt-4">
        <div className="on-dark relative grid overflow-hidden rounded-[28px] bg-spruce px-5 pb-5 pt-7 text-paper sm:px-10 sm:pb-10 sm:pt-12 md:rounded-[36px] lg:grid-cols-2 lg:gap-x-12 lg:px-14 lg:py-16">
          <SunGlow className="-right-28 -top-36 h-[26rem] w-[26rem]" />

          <div className="relative lg:col-start-1 lg:row-start-1 lg:self-end">
            <p className="hidden items-center gap-2 self-start rounded-full border border-paper/30 bg-paper/10 px-3.5 py-1.5 text-[0.8125rem] font-bold sm:inline-flex">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-moss-pale" />
              {business.tagline}
            </p>
            <h1 className="font-display text-[2.5rem] leading-none tracking-[-0.03em] sm:mt-5 sm:text-display">
              We draw your garden <em className="text-sun">before</em> we dig it.
            </h1>
            <p className="mt-4 max-w-[30rem] text-base text-mist sm:mt-6 sm:text-lg">
              Mosswright is a design-and-build landscaping crew in Wrenhollow. Every project starts with a scaled
              planting plan, so you see what goes in the ground and what it costs before work begins.
            </p>
          </div>

          <figure className="relative mx-auto mt-5 w-full max-w-[33.75rem] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0">
            <div className="aspect-square overflow-hidden rounded-[160px_160px_20px_20px] bg-water sm:aspect-[5/6] sm:rounded-[270px_270px_28px_28px]">
              <GardenArch className="block h-full w-full" />
            </div>
            <figcaption className="absolute bottom-3 left-3 rounded-2xl bg-paper/95 px-3.5 py-2.5 text-spruce shadow-[0_20px_40px_-18px_rgb(0_0_0/0.5)] sm:bottom-6 sm:left-4 sm:min-w-[13rem] sm:px-[1.125rem] sm:py-3.5 lg:-left-7 lg:bottom-14">
              <span className="block text-[0.6875rem] font-extrabold uppercase tracking-[0.07em] text-shale sm:text-xs">
                Sample written price
              </span>
              <span className="mt-0.5 block font-display text-2xl font-bold sm:text-[1.875rem]">$4,850</span>
              <span className="hidden text-[0.8125rem] font-semibold sm:block">Front beds · path · rain garden</span>
            </figcaption>
            <span
              aria-hidden="true"
              className="absolute -right-2 top-10 hidden rotate-[4deg] rounded-full bg-clay px-3.5 py-2.5 text-[0.8125rem] font-extrabold text-white sm:block lg:-right-3.5 lg:top-14"
            >
              Plan sheet L-1 · 1:100
            </span>
          </figure>

          <div className="relative mt-5 lg:col-start-1 lg:row-start-2 lg:mt-8 lg:self-start">
            <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3">
              <Link href="/quote" className="btn btn-sun min-h-[3.375rem] px-7">
                Get a quote
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
              <Link href="/services" className="btn btn-on-dark min-h-[3.25rem] px-[1.625rem]">
                Services and prices
              </Link>
            </div>
            <ul className="mt-7 flex flex-col gap-2.5 text-sm font-semibold text-sage sm:mt-9 sm:flex-row sm:flex-wrap sm:gap-x-6">
              {heroFacts.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <Check aria-hidden="true" className="mt-0.5 h-4 w-4 flex-none text-sun" strokeWidth={3} />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Services overview: colour tiles on desktop, colour bars on phones */}
      <section aria-labelledby="services-heading" className="wrap pt-14 pb-6 md:pt-24 md:pb-10">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <h2 id="services-heading" className="max-w-[40rem] font-display text-h2">
            Services, with the price on the tin.
          </h2>
          <p className="max-w-[26rem] text-shale md:text-lg">
            These are starting prices for a typical city lot. Your written quote follows the site walk and only changes if
            the job does.
          </p>
        </div>
        <ul className="mt-8 grid gap-2.5 sm:grid-cols-2 sm:gap-4 md:mt-10 xl:grid-cols-5">
          {services.map((s) => {
            const tone = serviceTone[s.symbol];
            return (
              <li key={s.slug} className="sm:last:col-span-2 xl:last:col-span-1">
                <Link
                  href={`/services#${s.slug}`}
                  className={`group flex h-full items-center justify-between gap-3 rounded-[22px] px-5 py-[1.125rem] transition-transform duration-200 ease-[var(--ease-soft)] hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:min-h-[16.25rem] sm:flex-col sm:items-start sm:justify-between sm:rounded-[28px] sm:p-[1.625rem] ${tone.tile}`}
                >
                  <ServiceSymbol kind={s.symbol} className="hidden h-11 w-11 sm:block" />
                  <span className="block min-w-0 sm:w-full">
                    <span className="block font-display text-[1.1875rem] font-bold leading-tight sm:text-[1.625rem] sm:leading-[1.1]">
                      {s.name}
                    </span>
                    <span className={`mt-2 hidden text-sm sm:block ${tone.muted}`}>{s.summary}</span>
                    <span className="mt-[1.125rem] hidden font-extrabold sm:block">
                      from <span className={`font-display text-[1.75rem] ${tone.price}`}>{formatPrice(s.fromPrice)}</span>
                      {s.unit && <span className="text-[0.8125rem]"> {s.unit}</span>}
                    </span>
                  </span>
                  <span className={`flex-none text-right text-[0.9375rem] font-extrabold sm:hidden ${tone.price}`}>
                    from {formatPrice(s.fromPrice)}
                    {s.unit && <span className="block text-xs font-bold">{s.unit}</span>}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* The plan sheet, so visitors see what "a scaled plan" means */}
      <section aria-labelledby="plan-heading" className="wrap py-10 md:py-14">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-5">
            <h2 id="plan-heading" className="font-display text-h2">
              The plan comes first.
            </h2>
            <p className="mt-4 max-w-[34rem] text-shale md:text-lg">
              This sample sheet shows the kind of drawing every project starts with: each plant named, placed and keyed to
              a schedule, at a scale of 1:100.
            </p>
            <div className="mt-6 rounded-[20px] border border-rule bg-sheet p-5">
              <p className="text-sm font-extrabold">Plant schedule for sheet L-1</p>
              <dl className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2.5 text-sm min-[420px]:grid-cols-2">
                {planSchedule.map((p) => (
                  <div key={p.code} className="flex items-baseline gap-2.5">
                    <dt className="inline-flex h-7 w-7 flex-none translate-y-1.5 items-center justify-center rounded-full bg-spruce text-[0.6875rem] font-bold text-sun">
                      {p.code}
                    </dt>
                    <dd>
                      <span className="botanical">{p.botanical}</span>
                      <span className="text-shale">, {p.common}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <figure className="lg:col-span-7">
            <div className="overflow-hidden rounded-[28px] border border-rule bg-sheet p-2 shadow-[0_22px_44px_-26px_rgb(18_61_44/0.45)] sm:p-3">
              <div className="overflow-hidden rounded-[20px]">
                <HeroPlan />
              </div>
            </div>
          </figure>
        </div>
      </section>

      {/* Process: a real sequence, so it is numbered */}
      <section aria-labelledby="process-heading" className="wrap py-6 md:py-12">
        <div className="card px-5 py-7 sm:p-10 md:rounded-[36px] lg:p-12">
          <h2 id="process-heading" className="font-display text-h2">
            How a project runs
          </h2>
          <p className="mt-2 text-shale md:text-lg">
            From first call to finished beds, a front-yard project usually takes six to ten weeks.
          </p>
          <ol className="mt-7 grid gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4">
            {steps.map((step, i) => (
              <li key={step.title} className="flex gap-3.5 sm:block">
                <span aria-hidden="true" className={`font-display text-[2.125rem] font-bold leading-none sm:text-[4rem] ${stepColours[i]}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-sans text-lg font-extrabold tracking-normal sm:mt-3 sm:text-[1.1875rem]">{step.title}</h3>
                  <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-shale sm:text-base">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Sample testimonials */}
      <section aria-labelledby="testimonials-heading" className="wrap pt-10 md:pt-16">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 id="testimonials-heading" className="font-display text-h2">
            What clients say
          </h2>
          <p className="inline-flex max-w-[46ch] items-start gap-2 self-start rounded-2xl border-2 border-dashed border-shale px-4 py-2.5 text-sm font-bold md:self-auto">
            <Info aria-hidden="true" className="mt-0.5 h-4 w-4 flex-none" />
            Sample testimonials. These are placeholder quotes written for this demo, not reviews from real customers.
          </p>
        </div>
        <div className="mt-8 grid gap-4 lg:grid-cols-12 lg:gap-5">
          {sampleTestimonials.map((t, i) => (
            <figure
              key={t.project}
              className={`flex flex-col rounded-[28px] p-6 text-spruce sm:p-9 md:rounded-[32px] ${
                i === 0 ? "bg-moss-pale lg:col-span-6" : "bg-moss-light lg:col-span-3"
              }`}
            >
              <p className="text-xs font-extrabold uppercase tracking-[0.08em]">Sample testimonial · not a real review</p>
              <blockquote
                className={`mt-4 flex-1 font-display font-medium ${i === 0 ? "text-[1.5rem] leading-[1.3] sm:text-[1.75rem]" : "text-[1.25rem] leading-[1.35]"}`}
              >
                <p>&ldquo;{t.quote}&rdquo;</p>
              </blockquote>
              <figcaption className="mt-5 flex flex-wrap items-center gap-2 text-sm font-bold">
                <span className="rounded-full bg-spruce px-2.5 py-0.5 text-paper">{t.who}</span>
                <span>{t.project}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
