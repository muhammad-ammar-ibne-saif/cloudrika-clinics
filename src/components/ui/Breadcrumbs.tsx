import Link from "next/link";
import { site } from "@/lib/site";
import JsonLd from "./JsonLd";

export default function Breadcrumbs({ name, path }: { name: string; path: string }) {
  const item = (position: number, label: string, url: string) => ({ "@type": "ListItem", position, name: label, item: url });

  return (
    <>
      <JsonLd
        graph={[
          {
            "@type": "BreadcrumbList",
            itemListElement: [item(1, "Home", site.url), item(2, name, `${site.url}${path}`)],
          },
        ]}
      />
      <nav aria-label="Breadcrumb" className="text-base text-mute">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="inline-flex min-h-11 items-center underline underline-offset-4 transition hover:text-ink">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page">{name}</li>
        </ol>
      </nav>
    </>
  );
}
