import Link from "next/link";
import { ServiceSymbol } from "@/components/ServiceSymbol";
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
                  className="inline-flex min-h-10 items-center rounded-full border-[1.5px] border-spruce px-4 py-1.5 text-sm font-bold transition-colors hover:bg-spruce hover:text-paper"
                >
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHead>

      {services.map((s, i) => (
        <section
          key={s.slug}
          id={s.slug}
          aria-labelledby={`${s.slug}-heading`}
          className={`border-b border-rule py-14 md:py-20 ${i % 2 ? "bg-sheet" : ""}`}
        >
          <div className="wrap grid gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <ServiceSymbol kind={s.symbol} className="h-16 w-16" />
              <h2 id={`${s.slug}-heading`} className="mt-4 font-display text-h2">
                {s.name}
              </h2>
              <p className="mt-5 text-shale">
                from{" "}
                <span className="font-display text-[2.25rem] leading-none text-spruce">{formatPrice(s.fromPrice)}</span>
                {s.unit && <span> {s.unit}</span>}
              </p>
              <p className="mt-3 text-sm text-shale">{s.timeline}</p>
            </div>
            <div className="lg:col-span-5">
              <p className="text-lg">{s.summary}</p>
              <p className="mt-4 text-shale">{s.detail}</p>
            </div>
            <div className="lg:col-span-3">
              <h3 className="font-sans text-base font-bold">Included</h3>
              <ul className="mt-3 space-y-2.5">
                {s.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <FlagBullet className="mt-0.5 h-5 w-4 flex-none" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link href={`/quote?service=${s.slug}`} className="btn btn-secondary mt-6">
                Get a quote<span className="sr-only"> for {s.name.toLowerCase()}</span>
              </Link>
            </div>
          </div>
        </section>
      ))}

      <section aria-labelledby="factors-heading" className="py-16 md:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 id="factors-heading" className="font-display text-h2">
              What moves a price up
            </h2>
            <p className="mt-4 text-lg text-shale">Three things account for most of the gap between a starting price and a quote.</p>
          </div>
          <dl className="grid gap-8 sm:grid-cols-3 lg:col-span-8">
            {priceFactors.map((f) => (
              <div key={f.title} className="border-t-2 border-spruce pt-4">
                <dt className="font-display text-h3">{f.title}</dt>
                <dd className="mt-2 text-shale">{f.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
