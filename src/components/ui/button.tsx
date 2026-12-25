import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition duration-150 active:translate-y-[3px] active:shadow-none",
  {
    variants: {
      variant: {
        primary: "bg-curing text-white shadow-[0_4px_0_#1B37B8] hover:bg-[#4468FF]",
        outline: "border-2 border-sky-deep bg-white text-curing-deep shadow-[0_4px_0_#D3DFFF] hover:border-curing-light hover:bg-sky",
        light: "bg-white text-curing-deep hover:bg-sky",
      },
      size: { md: "h-12 px-6 text-base", sm: "h-11 px-4 text-sm" },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export type ButtonStyle = VariantProps<typeof buttonVariants>;

export function Button({ className, variant, size, type = "button", ...props }: ComponentProps<"button"> & ButtonStyle) {
  return <button type={type} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
