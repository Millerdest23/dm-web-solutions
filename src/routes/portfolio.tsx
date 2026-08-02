import { createFileRoute } from "@tanstack/react-router";
import { BUSINESS, PROJECTS } from "~/lib/site";
import { IconCheck, IconInfo } from "~/components/icons";
import { ProjectMockup } from "~/components/ProjectMockup";
import { Reveal } from "~/components/Reveal";
import { CtaBand, PageHero } from "~/components/sections";
import { Container } from "~/components/ui";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      {
        title: `Portfolio — ${BUSINESS.name}`,
      },
      {
        name: "description",
        content:
          "Sample website concepts from DM Web Solutions across roofing, restaurants, cleaning, auto detail, barber shops, and real estate.",
      },
    ],
  }),
  component: PortfolioPage,
});

function ProjectsGrid() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 90}>
              <article className="group flex h-full flex-col">
                <ProjectMockup
                  project={p}
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:shadow-xl"
                />
                <div className="mt-5 flex flex-1 flex-col">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-navy-800 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white">
                      Sample concept
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      {p.industry}
                    </span>
                  </div>
                  <h2 className="mt-3 font-display text-xl font-bold text-navy-950">
                    {p.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {p.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {p.features.map((f) => (
                      <li
                        key={f}
                        className="inline-flex items-center gap-1.5 rounded-full bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600 ring-1 ring-slate-100"
                      >
                        <IconCheck className="h-3 w-3 text-navy-600" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Sample work — a preview of what we can build"
        lede="Every project below is a sample concept created by our team to demonstrate our design approach for your industry. Your website will be custom-designed from scratch around your business."
      />
      <section className="border-b border-slate-100 bg-white">
        <Container className="py-8">
          <div className="flex items-start gap-3 rounded-2xl border border-navy-100 bg-navy-50/60 p-5">
            <IconInfo className="mt-0.5 h-5 w-5 shrink-0 text-navy-700" />
            <p className="text-sm leading-relaxed text-navy-900">
              <span className="font-semibold">A note about these projects:</span>{" "}
              the designs shown here are sample concepts, not real client work.
              They exist to show the quality, style, and approach you can expect
              when you work with {BUSINESS.name}. Your website will be built
              custom, around your brand and your customers.
            </p>
          </div>
        </Container>
      </section>
      <ProjectsGrid />
      <CtaBand
        title="Want a concept like this for your business?"
        lede="Tell us about your business and we'll design something just for you — starting with a free consultation."
      />
    </>
  );
}
