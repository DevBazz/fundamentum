"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 250, suffix: "+", label: "Properties Curated" },
  { value: 4.8, suffix: "B", label: "Total Value Transacted", prefix: "$" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
  { value: 15, suffix: "", label: "Years of Excellence" }
];

export default function Stats() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      stats.forEach((stat, i) => {
        const element = document.querySelector(`.stat-value-${i}`);
        if (element) {
          gsap.from(element, {
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 70%",
            },
            textContent: 0,
            duration: 2,
            ease: "power2.out",
            snap: { textContent: stat.suffix === "B" ? 0.1 : 1 },
            onUpdate: function() {
              const val = Number(gsap.getProperty(element, "textContent")) || 0;
              const decimals = stat.suffix === "B" ? 1 : 0;
              element.textContent = `${stat.prefix || ""}${val.toFixed(decimals)}${stat.suffix}`;
            }
          });
        }
      });

      gsap.from(".stat-item", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
        opacity: 0,
        y: 40,
        stagger: 0.15,
        duration: 1,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-40 border-y border-white/10">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-16 max-w-7xl mx-auto px-10">
        {stats.map((stat, i) => (
          <div key={i} className="stat-item text-center">
            <div className={`text-5xl md:text-7xl font-serif mb-4 gradient-text stat-value-${i}`}>
              {stat.prefix}{stat.value}{stat.suffix}
            </div>
            <p className="nav-label text-[10px] opacity-60">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
