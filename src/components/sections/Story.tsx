"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import LogoMark from "@/components/ui/LogoMark";
import { storyArt } from "@/components/vectors/StoryArt";
import Live from "@/motion/Live";
import Words from "@/motion/Words";
import { useScene } from "@/motion/useScene";

const FrontDeskDemo = dynamic(() => import("./FrontDeskDemo"), {
  loading: () => (
    <div className="flex min-h-[24rem] items-center justify-center">
      <LogoMark size={64} motion="loading" />
    </div>
  ),
});

const stations = [
  { id: "message", title: "A patient writes", text: "WhatsApp, Instagram or your site." },
  { id: "answer", title: "It answers", text: "Only with facts you approved." },
  { id: "book", title: "It books", text: "Straight into your diary." },
  { id: "remind", title: "It reminds", text: "So fewer visits are missed." },
] as const;

const build: Parameters<typeof useScene>[1] = (gsap, root) => {
  const find = <T extends HTMLElement>(name: string) => root.querySelector<T>(`[data-${name}]`)!;
  const road = find("road");
  const track = find("track");
  const wheel = find("wheel");
  const ring = wheel.querySelector("[data-roll]");
  const distance = () => road.clientWidth - wheel.offsetWidth;
  const overflow = () => Math.min(0, road.clientWidth - track.scrollWidth);

  const story = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: { trigger: root, start: "top 64px", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true },
  });

  story
    .to(wheel, { x: distance, duration: 1 }, 0)
    .to(ring, { rotation: () => (distance() - overflow()) / (Math.PI * wheel.offsetWidth) * 360, duration: 1 }, 0)
    .fromTo(find("line"), { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0)
    .to(track, { x: overflow, duration: 1 }, 0);

  gsap.utils.toArray<HTMLElement>("[data-station]", root).forEach((station, index) => {
    if (index === 0) return;
    story.from(station, { autoAlpha: 0, y: 40, scale: 0.85, duration: 0.14, ease: "back.out(1.6)" }, index * 0.27 - 0.12);
  });
};

export default function Story() {
  const scene = useRef<HTMLElement>(null);
  useScene(scene, build);

  return (
    <section ref={scene} id="how" className="story scroll-mt-16 bg-sky/60">
      <div className="story-stage mx-auto flex w-full max-w-6xl flex-col justify-center gap-10 overflow-hidden px-5 py-16 sm:gap-14 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <Words text="One message, all the way." />
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">Try it yourself</Button>
            </DialogTrigger>
            <DialogContent className="max-w-5xl">
              <DialogTitle className="pr-12 font-display text-item font-semibold">Message a closed clinic</DialogTitle>
              <DialogDescription className="mb-5 mt-1 text-base text-mute">
                A scripted sample. The clinic is fictional and nothing is booked.
              </DialogDescription>
              <FrontDeskDemo />
            </DialogContent>
          </Dialog>
        </div>
        <ol data-track className="story-track grid gap-10 sm:grid-cols-2">
          {stations.map((station) => {
            const Art = storyArt[station.id];
            return (
              <li key={station.id} data-station className="flex flex-col items-start">
                <Live>
                  <Art />
                </Live>
                <h3 className="mt-5 text-item font-semibold">{station.title}</h3>
                <p className="mt-1 text-base text-mute sm:text-lg">{station.text}</p>
              </li>
            );
          })}
        </ol>
        <div data-road aria-hidden="true" className="story-road relative h-16">
          <div className="absolute inset-x-0 bottom-0 h-1 rounded-full bg-sky-deep" />
          <div data-line className="absolute inset-x-0 bottom-0 h-1 origin-left rounded-full bg-curing" />
          <div data-wheel className="absolute bottom-1 left-0 h-14 w-14">
            <LogoMark size={56} motion="still" />
          </div>
        </div>
        <p className="text-base font-medium sm:text-lg">Clinical questions always go to your team.</p>
      </div>
    </section>
  );
}
