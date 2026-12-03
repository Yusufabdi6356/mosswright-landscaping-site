"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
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
        className="on-dark sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60] focus:rounded-full focus:bg-spruce focus:px-4 focus:py-2 focus:font-bold focus:text-paper"
      >
        Skip to content
      </a>
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-3">
        <Link href="/" className="group flex min-h-11 min-w-0 items-center gap-2.5" onClick={closeMenu}>
          <LogoMark className="h-8 w-8 flex-none transition-transform duration-300 ease-[var(--ease-soft)] group-hover:-rotate-12 motion-reduce:transition-none motion-reduce:group-hover:rotate-0 sm:h-[2.375rem] sm:w-[2.375rem]" />
          <span className="font-display text-[1.1875rem] font-bold leading-none tracking-[-0.01em] sm:text-[1.375rem]">
            Mosswright<span className="sr-only"> Landscape Co., home</span>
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
                    className={`relative inline-flex min-h-11 items-center rounded-full px-3.5 text-[0.9375rem] font-bold transition-colors duration-150 hover:bg-paper-deep ${
                      current ? "bg-paper-deep" : ""
                    }`}
                  >
                    {item.label}
                    {current && <span aria-hidden="true" className="absolute inset-x-3.5 bottom-1.5 h-[3px] rounded-full bg-flag" />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex flex-none items-center gap-2">
          <Link href="/quote" className="btn btn-primary hidden min-h-[2.875rem]! px-[1.375rem]! text-[0.9375rem]! sm:inline-flex lg:ml-2" onClick={closeMenu}>
            Get a quote
          </Link>
          <button
            ref={buttonRef}
            type="button"
            className="on-dark inline-flex h-[2.875rem] w-[2.875rem] items-center justify-center rounded-full bg-spruce text-paper transition-colors hover:bg-spruce-soft lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
            <span className="sr-only">Menu</span>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        ref={panelRef}
        className={`fixed inset-x-0 bottom-0 top-[4.5rem] z-40 overflow-y-auto bg-paper transition-[opacity,transform,visibility] duration-200 ease-[var(--ease-soft)] motion-reduce:transition-none lg:hidden ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
        }`}
      >
        <div className="wrap flex min-h-full flex-col py-6">
          <nav aria-label="Main menu">
            <ul className="space-y-2">
              {[{ href: "/", label: "Home" }, ...nav].map((item) => {
                const current = item.href === "/" ? pathname === "/" : isCurrent(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={current ? "page" : undefined}
                      onClick={closeMenu}
                      className={`flex min-h-14 items-center justify-between rounded-[20px] px-5 py-3 font-display text-[1.75rem] leading-tight ${
                        current ? "bg-sheet ring-1 ring-rule" : "hover:bg-paper-deep"
                      }`}
                    >
                      {item.label}
                      {current && (
                        <span className="rounded-full bg-sun px-3 py-1 font-sans text-sm font-bold text-spruce">You are here</span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <Link href="/quote" onClick={closeMenu} className="btn btn-primary mt-8 min-h-[3.375rem] w-full">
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
