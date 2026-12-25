"use client";

import { useRef } from "react";
import { SMILE_PATH, TOOTH_PATH } from "@/lib/logo";
import { useScene } from "@/motion/useScene";

const build: Parameters<typeof useScene>[1] = (gsap, root) => {
  const pop = { scale: 0.6, autoAlpha: 0, duration: 0.5, ease: "back.out(1.8)", transformOrigin: "50% 100%" };

  gsap
    .timeline({ repeat: -1, repeatDelay: 2.4, scrollTrigger: { trigger: root, toggleActions: "play pause resume pause" } })
    .from("[data-chat='1']", pop, 0.2)
    .from("[data-chat='2']", pop, 1.3)
    .from("[data-chat='3']", pop, 2.5)
    .fromTo("[data-token]", { autoAlpha: 0, x: 0, scale: 0.4, transformOrigin: "50% 50%" }, { autoAlpha: 1, scale: 1, duration: 0.3 }, 3.1)
    .to("[data-token]", { x: 178, duration: 0.9, ease: "power2.inOut" }, 3.4)
    .to("[data-token]", { y: -96, duration: 0.45, ease: "power2.out" }, 3.4)
    .to("[data-token]", { y: -58, duration: 0.45, ease: "power2.in" }, 3.85)
    .to("[data-token]", { autoAlpha: 0, scale: 0.4, duration: 0.2 }, 4.3)
    .from("[data-booked]", { scaleX: 0, transformOrigin: "0% 50%", duration: 0.5, ease: "power3.out" }, 4.3)
    .from("[data-booked-label]", { autoAlpha: 0, x: -10, duration: 0.3 }, 4.6)
    .from("[data-tick]", { strokeDashoffset: 1, duration: 0.35 }, 4.7)
    .fromTo("[data-calendar]", { y: 0 }, { y: -8, duration: 0.2, yoyo: true, repeat: 1, ease: "power1.out" }, 4.3);
};

const slots = [
  { y: 262, time: "9:00", width: 104 },
  { y: 314, time: "10:30", width: 0 },
  { y: 366, time: "2:00", width: 132 },
  { y: 418, time: "3:30", width: 82 },
] as const;

const follow: Parameters<typeof useScene>[1] = (gsap, root) => {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  const layers = gsap.utils.toArray<HTMLElement>("[data-depth]", root).map((layer) => ({
    depth: Number(layer.dataset.depth),
    x: gsap.quickTo(layer, "x", { duration: 0.9, ease: "power3.out" }),
    y: gsap.quickTo(layer, "y", { duration: 0.9, ease: "power3.out" }),
  }));

  const move = (event: PointerEvent) => {
    const dx = event.clientX / window.innerWidth - 0.5;
    const dy = event.clientY / window.innerHeight - 0.5;
    layers.forEach((layer) => {
      layer.x(dx * layer.depth);
      layer.y(dy * layer.depth);
    });
  };

  window.addEventListener("pointermove", move, { passive: true });
  return () => window.removeEventListener("pointermove", move);
};

