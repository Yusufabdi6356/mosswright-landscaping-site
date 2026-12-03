import Link from "next/link";
import { ServiceSymbol, serviceTone } from "@/components/ServiceSymbol";
import { CtaBand, FlagBullet, PageHead } from "@/components/Bits";
import { formatPrice, services } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Services and prices",
  description:
    "Garden design from $450, planting from $1,200, stone paths and patios from $2,800, rain gardens from $1,600 and seasonal care from $140 a visit.",
  path: "/services",
});

const priceFactors = [
  {
    title: "Access",
    text: "No side gate means every bag of gravel goes through the house or over the fence by hand. That adds labour, and we price it up front.",
  },
  {
    title: "Soil",
    text: "Heavy clay drains slowly. Patios on clay need a deeper base, and rain gardens need a larger basin.",
  },
  {
    title: "Plant size",
    text: "A one-gallon shrub costs a fraction of a five-gallon one and catches up in two or three seasons. We show both prices on the plan.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHead
        title="Services and prices"
        intro="Five kinds of work, each with a starting price for a typical city lot. Most projects combine two or three. Your written quote comes after the site walk."
      >
        <nav aria-label="Services on this page" className="mt-8">
          <ul className="flex flex-wrap gap-2">
            {services.map((s) => (
              <li key={s.slug}>
                <a
                  href={`#${s.slug}`}
                  className="inline-flex min-h-11 items-center rounded-full border-2 border-paper/40 px-4 py-1.5 text-sm font-bold text-paper transition-colors hover:border-paper hover:bg-paper hover:text-spruce"
                >
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHead>

      <div className="wrap space-y-5 pt-10 md:space-y-6 md:pt-16">
        {services.map((s) => {
          const tone = serviceTone[s.symbol];
          return (
            <section key={s.slug} id={s.slug} aria-labelledby={`${s.slug}-heading`} className="grid gap-3 lg:grid-cols-12 lg:gap-5">
              <div className={`flex flex-col justify-between gap-8 rounded-[28px] p-6 sm:p-9 lg:col-span-5 ${tone.tile}`}>
                <ServiceSymbol kind={s.symbol} className="h-12 w-12" />
                <div>
                  <h2 id={`${s.slug}-heading`} className="font-display text-h2">
                    {s.name}
                  </h2>
                  <p className="mt-5 font-extrabold">
                    from{" "}
                    <span className={`font-display text-[2.5rem] leading-none ${tone.price}`}>{formatPrice(s.fromPrice)}</span>
                    {s.unit && <span> {s.unit}</span>}
                  </p>
                  <p className={`mt-3 text-sm font-semibold ${tone.muted}`}>{s.timeline}</p>
                </div>
              </div>
              <div className="card grid gap-8 p-6 sm:p-9 md:grid-cols-2 lg:col-span-7">
                <div>
                  <p className="text-lg font-semibold">{s.summary}</p>
                  <p className="mt-4 text-shale">{s.detail}</p>
                </div>
                <div className="flex flex-col">
                  <h3 className="font-sans text-base font-extrabold tracking-normal">Included</h3>
                  <ul className="mt-3 space-y-2.5">
                    {s.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <FlagBullet className="mt-0.5 h-5 w-4 flex-none" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href={`/quote?service=${s.slug}`} className="btn btn-secondary mt-6 self-start">
                    Get a quote<span className="sr-only"> for {s.name.toLowerCase()}</span>
                  </Link>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <section aria-labelledby="factors-heading" className="wrap pt-14 md:pt-24">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 id="factors-heading" className="font-display text-h2">
              What moves a price up
            </h2>
            <p className="mt-4 text-shale md:text-lg">Three things account for most of the gap between a starting price and a quote.</p>
          </div>
          <dl className="grid gap-4 sm:grid-cols-3 lg:col-span-8">
            {priceFactors.map((f, i) => (
              <div key={f.title} className="card p-6">
                <dt className="flex items-center gap-3 font-display text-h3">
                  <span aria-hidden="true" className={`h-3 w-3 flex-none rounded-full ${["bg-flag", "bg-sun", "bg-sky"][i]}`} />
                  {f.title}
                </dt>
                <dd className="mt-3 text-shale">{f.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
