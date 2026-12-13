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
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .from(".hero-title > span", { y: 30, opacity: 0, stagger: 0.13, duration: 0.8 })
        .from(".hero-photo img", { scale: 1.16, duration: 1.6 }, 0)
        .from(".print", { y: 55, rotation: -18, opacity: 0, clearProps: "transform,rotate,scale,translate", duration: 0.85, ease: "back.out(1.6)" }, 0.35)
        .from(".seal", { scale: 0, rotation: -90, duration: 0.7, ease: "back.out(2)" }, 0.55)
        .from(".flourish path", { strokeDashoffset: 1, duration: 0.75 }, 0.65);

      gsap.to(".seal text", {
        rotation: 220, svgOrigin: "60 60", ease: "none",
        scrollTrigger: { trigger: ".album", start: "top bottom", end: "center top", scrub: true },
      });
      gsap.to(".print img", {
        scale: 1.17, ease: "none",
        scrollTrigger: { trigger: ".album", start: "top center", end: "bottom top", scrub: true },
      });

      gsap.utils.toArray<HTMLElement>("ol, #hochzeitsteam ul, .detail-pair").forEach((group) => {
        gsap.from(group.children, {
          y: 32, opacity: 0, stagger: 0.11, duration: 0.7, ease: "power3.out",
          scrollTrigger: { trigger: group, start: "top 92%", once: true },
        });
      });
      gsap.from(".dance", {
        rotation: -12, scale: 0.75, opacity: 0, ease: "back.out(1.5)", duration: 1,
        scrollTrigger: { trigger: ".dance", start: "top 95%", once: true },
      });
    }, main);
    return () => motion.revert();
  }, { scope: main });

  return <main ref={main} id="inhalt" tabIndex={-1}>{children}</main>;
}
