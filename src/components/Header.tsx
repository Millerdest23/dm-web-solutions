import { Link, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { BUSINESS, NAV_LINKS } from "~/lib/site";
import { IconMenu, IconX } from "./icons";
import { Container } from "./ui";

function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <Link
      to="/"
      className="flex items-center gap-2.5"
      aria-label={`${BUSINESS.name} — home`}
    >
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-lg font-display text-sm font-bold ${
          onDark
            ? "bg-white text-navy-950"
            : "bg-navy-900 text-white"
        }`}
      >
        DM
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-base font-bold tracking-tight ${
            onDark ? "text-white" : "text-navy-950"
          }`}
        >
          DM Web Solutions
        </span>
        <span
          className={`mt-0.5 text-[10px] font-medium uppercase tracking-[0.14em] ${
            onDark ? "text-navy-200" : "text-slate-500"
          }`}
        >
          Small Business Web Design
        </span>
      </span>
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/75">
      <Container className="flex h-16 items-center justify-between gap-4 sm:h-[4.5rem]">
        <Logo />

        {/* Desktop nav */}
        <nav aria-label="Main navigation" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const active =
                link.to === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.to);
              return (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      active
                        ? "bg-navy-50 text-navy-800"
                        : "text-slate-600 hover:bg-slate-100 hover:text-navy-900"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden lg:block">
          <Link
            to="/contact"
            className="inline-flex items-center rounded-full bg-navy-800 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-navy-700 hover:shadow-md active:scale-[0.98]"
          >
            Request a Free Audit
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-navy-900 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-600 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <IconX className="h-6 w-6" /> : <IconMenu className="h-6 w-6" />}
        </button>
      </Container>

      {/* Mobile menu */}
      {open ? (
        <div
          id="mobile-menu"
          className="border-t border-slate-200 bg-white lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="px-4 py-4">
            <ul className="space-y-1">
              {NAV_LINKS.map((link) => {
                const active =
                  link.to === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.to);
                return (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      aria-current={active ? "page" : undefined}
                      className={`block rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                        active
                          ? "bg-navy-50 text-navy-800"
                          : "text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <Link
              to="/contact"
              className="mt-4 flex items-center justify-center rounded-full bg-navy-800 px-5 py-3.5 text-base font-semibold text-white shadow-sm transition-colors hover:bg-navy-700"
            >
              Request a Free Audit
            </Link>
            <a
              href={BUSINESS.phoneHref}
              className="mt-3 block text-center text-sm font-medium text-slate-500"
            >
              {BUSINESS.phone}
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
