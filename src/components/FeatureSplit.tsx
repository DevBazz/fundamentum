"use client";

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function FeatureSplit() {
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.fromTo(
      imageRef.current,
      { scale: 1.2, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 1.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: imageRef.current,
          start: 'top 80%'
        }
      }
    );

    gsap.fromTo(
      contentRef.current?.children || [],
      { x: 50, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: contentRef.current,
          start: 'top 75%'
        }
      }
    );

    gsap.fromTo(
      circleRef.current,
      { scale: 0, rotation: -180 },
      {
        scale: 1,
        rotation: 0,
        duration: 1,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: circleRef.current,
          start: 'top 85%'
        }
      }
    );
  }, []);

  return (
    <>
      <section className="grid grid-cols-1 md:grid-cols-2 min-h-[90vh]">
        {/* Left - Image */}
        <div 
          ref={imageRef}
          className="bg-cover bg-center min-h-[300px] md:min-h-full"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80)'
          }}
        />

        {/* Right - Content */}
        <div ref={contentRef} className="relative bg-[#111110] px-10 md:px-[60px] xl:px-[80px] py-16 md:py-20 flex flex-col justify-center">
          <h3 className="font-bebas text-white leading-tight mb-6" style={{ fontSize: 'clamp(48px, 7vw, 90px)' }}>
            FUNDAMENTUM
          </h3>
          <div className="text-[#f97316] text-[24px] mb-8">◆</div>
          
          <p className="font-dm font-light text-[15px] md:text-[17px] max-w-[380px] leading-[1.8]" style={{ color: 'var(--muted)' }}>
            An architectural masterpiece that stands as a testament to visionary design. 
            Every detail has been carefully considered to create spaces that inspire and elevate daily living.
          </p>

          {/* Circular Image — hidden on mobile */}
          <div 
            ref={circleRef}
            className="hidden md:block absolute bottom-12 right-12 w-28 h-28 rounded-full bg-cover bg-center"
            style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=200&q=80)'
            }}
          />
        </div>
      </section>

      {/* Horizontal Rule */}
      <div className="w-full h-[1px]" style={{ background: 'rgba(255, 255, 255, 0.08)' }} />
    </>
  );
}
