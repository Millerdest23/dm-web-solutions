import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { BUSINESS, SOCIALS } from "~/lib/site";
import {
  IconCheckCircle,
  IconClock,
  IconFacebook,
  IconInstagram,
  IconLinkedIn,
  IconMail,
  IconMapPin,
  IconPhone,
  IconSend,
  IconXSocial,
} from "~/components/icons";
import { Reveal } from "~/components/Reveal";
import { PageHero } from "~/components/sections";
import { Container } from "~/components/ui";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      {
        title: `Contact — ${BUSINESS.name}`,
      },
      {
        name: "description",
        content:
          "Request a free website audit or book a consultation with DM Web Solutions. We reply within one business day.",
      },
    ],
  }),
  component: ContactPage,
});

const socialIcons = {
  Facebook: IconFacebook,
  Instagram: IconInstagram,
  LinkedIn: IconLinkedIn,
  "X (Twitter)": IconXSocial,
} as const;

const inputCls =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-navy-500 focus:outline-none focus:ring-2 focus:ring-navy-500/25";

function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();

    if (!name || !email) {
      setError("Please fill in your name and email so we can reply to you.");
      return;
    }
    setError(null);
    setStatus("sending");
    // Simulate the request — wire this to a form backend/email service at launch.
    window.setTimeout(() => {
      setStatus("sent");
    }, 900);
  }

  if (status === "sent") {
    return (
      <div className="flex h-full min-h-[28rem] flex-col items-center justify-center rounded-3xl border border-emerald-200 bg-emerald-50/60 p-10 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white">
          <IconCheckCircle className="h-7 w-7" />
        </span>
        <h2 className="mt-5 font-display text-2xl font-bold text-navy-950">
          Thanks — your request is on its way!
        </h2>
        <p className="mt-3 max-w-md leading-relaxed text-slate-600">
          We've received your message and will get back to you within one
          business day. In the meantime, feel free to give us a call at{" "}
          <a href={BUSINESS.phoneHref} className="font-semibold text-navy-800 underline">
            {BUSINESS.phone}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-semibold text-navy-700 underline underline-offset-4 hover:text-navy-900"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
      <h2 className="font-display text-2xl font-bold text-navy-950">
        Request a free website audit
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        Tell us a little about your business and we'll reply with a free audit
        and a clear quote — no pressure, no obligation.
      </p>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-navy-950">
            Full name <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <input id="name" name="name" type="text" required autoComplete="name" placeholder="Jane Smith" className={inputCls} />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-navy-950">
            Email <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <input id="email" name="email" type="email" required autoComplete="email" placeholder="jane@yourbusiness.com" className={inputCls} />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold text-navy-950">
            Phone <span className="text-xs font-normal text-slate-400">(optional)</span>
          </label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="(555) 000-0000" className={inputCls} />
        </div>
        <div>
          <label htmlFor="business" className="mb-1.5 block text-sm font-semibold text-navy-950">
            Business type
          </label>
          <select id="business" name="business" className={inputCls} defaultValue="">
            <option value="" disabled>Select your industry</option>
            <option>Roofing Company</option>
            <option>Restaurant</option>
            <option>Cleaning Company</option>
            <option>Auto Detail Shop</option>
            <option>Barber Shop</option>
            <option>Real Estate</option>
            <option>Other / Not sure yet</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="budget" className="mb-1.5 block text-sm font-semibold text-navy-950">
            Approximate budget{" "}
            <span className="text-xs font-normal text-slate-400">(helps us tailor our quote)</span>
          </label>
          <select id="budget" name="budget" className={inputCls} defaultValue="">
            <option value="" disabled>Select a range</option>
            <option>Under $1,000</option>
            <option>$1,000 – $2,500</option>
            <option>$2,500 – $5,000</option>
            <option>$5,000+</option>
            <option>Not sure yet</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-navy-950">
            Tell us about your project
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            placeholder="What does your business do, and what do you need from your website?"
            className={`${inputCls} resize-y`}
          />
        </div>
      </div>

      {error ? (
        <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {error}
        </p>
      ) : null}

      <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy-800 px-7 py-3.5 text-base font-semibold text-white shadow-sm transition-all hover:bg-navy-700 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-600 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
        >
          {status === "sending" ? "Sending…" : "Send request"}
          <IconSend className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
        <p className="text-xs text-slate-400">
          We reply within one business day. Your details are never shared.
        </p>
      </div>
    </form>
  );
}

function InfoSidebar() {
  return (
    <aside className="space-y-6" aria-label="Contact information">
      <div className="rounded-3xl bg-navy-950 p-8 text-white">
        <h2 className="font-display text-xl font-bold">Prefer to talk?</h2>
        <p className="mt-2 text-sm leading-relaxed text-navy-100/80">
          Book a free consultation or just give us a call — we're happy to
          answer questions.
        </p>
        <ul className="mt-6 space-y-4 text-sm">
          <li>
            <a href={BUSINESS.phoneHref} className="flex items-center gap-3 font-semibold transition-colors hover:text-sky-300">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10">
                <IconPhone className="h-4 w-4" />
              </span>
              {BUSINESS.phone}
            </a>
          </li>
          <li>
            <a href={BUSINESS.emailHref} className="flex items-center gap-3 font-semibold transition-colors hover:text-sky-300">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10">
                <IconMail className="h-4 w-4" />
              </span>
              {BUSINESS.email}
            </a>
          </li>
          <li className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10">
              <IconMapPin className="h-4 w-4" />
            </span>
            <span className="pt-1.5 leading-relaxed text-navy-100/80">
              {BUSINESS.location}
            </span>
          </li>
        </ul>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <h3 className="flex items-center gap-2 font-display text-base font-bold text-navy-950">
          <IconClock className="h-5 w-5 text-navy-700" /> Business hours
        </h3>
        <ul className="mt-4 space-y-2.5 text-sm">
          {BUSINESS.hours.map((h) => (
            <li key={h.days} className="flex items-center justify-between gap-4">
              <span className="text-slate-500">{h.days}</span>
              <span className="font-semibold text-navy-950">{h.time}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <h3 className="font-display text-base font-bold text-navy-950">Follow us</h3>
        <p className="mt-1.5 text-sm text-slate-500">Social profiles coming soon.</p>
        <ul className="mt-4 flex items-center gap-2.5">
          {SOCIALS.map((s) => {
            const Icon = socialIcons[s.label as keyof typeof socialIcons];
            return (
              <li key={s.label}>
                <a
                  href={s.href}
                  aria-label={`${s.label} (placeholder link)`}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-navy-800 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}

function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk about your website"
        lede="Request a free website audit, book a consultation, or just ask a question. We'll get back to you within one business day."
      />
      <section className="py-20 sm:py-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-5">
            <Reveal className="lg:col-span-3">
              <ContactForm />
            </Reveal>
            <Reveal delay={120} className="lg:col-span-2">
              <InfoSidebar />
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