export default function HeroScene() {
  const scene = useRef<HTMLDivElement>(null);
  useScene(scene, build);
  useScene(scene, follow);

  return (
    <div ref={scene} className="relative mx-auto aspect-[64/58] w-full max-w-[40rem]">
      <div aria-hidden="true" className="absolute inset-[3%_7%] animate-ring [animation-duration:26s]">
        <svg viewBox="0 2 60 60" className="h-full w-full">
          <path d={SMILE_PATH} fill="none" strokeWidth="12" strokeLinecap="round" className="stroke-sky-deep" />
        </svg>
      </div>
      <svg viewBox="0 0 640 580" role="img" aria-labelledby="hero-scene" className="relative h-full w-full font-sans text-[19px] font-medium">
        <title id="hero-scene">
          Sample: at 11:40 pm a patient asks about an implant, accepts Thursday 10:30, and the visit appears in the clinic’s calendar.
        </title>
        <g data-depth="14">
        <rect x="58" y="58" width="256" height="468" rx="40" className="fill-white stroke-curing" strokeWidth="6" />
        <rect x="152" y="74" width="68" height="10" rx="5" className="fill-sky-deep" />
        <text x="84" y="124" className="fill-ink font-semibold">Your clinic</text>
        <text x="288" y="124" textAnchor="end" className="fill-mute">11:40 pm</text>
        <path d="M61 144h250" className="stroke-sky-deep" strokeWidth="2" />
        <g data-chat="1">
          <rect x="130" y="168" width="160" height="72" rx="20" className="fill-sky" />
          <text x="150" y="198" className="fill-ink">How much is</text>
          <text x="150" y="223" className="fill-ink">an implant?</text>
        </g>
        <g data-chat="2">
          <rect x="82" y="258" width="184" height="97" rx="20" className="fill-curing" />
          <text x="102" y="288" className="fill-white">The first check</text>
          <text x="102" y="313" className="fill-white">is free. Is</text>
          <text x="102" y="338" className="fill-white">Thu 10:30 ok?</text>
        </g>
        <g data-chat="3">
          <rect x="164" y="373" width="126" height="48" rx="20" className="fill-sky" />
          <text x="227" y="404" textAnchor="middle" className="fill-ink">Yes please</text>
        </g>
        <rect x="82" y="456" width="208" height="42" rx="21" className="fill-none stroke-sky-deep" strokeWidth="2.5" />
        <path d="M262 469l9 8-9 8" fill="none" className="stroke-curing" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <g data-depth="34">
        <g data-calendar>
          <rect x="352" y="156" width="252" height="306" rx="30" className="fill-white stroke-curing" strokeWidth="6" />
          <path d="M355 186a27 27 0 0 1 27-27h192a27 27 0 0 1 27 27v42H355z" className="fill-curing" />
          <text x="478" y="201" textAnchor="middle" className="fill-white font-semibold">Thursday</text>
          <path d="M412 142v28M544 142v28" className="stroke-curing-deep" strokeWidth="8" strokeLinecap="round" />
          {slots.map((slot) => (
            <g key={slot.time}>
              <text x="374" y={slot.y + 6} className="fill-mute">
                {slot.time}
              </text>
              {slot.width ? <rect x="434" y={slot.y - 14} width={slot.width} height="28" rx="9" className="fill-sky" /> : null}
            </g>
          ))}
          <rect data-booked x="438" y="293" width="150" height="42" rx="12" className="fill-gingiva" />
          <text data-booked-label x="452" y="320" className="fill-ink font-semibold">
            Booked
          </text>
          <path
            data-tick
            d="M548 314l8 8 14-17"
            fill="none"
            pathLength={1}
            strokeDasharray={1}
            className="stroke-ink"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        </g>
        <g data-token className="opacity-0">
          <circle cx="280" cy="372" r="19" className="fill-gingiva" />
          <path d="M272 372l6 6 11-13" fill="none" className="stroke-ink" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
      <div data-depth="46" aria-hidden="true" className="absolute left-[67.5%] top-[5%] w-[12.5%]">
        <svg viewBox="0 0 80 80" className="anim art-float block will-change-transform">
          <circle cx="40" cy="40" r="36" className="fill-white stroke-curing" strokeWidth="5" />
          <path d={TOOTH_PATH} transform="translate(20 19) scale(1.65)" className="fill-curing" />
        </svg>
      </div>
      <div data-depth="46" aria-hidden="true" className="absolute left-[55.5%] top-[85%] w-[17%]">
        <svg viewBox="0 0 108 78" className="anim art-float block will-change-transform [animation-delay:-1.4s]">
          <path d="M17 1h74a16 16 0 0 1 16 16v26a16 16 0 0 1-16 16H47L29 76V59H17A16 16 0 0 1 1 43V17A16 16 0 0 1 17 1z" className="fill-curing" />
          <path d="M22 23h64M22 38h38" className="stroke-white" strokeWidth="6" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
}
