import Link from "next/link";
import LogoMark from "@/components/ui/LogoMark";

export default function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" aria-label="Cloudrika home" className="group/logo flex min-h-11 items-center gap-2 sm:gap-2.5">
      <LogoMark size={34} tone={light ? "onDark" : "onLight"} className="h-[1.875rem] w-[1.875rem] sm:h-[2.125rem] sm:w-[2.125rem]" />
      <span className={`font-logo text-[0.9375rem] font-semibold tracking-[-0.02em] sm:text-lg ${light ? "text-white" : "text-ink"}`}>
        cloudrika
      </span>
    </Link>
  );
}
