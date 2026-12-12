"use client";

import { animate, stagger } from "animejs";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function Motion() {
  const path = usePathname();
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const running = new Set<ReturnType<typeof animate>>();
    const reveal = (el: Element, entry = false) => {
      if (preference.matches) return;
      const targets = entry ? el.children : el;
      const animation = animate(targets, {
        opacity: [entry ? 0.7 : 0.5, 1],
        y: [entry ? 9 : 15, 0],
        delay: entry ? stagger(54) : 0,
        ease: "outCubic",
        duration: entry ? 720 : 580,
        onComplete: (instance) => {
          running.delete(instance);
        },
      });
      running.add(animation);
    };
    document
      .querySelectorAll("[data-entrance]")
      .forEach((el) => reveal(el, true));
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((item) => {
          if (item.isIntersecting) {
            observer.unobserve(item.target);
            reveal(item.target);
          }
        }),
      { threshold: 0.08 },
    );
    document
      .querySelectorAll("[data-reveal]")
      .forEach((el) => observer.observe(el));
    const finish = () => {
      if (preference.matches)
        running.forEach((animation) => animation.complete());
    };
    preference.addEventListener("change", finish);
    return () => {
      observer.disconnect();
      running.forEach((animation) => animation.revert());
      preference.removeEventListener("change", finish);
    };
  }, [path]);
  return null;
}
