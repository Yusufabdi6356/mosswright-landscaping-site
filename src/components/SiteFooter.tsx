import Link from "next/link";
import { LogoMark } from "./Brand";
import { business, nav } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer id="site-footer" className="on-dark mt-6 bg-spruce text-sage">
      <div className="wrap grid gap-10 py-14 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5">
          <div className="flex items-center gap-2.5">
            <LogoMark className="h-10 w-10 ring-2 ring-sun/40 rounded-full" />
            <p className="font-display text-[1.375rem] font-bold leading-none text-paper">{business.name}</p>
          </div>
          <p className="mt-4 max-w-[38ch]">
            Garden design, planting, stonework and rain gardens for homes in and around {business.town}.
          </p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <h2 className="font-sans text-sm font-extrabold uppercase tracking-[0.08em] text-sun">Pages</h2>
          <ul className="mt-3 space-y-1">
            {[{ href: "/", label: "Home" }, ...nav, { href: "/quote", label: "Get a quote" }].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link inline-flex min-h-8 items-center text-paper">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <h2 className="font-sans text-sm font-extrabold uppercase tracking-[0.08em] text-sun">Visit or call</h2>
          <address className="mt-3 not-italic text-paper">
            {business.street}
            <br />
            {business.town}, {business.region}
            <br />
            <a href={business.phoneHref} className="link">
              {business.phone}
            </a>
            <br />
            <a href={`mailto:${business.email}`} className="link">
              {business.email}
            </a>
          </address>
          <dl className="mt-4 space-y-1">
            {business.hours.map((h) => (
              <div key={h.days} className="flex flex-wrap gap-x-2">
                <dt className="font-bold text-paper">{h.days}</dt>
                <dd>{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="border-t border-paper/15">
        <div className="wrap flex flex-col gap-2 py-6 text-sm md:flex-row md:justify-between">
          <p>
            © 2026 {business.name} · {business.street}, {business.town}
          </p>
          <p>A fictional business made for a portfolio demo. Names, prices and quotes are placeholders.</p>
        </div>
      </div>
    </footer>
  );
}
