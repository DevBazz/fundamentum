"use client";

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function StatementSection() {
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bracketsRef = useRef<HTMLDivElement>(null);
  const columnsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(
      headlineRef.current,
      { scale: 0.8, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: headlineRef.current,
          start: 'top 80%',
          end: 'top 50%',
          scrub: 1
        }
      }
    );

    gsap.fromTo(
      '.bracket',
      { opacity: 0, scale: 0 },
      {
        opacity: 0.3,
        scale: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: bracketsRef.current,
          start: 'top 80%'
        }
      }
    );

    gsap.fromTo(
      '.column-text',
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: columnsRef.current,
          start: 'top 75%'
        }
      }
    );
  }, []);

  return (
    <section className="relative bg-[#0a0a0a] py-24 md:py-48 px-10 md:px-[60px] xl:px-[80px] text-center min-h-[85vh] flex flex-col justify-center">
      {/* Corner Brackets — hidden on mobile */}
      <div ref={bracketsRef} className="hidden md:block">
        <div className="bracket absolute top-20 left-10 md:left-[60px] xl:left-[80px] text-[48px]" style={{ color: 'rgba(255, 255, 255, 0.3)' }}>[</div>
        <div className="bracket absolute top-20 right-10 md:right-[60px] xl:right-[80px] text-[48px]" style={{ color: 'rgba(255, 255, 255, 0.3)' }}>]</div>
        <div className="bracket absolute bottom-20 left-10 md:left-[60px] xl:left-[80px] text-[48px]" style={{ color: 'rgba(255, 255, 255, 0.3)' }}>[</div>
        <div className="bracket absolute bottom-20 right-10 md:right-[60px] xl:right-[80px] text-[48px]" style={{ color: 'rgba(255, 255, 255, 0.3)' }}>]</div>
      </div>

      {/* Headline */}
      <h2 
        ref={headlineRef}
        className="font-bebas text-white mb-12 md:mb-20" 
        style={{ fontSize: 'clamp(56px, 10vw, 140px)', letterSpacing: '-0.01em' }}
      >
        DESIGN THAT●INSPIRES
      </h2>

      {/* Two Column Description */}
      <div ref={columnsRef} className="flex flex-col md:flex-row justify-center gap-8 md:gap-16 max-w-5xl mx-auto">
        <div className="column-text font-dm font-light text-[15px] md:text-[17px] max-w-full md:max-w-[380px] leading-[1.8]" style={{ color: 'var(--muted)' }}>
          A visionary development that redefines modern living through exceptional architectural design and uncompromising attention to detail.
        </div>
        <div className="column-text font-dm font-light text-[15px] md:text-[17px] max-w-full md:max-w-[380px] leading-[1.8]" style={{ color: 'var(--muted)' }}>
          Each residence is meticulously crafted to offer an unparalleled living experience in harmony with the natural landscape.
        </div>
      </div>
    </section>
  );
}
