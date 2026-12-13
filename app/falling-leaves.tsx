"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const leaves = [
  { left: "7%", top: "3%", size: 12, color: "#d8b576", drift: 42, rotation: 138, phase: 0.3 },
  { left: "16%", top: "16%", size: 9, color: "#c2af72", drift: -30, rotation: -101, phase: 0.62 },
  { left: "29%", top: "-12%", size: 11, color: "#c5935d", drift: -64, rotation: 116, phase: 0.38 },
  { left: "77%", top: "-6%", size: 10, color: "#cdbb78", drift: 49, rotation: -110, phase: 0.52 },
  { left: "87%", top: "11%", size: 15, color: "#dea567", drift: -35, rotation: 161, phase: 0.22 },
  { left: "94%", top: "0%", size: 11, color: "#a8aa70", drift: 32, rotation: -141, phase: 0.68 },
];

export function FallingLeaves() {
  const layer = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const frame = layer.current;
      if (!frame) return;

      const motion = gsap.matchMedia();
      motion.add("(prefers-reduced-motion: no-preference)", () => {
        const animations = gsap.utils.toArray<HTMLElement>("[data-leaf]", frame).map((leaf, index) => {
          const settings = leaves[index];
          const duration = 11 + index * 1.4;

          return gsap.timeline({ paused: true, repeat: -1 })
            .fromTo(leaf, { x: 0, y: -24, rotation: -28 }, {
              x: settings.drift,
              y: () => frame.clientHeight * 0.95,
              rotation: settings.rotation,
              duration,
              ease: "none",
            }, 0)
            .fromTo(leaf, { opacity: 0 }, { opacity: 0.78, duration: 1.8 }, 0)
            .to(leaf, { opacity: 0, duration: 2.4 }, duration - 2.4)
            .progress(settings.phase);
        });

        ScrollTrigger.create({
          trigger: frame,
          start: "top bottom",
          end: "bottom top",
          onToggle: ({ isActive }) => {
            animations.forEach((animation) => animation.paused(!isActive));
          },
        });
      });
    },
    { scope: layer },
  );

  return (
    <div ref={layer} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {leaves.map((leaf) => (
        <span
          key={leaf.left}
          data-leaf
          className="falling-leaf"
          style={{
            left: leaf.left,
            top: leaf.top,
            width: leaf.size,
            height: leaf.size * 1.8,
            backgroundColor: leaf.color,
          }}
        />
      ))}
    </div>
  );
}
