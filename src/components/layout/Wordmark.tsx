import Link from "next/link";

export default function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" aria-label="Cloudrika home" className="flex items-center gap-2.5">
      <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
        <circle cx="13" cy="17" r="9" fill="#3358FF" />
        <circle cx="20" cy="14" r="8" fill="#F4A99A" />
      </svg>
      <span className={`text-xl font-bold tracking-tight ${light ? "text-white" : "text-ink"}`}>Cloudrika</span>
    </Link>
  );
}
