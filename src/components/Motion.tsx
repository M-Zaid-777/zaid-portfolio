"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let disposed = false;
    let cleanup = () => {};

    async function animate() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);
      const context = gsap.context(() => {
        const introTargets = gsap.utils.toArray<HTMLElement>(
          ".hero-copy > *, .page-hero > :not(.page-shape), .note-page > .eyebrow, .note-page > h1",
        );
        if (introTargets.length) {
          gsap.fromTo(introTargets,
            { opacity: 0, y: 26 },
            { opacity: 1, y: 0, duration: 0.75, stagger: 0.09, ease: "power2.out", clearProps: "all" },
          );
        }
        gsap.utils.toArray<HTMLElement>(
          ".intro, .section-heading, .archive-card, .writing-item, .timeline article, .page-cta, .note-detail, .work-story article, .about-narrative-copy, .capabilities article, .project-hero-graphic, .project-page-info, .related-projects, .code-section .wrap",
        ).forEach((element) => {
          gsap.fromTo(element,
            { opacity: 0, y: 36 },
            { opacity: 1, y: 0, duration: 0.7, ease: "power2.out", clearProps: "all",
              scrollTrigger: { trigger: element, start: "top 92%", once: true },
            },
          );
        });
      });
      cleanup = () => context.revert();
    }

    void animate();
    return () => { disposed = true; cleanup(); };
  }, [pathname]);

  return null;
}
