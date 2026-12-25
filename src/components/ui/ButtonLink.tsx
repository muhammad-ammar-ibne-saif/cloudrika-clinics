import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { buttonVariants, type ButtonStyle } from "./button";

type Props = ButtonStyle & { href: string; children: ReactNode; className?: string };

const external = /^(https?:|mailto:|tel:)/;

export default function ButtonLink({ href, children, variant, size, className }: Props) {
  const classes = cn(buttonVariants({ variant, size }), className);

  if (external.test(href)) {
    const opensTab = href.startsWith("http");
    return (
      <a href={href} className={classes} target={opensTab ? "_blank" : undefined} rel={opensTab ? "noopener noreferrer" : undefined}>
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
