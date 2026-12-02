import { CtaBand, PageHead } from "@/components/Bits";
import { GalleryArt } from "@/components/GalleryArt";
import { gallery } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Project gallery",
  description:
    "Plan drawings of sample Mosswright projects: a rain garden, a terraced slope, a lawn turned meadow, a fern garden, a courtyard and a kitchen garden.",
  path: "/gallery",
});

// Uneven spans so the grid reads like a pinned-up drawing set, not a row of equal cards.
const spans = [
  "md:col-span-7",
  "md:col-span-5 md:mt-16",
  "md:col-span-5",
  "md:col-span-7 md:-mt-10",
  "md:col-span-6",
  "md:col-span-6 md:mt-12",
];

export default function GalleryPage() {
  return (
    <>
      <PageHead
        title="Six gardens, drawn from above"
        intro="We show our work the way we plan it: as scaled drawings. Each sheet below is a sample project of the kind we build, redrawn for this site."
      >
        <p className="mt-4 max-w-[60ch] text-sm text-shale">
          These are illustrations of sample projects, not photographs of finished client gardens.
        </p>
      </PageHead>

      <section aria-label="Project drawings" className="py-14 md:py-20">
        <ul className="wrap grid gap-12 md:grid-cols-12 md:gap-x-10 md:gap-y-16">
          {gallery.map((item, i) => (
            <li key={item.id} className={spans[i]}>
              <figure className="group">
                <div className="overflow-hidden rounded-[var(--radius-sheet)] shadow-[0_1px_0_rgb(20_52_42/0.08),0_18px_36px_-24px_rgb(20_52_42/0.5)] transition-transform duration-300 ease-[var(--ease-soft)] group-hover:-translate-y-0.5 motion-reduce:transition-none">
                  <GalleryArt item={item} className="block h-auto w-full" />
                </div>
                <figcaption className="mt-4 grid gap-1 sm:grid-cols-[2.5rem_1fr] sm:gap-x-3">
                  <span aria-hidden="true" className="hidden h-8 w-8 items-center justify-center rounded-full border-[1.5px] border-spruce text-xs font-bold sm:inline-flex">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h2 className="font-display text-h3">{item.title}</h2>
                    <p className="mt-1 text-sm font-bold text-shale">
                      {item.place} · {item.services.join(", ")}
                    </p>
                    <p className="mt-2 max-w-[52ch] text-shale">{item.caption}</p>
                  </div>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand title="Want a drawing of your own yard?" />
    </>
  );
}
