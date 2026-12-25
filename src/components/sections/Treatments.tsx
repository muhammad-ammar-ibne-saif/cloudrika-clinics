import { TOOTH_PATH } from "@/lib/logo";
import Live from "@/motion/Live";

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const treatments = [
  { name: "Implants", icon: <path d={TOOTH_PATH} transform="translate(1.5 -2) scale(.88)" fill="currentColor" /> },
  { name: "Aligners", icon: <path {...stroke} d="M3 8c0 12 18 12 18 0M7 9v5M12 10v7M17 9v5" /> },
  { name: "Veneers", icon: <path {...stroke} d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2zM19 17v4M17 19h4" /> },
  { name: "Skin laser", icon: <path {...stroke} d="M4 4l7 7M8 3l5 5-5 5-5-5zM14 14v7M14 14h7M15 15l5 5" /> },
  { name: "Injectables", icon: <path {...stroke} d="M3 21l5-5M7 12l5 5 7-7-5-5zM16 3l5 5M12 8l2 2" /> },
  { name: "Hair restoration", icon: <path {...stroke} d="M5 20c0-8 0-12 3-16M12 20c0-8 0-12 3-16M19 20c0-8 0-12 2-14" /> },
] as const;

export default function Treatments() {
  return (
    <Live className="overflow-hidden border-y border-sky-deep py-5">
      <p className="sr-only">For clinics offering {treatments.map((treatment) => treatment.name.toLowerCase()).join(", ")}.</p>
      <div aria-hidden="true" className="anim marquee flex w-max">
        {[0, 1, 2, 3].map((copy) => (
          <ul key={copy} className="flex shrink-0">
            {treatments.map((treatment) => (
              <li key={treatment.name} className="flex items-center gap-3 px-6 text-lg font-semibold sm:px-9">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky text-curing">
                  <svg viewBox="0 0 24 24" className="h-6 w-6">
                    {treatment.icon}
                  </svg>
                </span>
                <span className="whitespace-nowrap">{treatment.name}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </Live>
  );
}
