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

// Number chips cycle through the accent colours; each pair passes AA for its text.
const chips = ["bg-clay text-white", "bg-sun text-spruce", "bg-spruce text-sun", "bg-sky text-spruce", "bg-blush text-spruce", "bg-moss-pale text-spruce"];

export default function GalleryPage() {
  return (
    <>
      <PageHead
        title="Six gardens, drawn from above"
        intro="We show our work the way we plan it: as scaled drawings. Each sheet below is a sample project of the kind we build, redrawn for this site."
      >
        <p className="mt-4 max-w-[60ch] text-sm font-semibold text-sage">
          These are illustrations of sample projects, not photographs of finished client gardens.
        </p>
      </PageHead>

      <section aria-label="Project drawings" className="wrap pt-10 md:pt-16">
        <ul className="grid gap-4 md:grid-cols-2 md:gap-5 xl:grid-cols-3">
          {gallery.map((item, i) => (
            <li key={item.id}>
              <figure className="group card flex h-full flex-col p-2.5 sm:p-3">
                <div className="overflow-hidden rounded-[20px] transition-transform duration-300 ease-[var(--ease-soft)] group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
                  <GalleryArt item={item} className="block h-auto w-full" />
                </div>
                <figcaption className="flex flex-1 gap-3 px-3 pt-5 pb-4 sm:px-4">
                  <span aria-hidden="true" className={`inline-flex h-9 w-9 flex-none items-center justify-center rounded-full text-xs font-extrabold ${chips[i % chips.length]}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h2 className="font-display text-h3">{item.title}</h2>
                    <p className="mt-1 text-sm font-bold text-shale">
                      {item.place} · {item.services.join(", ")}
                    </p>
                    <p className="mt-2 text-shale">{item.caption}</p>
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
