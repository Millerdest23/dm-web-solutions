import { TESTIMONIALS } from "~/lib/site";
import { IconQuote, IconStar } from "./icons";
import { Container, ButtonLink } from "./ui";
import { Reveal } from "./Reveal";

export function PageHero({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede: string;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-20 sm:py-24">
      <div className="bg-grid-light absolute inset-0" aria-hidden="true" />
      <div
        className="glow-light absolute -top-32 right-[-10%] h-96 w-[36rem] rounded-full"
        aria-hidden="true"
      />
      <Container className="relative">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-navy-200 backdrop-blur animate-fade-up">
            {eyebrow}
          </span>
          <h1
            className="mt-6 font-display text-4xl font-bold leading-[1.12] tracking-tight text-white text-balance sm:text-5xl animate-fade-up"
            style={{ animationDelay: "100ms" }}
          >
            {title}
          </h1>
          <p
            className="mt-5 max-w-2xl text-lg leading-relaxed text-navy-100/85 animate-fade-up"
            style={{ animationDelay: "200ms" }}
          >
            {lede}
          </p>
        </div>
      </Container>
    </section>
  );
}

export function CtaBand({
  title = "Ready to grow your business online?",
  lede = "Get a free website audit and a clear, no-pressure quote. We'll show you exactly what your business needs to stand out online.",
}: {
  title?: string;
  lede?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-20 sm:py-24">
      <div className="bg-grid-light absolute inset-0" aria-hidden="true" />
      <div
        className="glow-light absolute -top-32 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full"
        aria-hidden="true"
      />
      <Container className="relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-navy-100/80">{lede}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink to="/contact" variant="light" size="lg" withArrow>
              Request a Free Website Audit
            </ButtonLink>
            <ButtonLink to="/contact" variant="outlineLight" size="lg">
              Book a Free Consultation
            </ButtonLink>
          </div>
          <p className="mt-5 text-sm text-navy-200/70">
            No pressure, no obligation — just a clear plan for your website.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}

export function TestimonialsSection() {
  return (
    <section className="bg-navy-50/50 py-20 sm:py-24">
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-navy-50 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-navy-700 ring-1 ring-navy-100">
            Testimonials
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-navy-950 text-balance sm:text-4xl">
            Small businesses, real results
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Don't just take our word for it — here's what business owners say
            about working with us.
          </p>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 100}>
              <figure className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-shadow hover:shadow-md">
                <IconQuote className="h-8 w-8 text-navy-200" />
                <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-slate-700">
                  “{t.quote}”
                </blockquote>
                <div className="mt-5 flex items-center gap-1 text-amber-400" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <IconStar key={s} className="h-4 w-4" />
                  ))}
                </div>
                <figcaption className="mt-3 border-t border-slate-100 pt-4">
                  <p className="font-semibold text-navy-950">{t.name}</p>
                  <p className="text-sm text-slate-500">{t.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
