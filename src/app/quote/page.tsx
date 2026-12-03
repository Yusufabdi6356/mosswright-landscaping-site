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
      <section className="wrap pt-10 pb-10 md:pt-16 md:pb-16">
        <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
          <div className="card px-5 py-7 sm:p-10 lg:col-span-8">
            <Suspense fallback={<p className="text-shale">Loading the quote form…</p>}>
              <QuoteForm />
            </Suspense>
          </div>
          <aside aria-labelledby="after-heading" className="on-dark self-start rounded-[28px] bg-spruce p-6 text-paper sm:p-9 lg:col-span-4">
            <h2 id="after-heading" className="font-display text-h3">
              What happens next
            </h2>
            <ol className="mt-6 space-y-5">
              {steps.map((s, i) => (
                <li key={s.title} className="flex gap-3.5">
                  <span aria-hidden="true" className="font-display text-[1.75rem] font-bold leading-none text-sun">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="font-extrabold">
                      <span className="sr-only">{i + 1}. </span>
                      {s.title}
                    </p>
                    <p className="mt-1 text-sm text-sage">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>
    </>
  );
}
