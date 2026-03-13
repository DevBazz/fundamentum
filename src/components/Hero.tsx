"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const words = headlineRef.current?.innerText.split(" ");
    if (headlineRef.current) {
      headlineRef.current.innerHTML = words
        ?.map(
          (word) => `<span class="inline-block opacity-0 translate-y-5 mr-4">${word}</span>`
        )
        .join("") || "";
    }

    const tl = gsap.timeline({ defaults: { ease: "power4.out", duration: 1.5 } });

    const spans = headlineRef.current?.querySelectorAll("span");
    if (spans) {
      tl.to(spans, {
        opacity: 1,
        y: 0,
        stagger: 0.1,
        delay: 0.5,
      })
        .from(
          buttonRef.current,
          {
            opacity: 0,
            y: 20,
            duration: 1,
          },
          "-=0.8"
        )
        .from(
          ".hero-meta",
          {
            opacity: 0,
            y: 20,
            duration: 1,
            stagger: 0.2,
          },
          "-=0.5"
        );
    }

    gsap.to(".hero-bg", {
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 1,
      },
      y: 300,
      scale: 1.1,
    });
  }, []);

  return (
    <section ref={heroRef} className="relative h-screen w-full flex flex-col items-center justify-center p-0 overflow-hidden">
      <div className="absolute inset-0 z-0 hero-bg">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <img
          src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2070&auto=format&fit=crop"
          alt="Luxury Penthouse"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-20 text-center max-w-5xl px-10">
        <h1
          ref={headlineRef}
          className="text-7xl md:text-9xl font-[family-name:var(--font-cormorant)] leading-[1.1] mb-12 tracking-tight italic"
        >
          Where Silence Becomes Home.
        </h1>
        
        <button
          ref={buttonRef}
          className="inline-flex items-center px-8 py-3 rounded-full border border-white/10 uppercase text-xs tracking-[0.15em] font-[family-name:var(--font-inter)] transition-all duration-400 bg-transparent text-[#f5f0ea] hover:border-[#e8973a] hover:bg-[#e8973a] hover:text-[#090807] group"
        >
          SCHEDULE A VIEWING
          <ArrowRight className="ml-3 w-4 h-4 transition-transform group-hover:translate-x-2" />
        </button>
      </div>

      <div className="absolute bottom-10 left-10 z-20 hero-meta">
        <p className="uppercase text-xs tracking-[0.2em] font-[family-name:var(--font-inter)] opacity-80 mb-2">AVAILABLE NOW</p>
        <p className="font-[family-name:var(--font-cormorant)] text-lg tracking-wide">3 Properties</p>
      </div>

      <div className="absolute bottom-10 right-10 z-20 text-right hero-meta">
        <p className="uppercase text-xs tracking-[0.2em] font-[family-name:var(--font-inter)] opacity-80 mb-2">LOCATION</p>
        <p className="font-[family-name:var(--font-cormorant)] text-lg tracking-wide italic">114 Mayfair, London</p>
      </div>
    </section>
  );
}
