"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const press = [
  { publication: "Architectural Digest", quote: "Redefining luxury real estate" },
  { publication: "Financial Times", quote: "The curator's approach to property" },
  { publication: "Robb Report", quote: "Where architecture meets legacy" },
  { publication: "The Wall Street Journal", quote: "Discretion elevated to an art form" }
];

export default function Press() {
  const sectionRef = useRef<HTMLElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Infinite horizontal scroll
      if (marqueeRef.current) {
        const marqueeContent = marqueeRef.current.querySelector(".marquee-content");
        if (marqueeContent) {
          gsap.to(marqueeContent, {
            x: "-50%",
            duration: 30,
            ease: "none",
            repeat: -1,
          });
        }
      }

      gsap.from(".press-heading", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
        opacity: 0,
        y: 50,
        duration: 1.2,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-40 overflow-hidden">
      <h2 className="text-6xl md:text-8xl font-serif mb-20 text-center press-heading italic">
        As Featured In
      </h2>
      
      <div ref={marqueeRef} className="relative overflow-hidden">
        <div className="marquee-content flex gap-20 whitespace-nowrap" style={{ width: "200%" }}>
          {[...press, ...press].map((item, i) => (
            <div key={i} className="inline-flex flex-col items-center min-w-[300px]">
              <p className="text-3xl font-serif mb-3 opacity-80">{item.publication}</p>
              <p className="nav-label text-[10px] opacity-40">"{item.quote}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
