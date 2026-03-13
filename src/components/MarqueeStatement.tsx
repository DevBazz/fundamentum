"use client";

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function MarqueeStatement() {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!marqueeRef.current) return;

    const marqueeContent = marqueeRef.current.querySelector('.marquee-content');
    if (!marqueeContent) return;

    // Infinite horizontal scroll animation
    gsap.to(marqueeContent, {
      x: '-50%',
      duration: 20,
      ease: 'none',
      repeat: -1,
    });

    // Fade in on scroll
    gsap.fromTo(
      marqueeRef.current,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 1,
        scrollTrigger: {
          trigger: marqueeRef.current,
          start: 'top 80%'
        }
      }
    );
  }, []);

  return (
    <section ref={marqueeRef} className="bg-[#0a0a0a] overflow-hidden py-16">
      <div className="marquee-content flex whitespace-nowrap">
        {/* Duplicate text for seamless loop */}
        <h2 
          className="font-bebas text-white inline-block px-8"
          style={{ 
            fontSize: 'clamp(120px, 18vw, 220px)',
            letterSpacing: '-0.02em',
            lineHeight: '1'
          }}
        >
          LIVE ABOVE●THE●ORDINARY
        </h2>
        <h2 
          className="font-bebas text-white inline-block px-8"
          style={{ 
            fontSize: 'clamp(120px, 18vw, 220px)',
            letterSpacing: '-0.02em',
            lineHeight: '1'
          }}
        >
          LIVE ABOVE●THE●ORDINARY
        </h2>
      </div>
    </section>
  );
}
