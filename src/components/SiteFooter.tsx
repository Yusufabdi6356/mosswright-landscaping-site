import Link from "next/link";
import { LogoMark } from "./Brand";
import { business, nav } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer id="site-footer" className="border-t border-rule bg-paper-deep">
      <div className="wrap grid gap-10 py-14 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5">
          <div className="flex items-center gap-2.5">
            <LogoMark className="h-9 w-9" />
            <p className="font-display text-[1.375rem] leading-none">{business.name}</p>
          </div>
          <p className="mt-4 max-w-[38ch] text-shale">
            Garden design, planting, stonework and rain gardens for homes in and around {business.town}.
          </p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <h2 className="font-sans text-base font-bold">Pages</h2>
          <ul className="mt-3 space-y-2">
            {[{ href: "/", label: "Home" }, ...nav, { href: "/quote", label: "Get a quote" }].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <h2 className="font-sans text-base font-bold">Visit or call</h2>
          <address className="mt-3 not-italic">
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
          <dl className="mt-4 space-y-1 text-shale">
            {business.hours.map((h) => (
              <div key={h.days} className="flex flex-wrap gap-x-2">
                <dt className="font-bold text-spruce">{h.days}</dt>
                <dd>{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="border-t border-rule">
        <div className="wrap flex flex-col gap-2 py-5 text-sm text-shale md:flex-row md:justify-between">
          <p>© 2026 {business.name}</p>
          <p>A fictional business made for a portfolio demo. Names, prices and quotes are placeholders.</p>
        </div>
      </div>
    </footer>
  );
}
