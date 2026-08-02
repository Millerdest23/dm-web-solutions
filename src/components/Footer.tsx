import { Link } from "@tanstack/react-router";
import { BUSINESS, NAV_LINKS, SERVICES, SOCIALS } from "~/lib/site";
import {
  IconClock,
  IconFacebook,
  IconInstagram,
  IconLinkedIn,
  IconMail,
  IconPhone,
  IconXSocial,
} from "./icons";
import { Container } from "./ui";

const socialIcons = {
  Facebook: IconFacebook,
  Instagram: IconInstagram,
  LinkedIn: IconLinkedIn,
  "X (Twitter)": IconXSocial,
} as const;

export function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link to="/" className="flex items-center gap-2.5" aria-label={`${BUSINESS.name} — home`}>
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white font-display text-sm font-bold text-navy-950">
                DM
              </span>
              <span className="font-display text-base font-bold tracking-tight text-white">
                DM Web Solutions
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {BUSINESS.tagline}. We design and build modern, affordable
              websites that help small businesses attract customers and grow.
            </p>
            <ul className="mt-5 flex items-center gap-2" aria-label="Social media">
              {SOCIALS.map((s) => {
                const Icon = socialIcons[s.label as keyof typeof socialIcons];
                return (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      aria-label={`${s.label} (placeholder link)`}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Pages */}
          <nav aria-label="Footer — pages" className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white">
              Pages
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label="Footer — services" className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((s) => (
                <li key={s.title}>
                  <Link
                    to="/services"
                    className="transition-colors hover:text-white"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-white">
              Get in Touch
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={BUSINESS.phoneHref}
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <IconPhone className="h-4 w-4 shrink-0 text-navy-300" />
                  {BUSINESS.phone}
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.emailHref}
                  className="flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <IconMail className="h-4 w-4 shrink-0 text-navy-300" />
                  {BUSINESS.email}
                </a>
              </li>
              <li>
                <span className="flex items-start gap-2.5">
                  <IconClock className="mt-0.5 h-4 w-4 shrink-0 text-navy-300" />
                  <span>
                    {BUSINESS.hours.map((h) => (
                      <span key={h.days} className="block">
                        <span className="text-slate-400">{h.days}:</span>{" "}
                        {h.time}
                      </span>
                    ))}
                  </span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
          </p>
          <p>{BUSINESS.location} · Portfolio pieces are sample concepts, not client work.</p>
        </div>
      </Container>
    </footer>
  );
}
