import { createFileRoute } from "@tanstack/react-router";
import type { Project } from "~/lib/site";
import { BUSINESS, INDUSTRIES, PROJECTS, SERVICES } from "~/lib/site";
import { iconMap, IconCheck, IconCheckCircle, IconClock, IconPhone, IconRocket, IconShield, IconSparkles, IconTarget } from "~/components/icons";
import { ProjectMockup } from "~/components/ProjectMockup";
import { Reveal } from "~/components/Reveal";
import { CtaBand, TestimonialsSection } from "~/components/sections";
import { Container, ButtonLink, SectionHeading } from "~/components/ui";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: `${BUSINESS.name} — Professional Websites That Help Your Business Stand Out`,
      },
    ],
  }),
  component: HomePage,
});

const heroProject: Project = {
  id: "hero",
  industry: "Your Business",
  name: "Your Business",
  description: "",
  features: [],
  mockBg: "from-navy-600 via-navy-800 to-navy-950",
  mockAccent: "bg-sky-400",
  mockDark: true,
};

function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-950">
      <div className="bg-grid-light absolute inset-0" aria-hidden="true" />
      <div
        className="glow-light absolute -top-40 right-[-10%] h-[34rem] w-[34rem] rounded-full"
        aria-hidden="true"
      />
      <div
        className="glow-light absolute -bottom-48 left-[-8%] h-[28rem] w-[28rem] rounded-full"
        aria-hidden="true"
      />

      <Container className="relative py-20 sm:py-28 lg:py-32">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-10">
          {/* Copy */}
          <div className="max-w-2xl">
            <span
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-navy-200 backdrop-blur animate-fade-up"
              style={{ animationDelay: "0ms" }}
            >
              <IconSparkles className="h-3.5 w-3.5 text-sky-300" />
              {BUSINESS.tagline}
            </span>
            <h1
              className="mt-6 font-display text-4xl font-bold leading-[1.1] tracking-tight text-white text-balance sm:text-5xl lg:text-6xl animate-fade-up"
              style={{ animationDelay: "100ms" }}
            >
              Professional Websites That Help Your Business{" "}
              <span className="bg-gradient-to-r from-sky-300 to-navy-300 bg-clip-text text-transparent">
                Stand Out
              </span>
            </h1>
            <p
              className="mt-6 text-lg leading-relaxed text-navy-100/85 sm:text-xl animate-fade-up"
              style={{ animationDelay: "200ms" }}
            >
              {BUSINESS.heroSub}
            </p>
            <div
              className="mt-9 flex flex-col gap-3 sm:flex-row animate-fade-up"
              style={{ animationDelay: "300ms" }}
            >
              <ButtonLink to="/contact" variant="light" size="lg" withArrow>
                Request a Free Website Audit
              </ButtonLink>
              <ButtonLink to="/contact" variant="outlineLight" size="lg">
                Book a Free Consultation
              </ButtonLink>
            </div>
            <ul
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-navy-200/80 animate-fade-up"
              style={{ animationDelay: "400ms" }}
            >
              <li className="flex items-center gap-1.5">
                <IconCheckCircle className="h-4 w-4 text-sky-300" />
                Free consultation
              </li>
              <li className="flex items-center gap-1.5">
                <IconCheckCircle className="h-4 w-4 text-sky-300" />
                No hidden fees
              </li>
              <li className="flex items-center gap-1.5">
                <IconCheckCircle className="h-4 w-4 text-sky-300" />
                Most sites launch in ~2 weeks
              </li>
            </ul>
          </div>

          {/* Visual */}
          <div className="relative mx-auto w-full max-w-lg animate-fade-up" style={{ animationDelay: "250ms" }}>
            <div
              className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-sky-400/20 via-transparent to-navy-400/20 blur-2xl"
              aria-hidden="true"
            />
            <ProjectMockup project={heroProject} className="relative" />

            {/* Floating badges */}
            <div className="absolute -left-4 top-10 hidden animate-float rounded-xl border border-white/10 bg-navy-900/90 px-4 py-3 shadow-xl backdrop-blur sm:block">
              <p className="flex items-center gap-2 text-sm font-semibold text-white">
                <IconCheck className="h-4 w-4 text-emerald-400" /> Mobile-first design
              </p>
            </div>
            <div
              className="absolute -right-4 bottom-14 hidden animate-float rounded-xl border border-white/10 bg-navy-900/90 px-4 py-3 shadow-xl backdrop-blur sm:block"
              style={{ animationDelay: "1.2s" }}
            >
              <p className="flex items-center gap-2 text-sm font-semibold text-white">
                <IconRocket className="h-4 w-4 text-sky-300" /> Fast, SEO-ready & secure
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function IndustryStrip() {
  return (
    <section className="border-b border-slate-100 bg-white py-10">
      <Container>
        <Reveal>
          <p className="text-center text-xs font-semibold uppercase tracking-widest text-slate-400">
            Sample concepts built for businesses like yours
          </p>
          <ul className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            {INDUSTRIES.map((ind) => (
              <li
                key={ind}
                className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700"
              >
                {ind}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}

function ServicesPreview() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="What we do"
            title="Everything your business needs to win online"
            lede="From design to launch to ongoing support — one team handles it all, so you can focus on running your business."
          />
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => {
            const Icon = iconMap[s.icon];
            return (
              <Reveal key={s.title} delay={(i % 3) * 90}>
                <article className="group h-full rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-navy-200 hover:shadow-lg hover:shadow-navy-950/5">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-navy-700 transition-colors group-hover:bg-navy-800 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-navy-950">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {s.blurb}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
        <Reveal className="mt-10 text-center">
          <ButtonLink to="/services" variant="outline" withArrow>
            Explore all services
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}

const WHY = [
  {
    icon: IconTarget,
    title: "Built around your customers",
    text: "Every layout is designed to guide visitors toward one goal: contacting you. No clutter, no confusion.",
  },
  {
    icon: IconClock,
    title: "Fast turnaround",
    text: "We respect your time. Most projects launch within two to three weeks of design approval.",
  },
  {
    icon: IconShield,
    title: "Transparent & honest",
    text: "Clear fixed quotes, no hidden fees, and honest advice — even when it means recommending less work.",
  },
  {
    icon: IconSparkles,
    title: "Polished & premium",
    text: "Your website is your digital storefront. We make sure it looks as professional as your business.",
  },
];

function WhyUs() {
  return (
    <section className="bg-slate-50 py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Why DM Web Solutions"
            title="Web design that treats your business like our own"
            lede="We're a small team that understands small business — budgets, timelines, and the need for a partner who just gets it done."
          />
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map((w, i) => (
            <Reveal key={w.title} delay={i * 90}>
              <div className="h-full rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                <w.icon className="h-7 w-7 text-navy-700" />
                <h3 className="mt-4 font-display text-base font-bold text-navy-950">
                  {w.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {w.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function FeaturedWork() {
  const featured = [PROJECTS[0], PROJECTS[1], PROJECTS[5]];
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              align="left"
              eyebrow="Sample work"
              title="A look at what we can build for you"
              lede="Explore a few sample concepts created by our team — each one tailored to a different industry."
            />
            <ButtonLink to="/portfolio" variant="outline" withArrow className="shrink-0">
              View all sample work
            </ButtonLink>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {featured.map((p, i) => (
            <Reveal key={p.id} delay={i * 100}>
              <article className="group">
                <ProjectMockup
                  project={p}
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:shadow-xl"
                />
                <div className="mt-5">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-navy-50 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-navy-700">
                      Sample concept
                    </span>
                    <span className="text-xs font-medium text-slate-400">
                      {p.industry}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-navy-950">
                    {p.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 line-clamp-3">
                    {p.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

const STEPS = [
  {
    n: "01",
    title: "Free consultation",
    text: "We learn about your business, your customers, and your goals — then map out exactly what you need.",
  },
  {
    n: "02",
    title: "Design",
    text: "You get a custom design tailored to your brand. We refine it together until it feels right.",
  },
  {
    n: "03",
    title: "Build",
    text: "We develop a fast, mobile-first site with SEO and analytics baked in from day one.",
  },
  {
    n: "04",
    title: "Launch & grow",
    text: "We launch your site and stick around — support, updates, and improvements as your business grows.",
  },
];

function Process() {
  return (
    <section className="bg-navy-950 py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            dark
            eyebrow="How it works"
            title="From first call to launch — a simple, proven process"
            lede="No jargon, no surprises. Just a clear path from idea to a website that works for your business."
          />
        </Reveal>
        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 100} className="relative">
              <span className="font-display text-5xl font-bold text-white/10">
                {s.n}
              </span>
              <h3 className="mt-3 font-display text-lg font-bold text-white">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-100/75">
                {s.text}
              </p>
            </Reveal>
          ))}
        </ol>
        <Reveal className="mt-14 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <ButtonLink to="/contact" variant="light" size="lg" withArrow>
            Start with a free consultation
          </ButtonLink>
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-2 text-navy-100 transition-colors hover:text-white"
          >
            <IconPhone className="h-4 w-4" /> or call {BUSINESS.phone}
          </a>
        </Reveal>
      </Container>
    </section>
  );
}

function HomePage() {
  return (
    <>
      <Hero />
      <IndustryStrip />
      <ServicesPreview />
      <WhyUs />
      <FeaturedWork />
      <Process />
      <TestimonialsSection />
      <CtaBand />
    </>
  );
}
