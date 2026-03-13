"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowRight } from "lucide-react";

export default function FeaturedProperty() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".featured-img", {
        scrollTrigger: {
          trigger: ".featured-img",
          start: "top 80%",
        },
        scale: 1.1,
        duration: 2,
        ease: "power2.out",
      });

      gsap.from(".feature-item", {
        scrollTrigger: {
          trigger: ".feature-item",
          start: "top 85%",
        },
        opacity: 0,
        x: -20,
        stagger: 0.15,
        duration: 1,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative h-screen p-0 flex flex-col md:flex-row overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 featured-img">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img
          src="https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=2070&auto=format&fit=crop"
          alt="Obsidian Penthouse Interior"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-20 flex w-full h-full">
        {/* Left Column Features */}
        <div className="flex-[0.4] flex flex-col justify-end p-20 pb-20">
          <ul className="space-y-6">
            {["PRIVATE TERRACE", "WINE CELLAR", "CONCIERGE FLOOR", "ART GALLERY WING", "SPA SUITE"].map((feat, i) => (
              <li key={i} className="feature-item nav-label opacity-70 flex items-center gap-4">
                <span className="w-1 h-1 bg-white/40 rounded-full" />
                {feat}
              </li>
            ))}
          </ul>
        </div>

        {/* Right Column Property Details */}
        <div className="flex-[0.6] flex flex-col justify-between p-20 items-end text-right">
          <h2 className="text-4xl md:text-6xl font-serif tracking-tighter featured-title italic mt-20">
            The Obsidian Penthouse
          </h2>

          <div className="max-w-md text-right">
            <p className="text-sm leading-relaxed text-[rgba(245,240,234,0.45)] font-serif mb-10">
              A singular masterpiece rising above the city skyline. 
              Minimalism meets maximalist material quality. 
              The Obsidian is for those who find power in shadow.
            </p>
            <button className="pill-cta group hover:pl-10">
              VIEW PROPERTY
              <ArrowRight className="ml-3 w-4 h-4 transition-transform group-hover:translate-x-2" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
