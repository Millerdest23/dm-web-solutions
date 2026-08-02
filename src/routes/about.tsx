import { createFileRoute } from "@tanstack/react-router";
import { BUSINESS } from "~/lib/site";
import {
  IconChart,
  IconCode,
  IconHeart,
  IconPalette,
  IconTarget,
} from "~/components/icons";
import { Reveal } from "~/components/Reveal";
import { CtaBand, PageHero, TestimonialsSection } from "~/components/sections";
import { Container, SectionHeading } from "~/components/ui";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      {
        title: `About Us — ${BUSINESS.name}`,
      },
      {
        name: "description",
        content:
          "Meet DM Web Solutions — a small web design team on a mission to give small businesses the modern, professional websites they deserve.",
      },
    ],
  }),
  component: AboutPage,
});

const VALUES = [
  {
    icon: IconTarget,
    title: "Small business first",
    text: "We know what it's like to watch every dollar. Every recommendation we make is aimed at getting you customers — not padding a bill.",
  },
  {
    icon: IconChart,
    title: "Clarity over jargon",
    text: "We explain everything in plain English. You'll always know what we're doing, why, and what it costs.",
  },
  {
    icon: IconHeart,
    title: "Craft in everything",
    text: "From the first sketch to the last line of code, we sweat the details so your website looks and works the way it should.",
  },
  {
    icon: IconCode,
    title: "Built to last",
    text: "Clean code, solid foundations, and ongoing support mean your site stays fast and secure for years — not months.",
  },
];

const TEAM = [
  {
    icon: IconPalette,
    role: "Design",
    text: "Custom layouts, branding, and visuals that make your business look established and trustworthy.",
  },
  {
    icon: IconCode,
    role: "Development",
    text: "Fast, responsive, accessible websites built on modern technology and tested on every device.",
  },
  {
    icon: IconChart,
    role: "Strategy & Support",
    text: "Local SEO, analytics, and ongoing care so your website keeps working hard after launch.",
  },
];

const STATS = [
  { value: "100%", label: "Custom-designed websites" },
  { value: "~2 wks", label: "Typical time to launch" },
  { value: "6", label: "Industries in our sample work" },
  { value: "24/7", label: "Monitored hosting & security" },
];

function Story() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="Our story"
              title="Big-agency quality, small-business prices"
            />
          </Reveal>
          <Reveal delay={100} className="space-y-5 text-lg leading-relaxed text-slate-600">
            <p>
              {BUSINESS.name} started with a simple observation: too many small
              businesses are stuck with outdated, clunky websites — or no
              website at all — while big companies get polished online
              experiences that win customers.
            </p>
            <p>
              We built {BUSINESS.name} to close that gap. We're a focused team
              of designers, developers, and strategists who believe every
              business — from a roofing company to a corner barbershop —
              deserves a website that looks great, loads fast, and turns
              visitors into customers.
            </p>
            <p>
              We keep our process lean and our communication clear. You work
              with a small team that knows your project inside out, from the
              first call to launch day and beyond.
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function Values() {
  return (
    <section className="bg-slate-50 py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="What we stand for"
            title="The values behind every project"
          />
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v, i) => (
            <Reveal key={v.title} delay={i * 90}>
              <div className="h-full rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                <v.icon className="h-7 w-7 text-navy-700" />
                <h3 className="mt-4 font-display text-base font-bold text-navy-950">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {v.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Stats() {
  return (
    <section className="border-y border-navy-100/40 bg-navy-900 py-14">
      <Container>
        <dl className="grid grid-cols-2 gap-10 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 80} className="text-center">
              <dt className="order-2 mt-2 block text-sm text-navy-200/80">
                {s.label}
              </dt>
              <dd className="order-1 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
                {s.value}
              </dd>
            </Reveal>
          ))}
        </dl>
      </Container>
    </section>
  );
}

function Team() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="The team"
            title="One small team, start to finish"
            lede="No hand-offs to strangers, no endless meetings. The people who design your site are the people who build it — and support it."
          />
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TEAM.map((t, i) => (
            <Reveal key={t.role} delay={i * 100}>
              <article className="h-full rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-800 text-white">
                  <t.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-navy-950">
                  {t.role}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {t.text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="A web design team built to help small businesses grow"
        lede={`${BUSINESS.name} designs and builds modern, affordable websites for businesses that want to look their best online — without the big-agency price tag.`}
      />
      <Story />
      <Stats />
      <Values />
      <Team />
      <TestimonialsSection />
      <CtaBand
        title="Let's build a website your business can be proud of"
        lede="Tell us about your business and we'll show you what's possible — with a free consultation and no obligation."
      />
    </>
  );
}
