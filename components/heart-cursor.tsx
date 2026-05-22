"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export function HeartCursor() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const heartRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const heart = heartRef.current;

    if (!wrapper || !heart) {
      return;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (reduceMotion.matches) {
      wrapper.style.display = "none";
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(wrapper, {
        xPercent: -50,
        yPercent: -50,
        opacity: 0,
        scale: 0.9,
      });

      const moveX = gsap.quickTo(wrapper, "x", {
        duration: 0.75,
        ease: "power3.out",
      });
      const moveY = gsap.quickTo(wrapper, "y", {
        duration: 0.75,
        ease: "power3.out",
      });

      gsap.set(heart, {
        filter: "blur(2px) drop-shadow(0 0 22px rgba(255, 32, 92, 0.38))",
      });

      const glowTween = gsap.to(heart, {
        scale: 1.08,
        rotate: 2,
        filter: "blur(15px) drop-shadow(0 0 48px rgba(255, 32, 92, 0.82))",
        duration: 1.7,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });

      const showHeart = () => {
        gsap.to(wrapper, {
          opacity: 1,
          scale: 1,
          duration: 0.35,
          ease: "power2.out",
        });
      };

      const hideHeart = () => {
        gsap.to(wrapper, {
          opacity: 0,
          scale: 0.86,
          duration: 0.45,
          ease: "power2.out",
        });
      };

      const handlePointerMove = (event: PointerEvent) => {
        moveX(event.clientX);
        moveY(event.clientY);
        showHeart();
      };

      const handlePointerDown = () => {
        gsap.to(wrapper, {
          scale: 1.25,
          duration: 0.18,
          ease: "power2.out",
          overwrite: "auto",
        });
      };

      const handlePointerUp = () => {
        gsap.to(wrapper, {
          scale: 1,
          duration: 0.38,
          ease: "elastic.out(1, 0.55)",
          overwrite: "auto",
        });
      };

      window.addEventListener("pointermove", handlePointerMove);
      window.addEventListener("pointerleave", hideHeart);
      window.addEventListener("pointerdown", handlePointerDown);
      window.addEventListener("pointerup", handlePointerUp);
      window.addEventListener("pointercancel", handlePointerUp);
      document.addEventListener("visibilitychange", hideHeart);

      return () => {
        glowTween.kill();
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("pointerleave", hideHeart);
        window.removeEventListener("pointerdown", handlePointerDown);
        window.removeEventListener("pointerup", handlePointerUp);
        window.removeEventListener("pointercancel", handlePointerUp);
        document.removeEventListener("visibilitychange", hideHeart);
      };
    }, wrapper);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-30 h-44 w-44 mix-blend-screen will-change-transform"
    >
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(255,39,98,0.28)_0%,rgba(255,39,98,0.16)_36%,transparent_70%)] blur-3xl" />
      <svg
        ref={heartRef}
        viewBox="0 0 180 180"
        className="absolute inset-0 h-full w-full origin-center opacity-85"
      >
        <defs>
          <radialGradient id="heart-core" cx="50%" cy="46%" r="64%">
            <stop offset="0%" stopColor="#ff6f91" stopOpacity="1" />
            <stop offset="42%" stopColor="#ff1f5b" stopOpacity="0.9" />
            <stop offset="78%" stopColor="#7d0d2a" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#160007" stopOpacity="0" />
          </radialGradient>
          <filter id="heart-soft-glow" x="-70%" y="-70%" width="240%" height="240%">
            <feGaussianBlur stdDeviation="11" result="blur" />
            <feColorMatrix
              in="blur"
              type="matrix"
              values="1 0 0 0 0.18  0 0.48 0 0 0  0 0 0.52 0 0.05  0 0 0 1 0"
              result="glow"
            />
            <feMerge>
              <feMergeNode in="glow" />
            </feMerge>
          </filter>
        </defs>
        <path
          d="M90 143C53 112 31 92 31 65C31 44 46 30 66 30C78 30 86 39 90 56C94 39 102 30 114 30C134 30 149 44 149 65C149 92 127 112 90 143Z"
          fill="url(#heart-core)"
          filter="url(#heart-soft-glow)"
        />
        <path
          d="M90 126C62 102 47 86 47 66C47 52 56 43 69 43C79 43 87 50 90 64C93 50 101 43 111 43C124 43 133 52 133 66C133 86 118 102 90 126Z"
          fill="#ff2f68"
          opacity="0.35"
          filter="blur(14px)"
        />
      </svg>
    </div>
  );
}
