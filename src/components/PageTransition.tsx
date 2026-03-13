"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const transitionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (transitionRef.current) {
      const tl = gsap.timeline();
      
      tl.set(transitionRef.current, { y: "100%" })
        .to(transitionRef.current, {
          y: "0%",
          duration: 0.6,
          ease: "power3.inOut",
        })
        .to(transitionRef.current, {
          y: "-100%",
          duration: 0.6,
          ease: "power3.inOut",
          delay: 0.2,
        });
    }
  }, [pathname]);

  return (
    <>
      <div
        ref={transitionRef}
        className="fixed top-0 left-0 w-full h-screen bg-gradient-to-br from-[#090807] to-[#1a1614] z-[10000] pointer-events-none flex items-center justify-center"
      >
        <h1 className="text-6xl md:text-8xl font-serif italic gradient-text">
          Fundamentum
        </h1>
      </div>
      {children}
    </>
  );
}
