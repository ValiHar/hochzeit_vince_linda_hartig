"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function ScrollExample() {
  const section = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const motion = gsap.matchMedia();

      motion.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("h2", {
          opacity: 0,
          y: 24,
          duration: 0.6,
          scrollTrigger: {
            trigger: section.current,
            start: "top 80%",
            once: true,
          },
        });
      });
    },
    { scope: section },
  );

  return (
    <section
      ref={section}
      id="scroll-example"
      className="min-h-[65svh] border-t border-stone-300 py-12"
    >
      <h2 className="text-2xl font-semibold">ScrollTrigger example</h2>
    </section>
  );
}
