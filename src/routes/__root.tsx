import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRoute,
} from "@tanstack/react-router";
import { useLocation } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "~/styles/app.css?url";
import { Footer } from "~/components/Footer";
import { Header } from "~/components/Header";
import { BUSINESS } from "~/lib/site";

const favicon =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#0f2149"/><text x="32" y="43" font-family="Arial, sans-serif" font-size="26" font-weight="700" fill="#ffffff" text-anchor="middle">DM</text></svg>`,
  );

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        title: `${BUSINESS.name} — ${BUSINESS.tagline}`,
      },
      {
        name: "description",
        content:
          "DM Web Solutions designs affordable, modern websites that help small businesses attract customers and grow. Custom design, local SEO, and ongoing support.",
      },
      { property: "og:title", content: `${BUSINESS.name} — ${BUSINESS.tagline}` },
      {
        property: "og:description",
        content: BUSINESS.heroSub,
      },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "icon", href: favicon },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Sora:wght@600;700;800&display=swap",
      },
      { rel: "stylesheet", href: appCss },
    ],
  }),
  notFoundComponent: () => (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 py-24 text-center">
      <p className="font-display text-6xl font-bold text-navy-200">404</p>
      <h1 className="font-display text-2xl font-bold text-navy-950">
        Page not found
      </h1>
      <p className="max-w-md text-slate-600">
        The page you're looking for doesn't exist or has moved. Let's get you
        back on track.
      </p>
      <a
        href="/"
        className="mt-2 inline-flex items-center rounded-full bg-navy-800 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-700"
      >
        Back to Home
      </a>
    </div>
  ),
  component: RootComponent,
});

function RootComponent() {
  return (
    <RootDocument>
      <ScrollToTop />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </RootDocument>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
}

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js');",
          }}
        />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}
