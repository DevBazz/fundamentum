"use client";

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import MenuButton from './MenuButton';

export default function HeroSection() {
  const wordmarkRef = useRef<HTMLHeadingElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const verticalTextRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.fromTo(
      wordmarkRef.current,
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, delay: 0.3 }
    )
    .fromTo(
      taglineRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8 },
      '-=0.6'
    )
    .fromTo(
      descRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8 },
      '-=0.4'
    )
    .fromTo(
      statsRef.current?.children || [],
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.15 },
      '-=0.4'
    )
    .fromTo(
      ctaRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8 },
      '-=0.4'
    )
    .fromTo(
      verticalTextRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1 },
      '-=0.6'
    );
  }, []);

  return (
    <section className="relative min-h-screen bg-[#0a0a0a] overflow-hidden">
      <MenuButton />
      
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=2070&auto=format&fit=crop"
          alt="Luxury Architecture"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to bottom, rgba(10,10,10,0.3) 0%, rgba(10,10,10,0.55) 60%, rgba(10,10,10,1) 100%)' }}
        />
      </div>

      {/* Massive Wordmark */}
      <div className="absolute top-24 md:top-32 left-10 md:left-[60px] xl:left-[80px] z-20 max-w-4xl pr-10 md:pr-0">
        <h1 
          ref={wordmarkRef}
          className="font-bebas text-white leading-[0.9] mb-6" 
          style={{ fontSize: 'clamp(64px, 12vw, 180px)', letterSpacing: '-0.01em' }}
        >
          FUNDAMENTUM
        </h1>
        <p 
          ref={taglineRef}
          className="italic text-[14px] md:text-[16px] mb-6" 
          style={{ color: 'rgba(255, 255, 255, 0.5)' }}
        >
          "where luxury meets architecture"
        </p>
        <p 
          ref={descRef}
          className="font-dm font-light text-[15px] md:text-[17px] max-w-[480px] leading-[1.8]" 
          style={{ color: 'rgba(255, 255, 255, 0.6)' }}
        >
          Experience unparalleled luxury living in meticulously crafted residences 
          that blend modern design with timeless elegance.
        </p>

        {/* Stats */}
        <div ref={statsRef} className="flex gap-8 md:gap-12 mb-8 mt-8">
          <div>
            <div className="font-bebas text-[36px] md:text-[48px] text-white leading-none">150+</div>
            <div className="font-dm text-[10px] md:text-[11px] uppercase tracking-[0.15em]" style={{ color: 'rgba(255, 255, 255, 0.4)' }}>Properties</div>
          </div>
          <div>
            <div className="font-bebas text-[36px] md:text-[48px] text-white leading-none">25</div>
            <div className="font-dm text-[10px] md:text-[11px] uppercase tracking-[0.15em]" style={{ color: 'rgba(255, 255, 255, 0.4)' }}>Years</div>
          </div>
          <div>
            <div className="font-bebas text-[36px] md:text-[48px] text-white leading-none">98%</div>
            <div className="font-dm text-[10px] md:text-[11px] uppercase tracking-[0.15em]" style={{ color: 'rgba(255, 255, 255, 0.4)' }}>Satisfaction</div>
          </div>
        </div>
      </div>

      {/* CTA Button */}
      <button 
        ref={ctaRef}
        className="absolute bottom-10 md:bottom-16 left-10 md:left-[60px] xl:left-[80px] px-6 md:px-7 py-3 md:py-4 rounded-full text-white text-[13px] md:text-[14px] border transition hover:bg-white/10"
        style={{
          background: 'rgba(255, 255, 255, 0.1)',
          borderColor: 'rgba(255, 255, 255, 0.2)'
        }}
      >
        Explore Properties →
      </button>

      {/* Vertical Text — hidden on mobile */}
      <div 
        ref={verticalTextRef}
        className="hidden md:block absolute right-10 md:right-[60px] xl:right-[80px] top-1/2 -translate-y-1/2 text-[11px] uppercase tracking-[0.15em] whitespace-nowrap"
        style={{ 
          color: 'rgba(255, 255, 255, 0.35)',
          transform: 'translateY(-50%) rotate(90deg)',
          transformOrigin: 'center'
        }}
      >
        LUXURY LIVING · MODERN DESIGN
      </div>
    </section>
  );
}
