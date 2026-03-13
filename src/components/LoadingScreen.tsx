"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);
  const loaderRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        setIsLoading(false);
      }
    });

    tl.from(textRef.current, {
      opacity: 0,
      y: 20,
      duration: 0.8,
      ease: "power3.out"
    })
    .to(textRef.current, {
      opacity: 0,
      y: -20,
      duration: 0.5,
      delay: 1.5,
      ease: "power3.in"
    })
    .to(loaderRef.current, {
      y: "-100%",
      duration: 1,
      ease: "power4.inOut"
    }, "-=0.3");

    return () => {
      tl.kill();
    };
  }, []);

  if (!isLoading) return null;

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 z-[10000] bg-[#090807] flex items-center justify-center"
    >
      <div ref={textRef} className="text-center">
        <h1 className="text-6xl md:text-8xl font-[family-name:var(--font-cormorant)] italic gradient-text mb-4">
          Fundamentum
        </h1>
        <div className="flex items-center justify-center gap-2">
          <div className="w-2 h-2 bg-[#e8973a] rounded-full animate-pulse" />
          <div className="w-2 h-2 bg-[#e8973a] rounded-full animate-pulse delay-100" />
          <div className="w-2 h-2 bg-[#e8973a] rounded-full animate-pulse delay-200" />
        </div>
      </div>
    </div>
  );
}
