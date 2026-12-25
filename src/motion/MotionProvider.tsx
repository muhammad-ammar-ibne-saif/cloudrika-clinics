"use client";

import { LazyMotion, MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { ease } from "./config";

const loadFeatures = () => import("./features").then((module) => module.default);

export default function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user" transition={{ duration: 0.7, ease: ease.settle }}>
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
