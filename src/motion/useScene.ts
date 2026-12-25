"use client";

import { useEffect, type RefObject } from "react";
import type { gsap as Gsap } from "gsap";
import { motionOk } from "./config";

type Build = (gsap: typeof Gsap, root: HTMLElement) => void | (() => void);

export const useScene = (scope: RefObject<HTMLElement | null>, build: Build): void => {
  useEffect(() => {
    const root = scope.current;
    if (!root) return;

    let cancelled = false;
    let stop: (() => void) | undefined;

    const start = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const scene = gsap.matchMedia(root);
      scene.add(motionOk, () => build(gsap, root));
      stop = () => scene.revert();
    };

    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        near.disconnect();
        if ("requestIdleCallback" in window) window.requestIdleCallback(() => void start(), { timeout: 2500 });
        else void start();
      },
      { rootMargin: "600px" },
    );
    near.observe(root);

    return () => {
      cancelled = true;
      near.disconnect();
      stop?.();
    };
  }, [scope, build]);
};
