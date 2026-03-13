"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Home, Key, Shield, Sparkles } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: Home,
    title: "Property Curation",
    desc: "Hand-selected architectural masterpieces that transcend conventional luxury."
  },
  {
    icon: Key,
    title: "Private Viewings",
    desc: "Exclusive access to properties before they reach the public market."
  },
  {
    icon: Shield,
    title: "Discretion Guaranteed",
    desc: "Complete confidentiality for high-profile clients and sensitive transactions."
  },
  {
    icon: Sparkles,
    title: "Lifetime Concierge",
    desc: "24/7 white-glove service extending beyond the acquisition."
  }
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const cards = gsap.utils.toArray<HTMLElement>(".service-card-stack");
    
    if (!cards.length || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Set initial state for all cards
      cards.forEach((card, index) => {
        gsap.set(card, {
          y: index * 30,
          scale: 1 - (index * 0.05),
          opacity: 1,
          transformOrigin: "center center",
        });
      });

      // Create timeline for sequential card animations
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=400%",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        }
      });

      // Animate each card sequentially
      cards.forEach((card, index) => {
        if (index < cards.length - 1) {
          tl.to(card, {
            y: -200,
            scale: 0.8,
            opacity: 0,
            rotateX: -15,
            duration: 1,
            ease: "power2.inOut",
          }, index * 1.2); // Stagger start time
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative h-screen flex items-center justify-center bg-[#090807] overflow-hidden">
      <div className="w-full max-w-5xl mx-auto px-10">
        <h2 className="text-6xl md:text-8xl font-[family-name:var(--font-cormorant)] mb-20 text-center gradient-text italic">
          Our Services
        </h2>
        
        <div className="relative h-[450px] flex items-center justify-center" style={{ perspective: "2000px" }}>
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <div
                key={i}
                className="service-card-stack absolute w-full max-w-3xl"
                style={{
                  zIndex: services.length - i,
                }}
              >
                <div className="bg-gradient-to-br from-[#0d0b0a] to-[#1a1614] border border-white/20 p-12 rounded-2xl shadow-2xl backdrop-blur-sm">
                  <div className="flex flex-col items-center text-center">
                    <div className="w-20 h-20 rounded-full border-2 border-[#e8973a]/30 bg-[#e8973a]/5 flex items-center justify-center mb-6">
                      <Icon className="w-10 h-10 text-[#e8973a]" />
                    </div>
                    <h3 className="text-4xl font-[family-name:var(--font-cormorant)] mb-4 italic text-[#f5f0ea]">
                      {service.title}
                    </h3>
                    <p className="text-lg text-[rgba(245,240,234,0.7)] font-[family-name:var(--font-cormorant)] leading-relaxed max-w-xl">
                      {service.desc}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
