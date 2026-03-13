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
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div 
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(rgba(0, 0, 0, 0.15), rgba(0, 0, 0, 0.5))'
          }}
        />
      </div>

      {/* Massive Wordmark */}
      <div className="absolute top-32 left-16 z-20 max-w-4xl">
        <h1 
          ref={wordmarkRef}
          className="font-bebas text-white text-[180px] leading-[0.9] mb-6" 
          style={{ letterSpacing: '-0.01em' }}
        >
          FUNDAMENTUM
        </h1>
        <p 
          ref={taglineRef}
          className="italic text-[16px] mb-6" 
          style={{ color: 'rgba(255, 255, 255, 0.5)' }}
        >
          "where luxury meets architecture"
        </p>
        <p 
          ref={descRef}
          className="font-dm font-light text-[17px] max-w-[480px] leading-[1.8]" 
          style={{ color: 'rgba(255, 255, 255, 0.6)' }}
        >
          Experience unparalleled luxury living in meticulously crafted residences 
          that blend modern design with timeless elegance.
        </p>

        {/* Stats */}
        <div ref={statsRef} className="flex gap-12 mb-8">
          <div>
            <div className="font-bebas text-[48px] text-white leading-none">150+</div>
            <div className="font-dm text-[11px] uppercase tracking-[0.15em]" style={{ color: 'rgba(255, 255, 255, 0.4)' }}>Properties</div>
          </div>
          <div>
            <div className="font-bebas text-[48px] text-white leading-none">25</div>
            <div className="font-dm text-[11px] uppercase tracking-[0.15em]" style={{ color: 'rgba(255, 255, 255, 0.4)' }}>Years</div>
          </div>
          <div>
            <div className="font-bebas text-[48px] text-white leading-none">98%</div>
            <div className="font-dm text-[11px] uppercase tracking-[0.15em]" style={{ color: 'rgba(255, 255, 255, 0.4)' }}>Satisfaction</div>
          </div>
        </div>
      </div>

      {/* CTA Button */}
      <button 
        ref={ctaRef}
        className="absolute bottom-16 left-16 px-7 py-4 rounded-full text-white text-[14px] border transition hover:bg-white/10"
        style={{
          background: 'rgba(255, 255, 255, 0.1)',
          borderColor: 'rgba(255, 255, 255, 0.2)'
        }}
      >
        Explore Properties →
      </button>

      {/* Vertical Text */}
      <div 
        ref={verticalTextRef}
        className="absolute right-12 top-1/2 -translate-y-1/2 text-[11px] uppercase tracking-[0.15em] whitespace-nowrap"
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
