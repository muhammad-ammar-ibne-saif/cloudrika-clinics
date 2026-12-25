import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "ink" | "light" | "outline";
type Size = "md" | "sm";

const variants: Record<Variant, string> = {
  primary: "bg-curing text-white hover:bg-curing-deep",
  ink: "bg-ink text-white hover:bg-curing",
  light: "bg-white text-ink hover:bg-curing-light",
  outline: "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-white",
};

const sizes: Record<Size, string> = {
  md: "h-12 px-6 text-base",
  sm: "h-10 px-4 text-sm",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
};

const external = /^(https?:|mailto:|tel:)/;

export default function ButtonLink({ href, children, variant = "primary", size = "md", className = "" }: Props) {
  const classes = `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition duration-200 active:scale-[0.98] ${sizes[size]} ${variants[variant]} ${className}`;

  if (external.test(href)) {
    const opensTab = href.startsWith("http");
    return (
      <a
        href={href}
        className={classes}
        target={opensTab ? "_blank" : undefined}
        rel={opensTab ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
