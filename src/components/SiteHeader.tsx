"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { LogoMark } from "./Brand";
import { business, nav } from "@/lib/site";

function isCurrent(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(href + "/");
}

export function SiteHeader() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    const outside = ["main", "site-footer"].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    outside.forEach((el) => el.setAttribute("inert", ""));

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current || !buttonRef.current) return;
      const items = [buttonRef.current, ...Array.from(panelRef.current.querySelectorAll<HTMLElement>("a[href], button"))];
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };

    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      root.style.overflow = prevOverflow;
      outside.forEach((el) => el.removeAttribute("inert"));
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-paper">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60] focus:rounded-full focus:bg-spruce focus:px-4 focus:py-2 focus:font-bold focus:text-paper"
      >
        Skip to content
      </a>
      <div className="wrap flex h-16 items-center justify-between gap-3 lg:h-[4.5rem]">
        <Link href="/" className="group flex min-w-0 items-center gap-2.5" onClick={closeMenu}>
          <LogoMark className="h-9 w-9 flex-none transition-transform duration-300 ease-[var(--ease-soft)] group-hover:rotate-12 motion-reduce:transition-none motion-reduce:group-hover:rotate-0" />
          <span className="flex flex-col leading-none">
            <span className="font-display text-[1.375rem] leading-none">Mosswright</span>
            <span className="mt-1 text-xs leading-none text-shale">Landscape Co.</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => {
              const current = isCurrent(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={current ? "page" : undefined}
                    className={`relative rounded-full px-4 py-2 font-bold transition-colors duration-150 hover:bg-paper-deep ${
                      current ? "bg-paper-deep" : ""
                    }`}
                  >
                    {item.label}
                    {current && <span aria-hidden="true" className="absolute inset-x-4 -bottom-0.5 h-[3px] rounded-full bg-flag" />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex flex-none items-center gap-2">
          <a href={business.phoneHref} className="link mr-3 hidden items-center gap-2 font-bold xl:inline-flex">
            <Phone aria-hidden="true" className="h-4 w-4" />
            {business.phone}
          </a>
          <Link href="/quote" className="btn btn-primary hidden min-h-10! px-4! sm:inline-flex" onClick={closeMenu}>
            Get a quote
          </Link>
          <button
            ref={buttonRef}
            type="button"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-spruce px-3.5 py-1.5 font-bold transition-colors hover:bg-spruce hover:text-paper lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
            <span className="max-[359px]:sr-only">{open ? "Close" : "Menu"}</span>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        ref={panelRef}
        className={`fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto border-t border-rule bg-paper transition-[opacity,transform,visibility] duration-200 ease-[var(--ease-soft)] motion-reduce:transition-none lg:hidden ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
        }`}
      >
        <div className="wrap flex min-h-full flex-col py-6">
          <nav aria-label="Main menu">
            <ul>
              {[{ href: "/", label: "Home" }, ...nav].map((item) => {
                const current = item.href === "/" ? pathname === "/" : isCurrent(pathname, item.href);
                return (
                  <li key={item.href} className="border-b border-rule">
                    <Link
                      href={item.href}
                      aria-current={current ? "page" : undefined}
                      onClick={closeMenu}
                      className="flex items-center justify-between py-4 font-display text-[1.75rem] leading-tight"
                    >
                      {item.label}
                      {current && (
                        <span className="rounded-full bg-paper-deep px-3 py-1 font-sans text-sm font-bold">You are here</span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <Link href="/quote" onClick={closeMenu} className="btn btn-primary mt-8 w-full">
            Get a quote
          </Link>
          <div className="mt-8 space-y-1 text-shale">
            <p>
              Call <a className="link font-bold text-spruce" href={business.phoneHref}>{business.phone}</a>
            </p>
            <p>Monday to Friday, 7:30 am to 4:30 pm</p>
          </div>
        </div>
      </div>
    </header>
  );
}
