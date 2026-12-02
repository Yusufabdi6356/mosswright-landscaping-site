import { Suspense } from "react";
import { PageHead } from "@/components/Bits";
import { QuoteForm } from "@/components/QuoteForm";
import { steps } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Get a quote",
  description:
    "Four short steps: pick services, describe your yard, set a budget and timing, and tell us how to reach you. We reply within two working days.",
  path: "/quote",
});

export default function QuotePage() {
  return (
    <>
      <PageHead
        title="Get a quote"
        intro="Four short steps, about three minutes. We use your answers to plan the free site walk, then send a written price broken out by area of the yard."
      />
      <section className="py-14 md:py-20">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <Suspense fallback={<p className="text-shale">Loading the quote form…</p>}>
              <QuoteForm />
            </Suspense>
          </div>
          <aside aria-labelledby="after-heading" className="lg:col-span-4">
            <h2 id="after-heading" className="font-display text-h3">
              What happens next
            </h2>
            <ol className="mt-5 space-y-5 border-l-2 border-spruce pl-5">
              {steps.map((s, i) => (
                <li key={s.title}>
                  <p className="font-bold">
                    {i + 1}. {s.title}
                  </p>
                  <p className="mt-1 text-sm text-shale">{s.text}</p>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>
    </>
  );
}
