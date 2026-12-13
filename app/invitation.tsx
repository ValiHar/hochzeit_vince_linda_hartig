"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, type ReactNode } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Invitation({ children }: { children: ReactNode }) {
  const main = useRef<HTMLElement>(null);

  useGSAP(() => {
    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".hero-title > span", {
        y: 32, opacity: 0, stagger: 0.14, duration: 1, ease: "power3.out",
      });

      // Keep tall sections readable until their last screen starts to leave.
      gsap.utils.toArray<HTMLElement>("section:not(:last-child)").forEach((section) => {
        gsap.to(section.children, {
          y: () => window.innerHeight * 0.22,
          ease: "none",
          scrollTrigger: {
            trigger: section, start: "bottom bottom", end: "bottom top",
            scrub: true, invalidateOnRefresh: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>(".schedule-photo img, .dance img").forEach((image) => {
        gsap.fromTo(image, { yPercent: -9 }, {
          yPercent: 9, ease: "none",
          scrollTrigger: { trigger: image.parentElement, start: "top bottom", end: "bottom top", scrub: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("ol, #hochzeitsteam ul").forEach((group) => {
        gsap.from(group.children, {
          y: 22, opacity: 0, stagger: 0.08, duration: 0.65, ease: "power3.out",
          scrollTrigger: { trigger: group, start: "top 96%", once: true },
        });
      });
    }, main);
    return () => motion.revert();
  }, { scope: main });

  return <main ref={main} id="inhalt" tabIndex={-1}>{children}</main>;
}
