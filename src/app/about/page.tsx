import { CtaBand, FlagBullet, PageHead } from "@/components/Bits";
import { business, team } from "@/lib/site";
import { blobPath, scallopPath } from "@/lib/geometry";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About us",
  description:
    "Mosswright is a seven-person design-and-build landscaping crew in Wrenhollow, working in Gullhaven, Sorrel Creek, Foxglove Hill and Ketch Harbor.",
  path: "/about",
});

const rules = [
  {
    title: "Plant for the site you have",
    text: "Before we pick a single plant we note sun hours, wind, and how fast the soil drains. A shady clay corner gets sword fern and salal, whatever the catalogue says.",
  },
  {
    title: "Keep the water on the lot",
    text: "Every plan shows where roof and path water goes. Where the soil allows, it soaks into a planted basin instead of running to the street drain.",
  },
  {
    title: "Put the price in writing",
    text: "Quotes are split by area of the yard so you can drop or delay a part. If you ask for a change on site, you get the price for it before we start.",
  },
];

const towns = [
  { name: "Wrenhollow", x: 300, y: 190, home: true },
  { name: "Gullhaven", x: 150, y: 110 },
  { name: "Sorrel Creek", x: 430, y: 120 },
  { name: "Foxglove Hill", x: 445, y: 270 },
  { name: "Ketch Harbor", x: 135, y: 285 },
];

function ServiceAreaMap() {
  return (
    <svg
      viewBox="0 0 600 380"
      role="img"
      aria-labelledby="map-title"
      className="block h-auto w-full rounded-[var(--radius-sheet)] border border-spruce bg-sheet"
    >
      <title id="map-title">
        Sketch map of the service area: Wrenhollow in the centre, with Gullhaven, Sorrel Creek, Foxglove Hill and
        Ketch Harbor around it, all within about 25 minutes&apos; drive.
      </title>
      <defs>
        <pattern id="sea" width="18" height="10" patternUnits="userSpaceOnUse">
          <path d="M0 6 Q4.5 3 9 6 T18 6" fill="none" stroke="#4a5d66" strokeWidth="0.8" opacity="0.5" />
        </pattern>
      </defs>
      {/* Sea on the west */}
      <path d="M0 0 H70 C 95 60, 60 120, 85 180 S 70 300, 95 380 H0 Z" fill="#c4d9de" />
      <path d="M0 0 H70 C 95 60, 60 120, 85 180 S 70 300, 95 380 H0 Z" fill="url(#sea)" />
      <path d="M70 0 C 95 60, 60 120, 85 180 S 70 300, 95 380" fill="none" stroke="#4a5d66" strokeWidth="1.5" />
      {/* Contours */}
      <g fill="none" stroke="#c5ccbf" strokeWidth="1">
        {[0.35, 0.6, 0.85, 1.1].map((k, i) => (
          <path key={i} d={blobPath(500, 330, 130 * k, 80 * k, 2 + i, 0.1)} />
        ))}
        {[0.4, 0.7, 1].map((k, i) => (
          <path key={`n${i}`} d={blobPath(520, 40, 110 * k, 60 * k, 5 + i, 0.1)} />
        ))}
      </g>
      {/* River */}
      <path d="M600 160 C 520 170, 470 200, 400 196 S 300 210, 230 230 S 120 250, 86 250" fill="none" stroke="#4a5d66" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      {/* Service radius */}
      <circle cx="300" cy="190" r="175" fill="none" stroke="#14342a" strokeWidth="1.2" strokeDasharray="10 6" />
      {/* Trees */}
      {[
        [220, 70],
        [250, 300],
        [370, 320],
        [520, 220],
        [360, 60],
      ].map(([x, y], i) => (
        <path key={i} d={scallopPath(x, y, 11, 8)} fill="#b9cfa3" stroke="#4e7a3a" strokeWidth="1.2" />
      ))}
      {/* Towns */}
      {towns.map((t) => (
        <g key={t.name}>
          {t.home ? (
            <>
              <line x1={t.x} y1={t.y} x2={t.x} y2={t.y - 22} stroke="#14342a" strokeWidth="2" />
              <path d={`M${t.x} ${t.y - 22} L${t.x + 18} ${t.y - 16.5} L${t.x} ${t.y - 11} Z`} fill="#ff6fa8" stroke="#14342a" strokeWidth="1" />
              <circle cx={t.x} cy={t.y} r="5" fill="#14342a" />
            </>
          ) : (
            <circle cx={t.x} cy={t.y} r="4.5" fill="#fbfcf9" stroke="#14342a" strokeWidth="2" />
          )}
          <text
            x={t.x + (t.home ? 10 : 9)}
            y={t.y + (t.home ? 18 : 18)}
            fontSize={t.home ? 17 : 14}
            fontWeight={t.home ? 700 : 400}
            fill="#14342a"
            className="font-sans"
          >
            {t.name}
          </text>
        </g>
      ))}
      <text x="18" y="360" fontSize="12" fill="#14342a" className="font-sans" fontStyle="italic">
        Salt Fork Bay
      </text>
    </svg>
  );
}

function Monogram({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .join("");
  return (
    <svg viewBox="0 0 80 80" aria-hidden="true" focusable="false" className="h-20 w-20 flex-none">
      <path d={scallopPath(40, 40, 30, 10, 0.1)} fill="#b9cfa3" stroke="#4e7a3a" strokeWidth="2" />
      <text x="40" y="47" textAnchor="middle" fontSize="20" fill="#14342a" className="font-display">
        {initials}
      </text>
    </svg>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHead
        title="A small crew that draws first"
        intro={`Mosswright started in ${business.founded} with one designer, a drafting table and a borrowed truck. Today we are seven people: two designers, a stonemason, and four installers who also run the seasonal care visits.`}
      />

      <section aria-labelledby="rules-heading" className="py-16 md:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-12">
          <h2 id="rules-heading" className="font-display text-h2 lg:col-span-4">
            Three rules we work by
          </h2>
          <div className="space-y-10 lg:col-span-7 lg:col-start-6">
            {rules.map((r) => (
              <div key={r.title} className="grid gap-2 border-l-[3px] border-moss pl-5 md:pl-6">
                <h3 className="font-display text-h3">{r.title}</h3>
                <p className="text-shale">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="team-heading" className="border-y border-rule bg-sheet py-16 md:py-24">
        <div className="wrap">
          <h2 id="team-heading" className="font-display text-h2">
            Who you will meet
          </h2>
          <ul className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
            {team.map((p) => (
              <li key={p.name} className="flex gap-5 md:flex-col">
                <Monogram name={p.name} />
                <div>
                  <h3 className="font-display text-h3">{p.name}</h3>
                  <p className="mt-1 font-bold">{p.role}</p>
                  <p className="mt-2 text-shale">{p.bio}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="area-heading" className="py-16 md:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-4">
            <h2 id="area-heading" className="font-display text-h2">
              Where we work
            </h2>
            <p className="mt-4 text-lg text-shale">
              Our yard is in {business.town}. We take jobs within about 25 minutes&apos; drive, so crews spend the day
              working instead of driving.
            </p>
            <ul className="mt-6 space-y-2">
              {business.serviceArea.map((t) => (
                <li key={t} className="flex items-center gap-2.5">
                  <FlagBullet className="h-5 w-4 flex-none" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-8">
            <ServiceAreaMap />
          </div>
        </div>
      </section>

      <CtaBand title="Want us to walk your yard?" />
    </>
  );
}
