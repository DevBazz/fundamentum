"use client";

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function PerksSection() {
  const headingRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);

  const perks = [
    { name: "VARIETY OF FLOOR PLANS", desc: "Choose from diverse layouts tailored to your lifestyle" },
    { name: "PREMIUM INTERIOR DESIGN", desc: "Curated finishes and materials of the highest quality" },
    { name: "NATURE & SERENITY", desc: "Surrounded by natural beauty and tranquil landscapes" },
    { name: "FLEXIBLE PAYMENT TERMS", desc: "Customized financing options to suit your needs" }
  ];

  useEffect(() => {
    gsap.fromTo(
      headingRef.current,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: headingRef.current,
          start: 'top 80%'
        }
      }
    );

    gsap.fromTo(
      '.perk-item',
      { x: -30, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.15,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.perk-item',
          start: 'top 85%'
        }
      }
    );

    gsap.fromTo(
      circleRef.current,
      { scale: 0.5, opacity: 0, rotation: 180 },
      {
        scale: 1,
        opacity: 1,
        rotation: 0,
        duration: 1.2,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: circleRef.current,
          start: 'top 85%'
        }
      }
    );
  }, []);

  return (
    <section className="bg-[#edece7] py-24 md:py-40 px-10 md:px-[60px] xl:px-[80px] min-h-[90vh] flex flex-col justify-center">
      {/* Heading */}
      <div ref={headingRef} className="text-center mb-16 md:mb-24">
        <h2 className="font-bebas text-[#0a0a0a] leading-tight mb-4" style={{ fontSize: 'clamp(52px, 8vw, 100px)' }}>
          THE PERKS●OF●LIVING
        </h2>
        <p className="italic text-[17px] md:text-[20px] font-dm" style={{ color: '#f97316' }}>
          at Fundamentum Estates
        </p>
      </div>

      {/* Two Column Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-28 max-w-6xl mx-auto items-center">
        {/* Left - Features List */}
        <div className="space-y-0 md:pl-10">
          {perks.map((perk, index) => (
            <div 
              key={index}
              className="perk-item py-6 flex items-center justify-between group cursor-pointer"
              style={{ borderTop: '1px solid rgba(0, 0, 0, 0.1)' }}
            >
              <div>
                <div className="font-dm font-bold text-[14px] md:text-[16px] uppercase tracking-[0.12em] text-[#0a0a0a] mb-2 md:mb-3">
                  {perk.name}
                </div>
                <div className="font-dm font-light text-[15px] md:text-[17px] leading-[1.8]" style={{ color: 'rgba(10, 10, 10, 0.5)' }}>
                  {perk.desc}
                </div>
              </div>
              <div className="text-[#0a0a0a] text-[24px] opacity-30 group-hover:opacity-100 group-hover:translate-x-2 transition-all duration-300 ml-4">→</div>
            </div>
          ))}
        </div>

        {/* Right - Circular Image */}
        <div className="flex items-center justify-center">
          <div 
            ref={circleRef}
            className="w-[260px] h-[260px] md:w-[400px] md:h-[400px] rounded-full bg-cover bg-center shadow-2xl"
            style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80)'
            }}
          />
        </div>
      </div>
    </section>
  );
}
