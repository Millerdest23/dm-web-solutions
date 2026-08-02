import { createFileRoute } from "@tanstack/react-router";
import { BUSINESS, SERVICES } from "~/lib/site";
import { iconMap, IconCheck } from "~/components/icons";
import { Reveal } from "~/components/Reveal";
import { CtaBand, PageHero } from "~/components/sections";
import { Container, ButtonLink, SectionHeading } from "~/components/ui";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      {
        title: `Services — ${BUSINESS.name}`,
      },
      {
        name: "description",
        content:
          "Web design, development, local SEO, branding, content, and ongoing support — everything a small business needs to win online, from one team.",
      },
    ],
  }),
  component: ServicesPage,
});

const EXTRA = [
  {
    title: "Free website audit",
    text: "A no-obligation review of your current website (or lack of one) with clear, prioritized recommendations.",
  },
  {
    title: "E-commerce & booking",
    text: "Online stores, appointment scheduling, and other custom features, scoped and quoted for your business.",
  },
  {
    title: "Hosting & domains",
    text: "We'll handle the technical setup so your site is fast, secure, and always available.",
  },
  {
    title: "Training & handover",
    text: "We show you how to update your own content — and we're always a message away when you need a hand.",
  },
];

function ServiceList() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="space-y-6">
          {SERVICES.map((s, i) => {
            const Icon = iconMap[s.icon];
            const flip = i % 2 === 1;
            return (
              <Reveal key={s.title}>
                <article
                  className={`grid items-center gap-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10 lg:grid-cols-2 ${
                    flip ? "lg:[direction:rtl]" : ""
                  }`}
                >
                  <div className="lg:[direction:ltr]">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy-800 text-white">
                      <Icon className="h-6 w-6" />
                    </span>
                    <h2 className="mt-5 font-display text-2xl font-bold tracking-tight text-navy-950">
                      {s.title}
                    </h2>
                    <p className="mt-3 text-lg leading-relaxed text-slate-600">
                      {s.blurb}
                    </p>
                    <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                      {s.includes.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                          <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-navy-600" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="lg:[direction:ltr]">
                    <div className="rounded-2xl bg-slate-50 p-6 ring-1 ring-slate-100">
                      <p className="text-sm font-semibold uppercase tracking-widest text-navy-700">
                        Why it matters
                      </p>
                      <p className="mt-3 leading-relaxed text-slate-600">
                        {whyItMatters[s.title]}
                      </p>
                      <ButtonLink
                        to="/contact"
                        variant="ghost"
                        withArrow
                        className="mt-5 px-0"
                      >
                        Ask about {s.title.toLowerCase()}
                      </ButtonLink>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

const whyItMatters: Record<string, string> = {
  "Custom Website Design":
    "Your website is your hardest-working employee. A design built around your business turns first-time visitors into paying customers.",
  "Responsive Development":
    "Over half of your customers will visit from a phone. If your site isn't fast and flawless on mobile, they'll leave — often for good.",
  "Local SEO Setup":
    "When someone nearby searches for what you offer, you want to be the first business they see. Local SEO puts you in that conversation.",
  "Branding & Logo Design":
    "Consistent, professional branding builds trust before you've said a word. It's what makes your business look established.",
  "Content & Copywriting":
    "Clear, persuasive copy answers the questions customers have and guides them to act — whether that's calling, booking, or buying.",
  "Maintenance & Support":
    "A website is never 'done.' Regular updates, backups, and quick fixes keep it secure, fast, and working for you year after year.",
};

function Extras() {
  return (
    <section className="bg-slate-50 py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="More ways we help"
            title="Whatever your website needs, we've got it covered"
          />
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {EXTRA.map((e, i) => (
            <Reveal key={e.title} delay={i * 90}>
              <div className="h-full rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <h3 className="font-display text-base font-bold text-navy-950">
                  {e.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {e.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Web design services built for small businesses"
        lede="Pick a single service or bundle them into a complete package — either way, you get one team, one point of contact, and a website that works."
      />
      <ServiceList />
      <Extras />
      <CtaBand
        title="Not sure what your business needs?"
        lede="Start with a free website audit. We'll review where you are, where you should be, and exactly how to get there — no jargon, no pressure."
      />
    </>
  );
}
