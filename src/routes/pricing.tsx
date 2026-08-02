import { createFileRoute } from "@tanstack/react-router";
import { BUSINESS, FAQS, PRICING_TIERS } from "~/lib/site";
import { IconCheck, IconCheckCircle } from "~/components/icons";
import { Reveal } from "~/components/Reveal";
import { CtaBand, PageHero } from "~/components/sections";
import { Container, ButtonLink, SectionHeading } from "~/components/ui";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      {
        title: `Pricing — ${BUSINESS.name}`,
      },
      {
        name: "description",
        content:
          "Simple, transparent pricing from DM Web Solutions. Every project is quoted individually — request a free quote and get a clear, fixed price.",
      },
    ],
  }),
  component: PricingPage,
});

const EVERY_PROJECT = [
  "Custom, mobile-first design",
  "Fast, secure, reliable hosting setup",
  "On-page SEO fundamentals",
  "Contact forms & Google Maps",
  "Analytics installation",
  "30 days of post-launch support",
];

function Tiers() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Pricing"
            title="Simple tiers, honest quotes"
            lede="Every business is different, so we quote each project individually after a free consultation. Pick a tier that fits — then request a quote for a clear, fixed price."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3 lg:items-stretch">
          {PRICING_TIERS.map((tier, i) => (
            <Reveal key={tier.name} delay={i * 100} className="h-full">
              <article
                className={`relative flex h-full flex-col rounded-3xl p-8 ${
                  tier.featured
                    ? "bg-navy-900 text-white shadow-xl shadow-navy-950/20 ring-1 ring-navy-700"
                    : "border border-slate-200 bg-white text-slate-900 shadow-sm"
                }`}
              >
                {tier.featured ? (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-sky-400 px-4 py-1 text-xs font-bold uppercase tracking-wide text-navy-950">
                    Most popular
                  </span>
                ) : null}
                <h2 className="font-display text-2xl font-bold">{tier.name}</h2>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    tier.featured ? "text-navy-100/80" : "text-slate-600"
                  }`}
                >
                  {tier.tagline}
                </p>

                <div
                  className={`mt-6 rounded-xl px-4 py-3 text-center ${
                    tier.featured ? "bg-white/10" : "bg-slate-50 ring-1 ring-slate-100"
                  }`}
                >
                  <p className="font-display text-sm font-semibold uppercase tracking-widest text-sky-400">
                    {tier.note}
                  </p>
                  <p className="mt-1 font-display text-lg font-bold">
                    Request a Quote
                  </p>
                  <p
                    className={`text-xs ${
                      tier.featured ? "text-navy-100/70" : "text-slate-500"
                    }`}
                  >
                    Fixed price, tailored to your scope
                  </p>
                </div>

                <ul className="mt-7 flex-1 space-y-3">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <IconCheck
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          tier.featured ? "text-sky-300" : "text-navy-600"
                        }`}
                      />
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <ButtonLink
                    to="/contact"
                    variant={tier.featured ? "light" : "primary"}
                    className="w-full"
                    withArrow
                  >
                    Request a Quote
                  </ButtonLink>
                  <p
                    className={`mt-3 text-center text-xs ${
                      tier.featured ? "text-navy-100/70" : "text-slate-400"
                    }`}
                  >
                    Free consultation · No obligation
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Every project includes */}
        <Reveal className="mt-16">
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 sm:p-10">
            <h3 className="font-display text-xl font-bold text-navy-950">
              Every project includes
            </h3>
            <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
              {EVERY_PROJECT.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <IconCheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-navy-600" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

function Faq() {
  return (
    <section className="bg-slate-50 py-20 sm:py-28">
      <Container className="max-w-4xl">
        <Reveal>
          <SectionHeading
            eyebrow="FAQ"
            title="Frequently asked questions"
            lede="Everything you might want to know about pricing, timelines, and how we work."
          />
        </Reveal>
        <div className="mt-12 space-y-3">
          {FAQS.map((f, i) => (
            <Reveal key={f.q} delay={i * 50}>
              <details
                className="group rounded-2xl border border-slate-200 bg-white shadow-sm open:shadow-md"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-semibold text-navy-950 [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy-50 text-navy-700 transition-transform duration-200 group-open:rotate-45">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-4 w-4" aria-hidden="true">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </summary>
                <p className="px-6 pb-6 leading-relaxed text-slate-600">
                  {f.a}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Fair, transparent pricing for small businesses"
        lede="No packages hidden behind sales calls. Pick the tier that fits your goals, request a quote, and get a clear fixed price — usually within one business day."
      />
      <Tiers />
      <Faq />
      <CtaBand
        title="Ready for a clear, fixed quote?"
        lede="Tell us about your project and we'll send a detailed quote — plus a free website audit — with zero obligation."
      />
    </>
  );
}
