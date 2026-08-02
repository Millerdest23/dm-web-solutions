import { Link } from "@tanstack/react-router";
import type { ComponentProps, ReactNode } from "react";
import { IconArrowRight } from "./icons";

/** Centered page-width wrapper */
export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
}

/** Eyebrow label + heading + lede, used at the top of most sections */
export function SectionHeading({
  eyebrow,
  title,
  lede,
  align = "center",
  dark = false,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  align?: "center" | "left";
  dark?: boolean;
}) {
  const alignCls = align === "center" ? "mx-auto text-center" : "text-left";
  return (
    <div className={`max-w-3xl ${alignCls}`}>
      <span
        className={`inline-block rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-widest ${
          dark
            ? "bg-white/10 text-navy-200"
            : "bg-navy-50 text-navy-700 ring-1 ring-navy-100"
        }`}
      >
        {eyebrow}
      </span>
      <h2
        className={`mt-4 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl ${
          dark ? "text-white" : "text-navy-950"
        }`}
      >
        {title}
      </h2>
      {lede ? (
        <p
          className={`mt-4 text-lg leading-relaxed ${
            dark ? "text-navy-100/80" : "text-slate-600"
          }`}
        >
          {lede}
        </p>
      ) : null}
    </div>
  );
}

type ButtonVariant = "primary" | "outline" | "light" | "outlineLight" | "ghost";

const btnBase =
  "group inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-600";

const btnVariants: Record<ButtonVariant, string> = {
  primary:
    "bg-navy-800 text-white shadow-sm hover:bg-navy-700 hover:shadow-md active:scale-[0.98]",
  outline:
    "border border-navy-200 bg-white text-navy-900 hover:border-navy-300 hover:bg-navy-50 active:scale-[0.98]",
  light:
    "bg-white text-navy-950 shadow-sm hover:bg-navy-50 hover:shadow-md active:scale-[0.98]",
  outlineLight:
    "border border-white/30 bg-white/5 text-white backdrop-blur hover:bg-white/15 active:scale-[0.98]",
  ghost: "text-navy-800 hover:bg-navy-50",
};

const btnSizes = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

export function ButtonLink({
  to,
  variant = "primary",
  size = "md",
  withArrow = false,
  className = "",
  children,
  ...rest
}: {
  to: string;
  variant?: ButtonVariant;
  size?: "md" | "lg";
  withArrow?: boolean;
  className?: string;
  children: ReactNode;
} & Omit<ComponentProps<typeof Link>, "to" | "className">) {
  return (
    <Link
      to={to}
      className={`${btnBase} ${btnVariants[variant]} ${btnSizes[size]} ${className}`}
      {...rest}
    >
      {children}
      {withArrow ? (
        <IconArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
      ) : null}
    </Link>
  );
}

export function ButtonAnchor({
  href,
  variant = "primary",
  size = "md",
  withArrow = false,
  className = "",
  children,
  ...rest
}: {
  href: string;
  variant?: ButtonVariant;
  size?: "md" | "lg";
  withArrow?: boolean;
  className?: string;
  children: ReactNode;
} & Omit<ComponentProps<"a">, "href" | "className">) {
  return (
    <a
      href={href}
      className={`${btnBase} ${btnVariants[variant]} ${btnSizes[size]} ${className}`}
      {...rest}
    >
      {children}
      {withArrow ? (
        <IconArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
      ) : null}
    </a>
  );
}
