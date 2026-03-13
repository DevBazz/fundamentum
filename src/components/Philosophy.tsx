"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Philosophy() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".phil-header", {
        scrollTrigger: {
          trigger: ".phil-header",
          start: "top 80%",
        },
        opacity: 0,
        x: 50,
        duration: 1.5,
        ease: "power3.out",
      });

      gsap.from(".phil-text", {
        scrollTrigger: {
          trigger: ".phil-text",
          start: "top 85%",
        },
        opacity: 0,
        y: 30,
        stagger: 0.3,
        duration: 1.2,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="grid grid-cols-1 md:grid-cols-2 gap-20 py-40">
      <div className="flex flex-col justify-center">
        {/* Placeholder for visual or empty space as requested "Left half dark" */}
      </div>
      
      <div className="flex flex-col justify-center">
        <h2 className="text-6xl md:text-8xl font-serif mb-12 phil-header leading-[0.9]">
          Light.<br />
          Space.<br />
          <span className="gradient-text italic">Legacy.</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 phil-text">
          <p className="text-sm leading-relaxed text-[rgba(245,240,234,0.45)] font-serif">
            We do not sell properties. We curate environments that echo the soul of their inhabitants. 
            Each Meridian estate is a testament to the intersection of architectural precision and 
            human emotion. Our approach is surgical, intentional, and deeply personal.
          </p>
          <p className="text-sm leading-relaxed text-[rgba(245,240,234,0.45)] font-serif">
            A legacy is not built in a day, but it can be housed in a single moment. 
            From the way the morning light catches a marble corner to the silence 
            of a private courtyard, we ensure every detail serves a higher purpose: 
            the creation of home.
          </p>
        </div>
      </div>
    </section>
  );
}
