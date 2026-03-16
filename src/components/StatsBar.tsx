"use client";

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function StatsBar() {
  const statsRef = useRef<HTMLDivElement>(null);

  const stats = [
    { label: "ACTIVE PROJECTS", value: "10+", sublabel: "COMPLETED" },
    { label: "CLIENT", value: "95%", sublabel: "SATISFACTION" },
    { label: "PROPERTIES", value: "200+", sublabel: "HOMES SOLD" },
    { label: "EXPERIENCE", value: "12", sublabel: "YEARS" }
  ];

  useEffect(() => {
    gsap.fromTo(
      '.stat-item',
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: statsRef.current,
          start: 'top 80%'
        }
      }
    );

    // Animate numbers counting up
    document.querySelectorAll('.stat-number').forEach((el) => {
      const target = el.textContent || '';
      const isPercentage = target.includes('%');
      const isPlus = target.includes('+');
      const numValue = parseInt(target.replace(/[^0-9]/g, ''));

      gsap.fromTo(
        el,
        { textContent: 0 },
        {
          textContent: numValue,
          duration: 2,
          ease: 'power1.out',
          snap: { textContent: 1 },
          scrollTrigger: {
            trigger: statsRef.current,
            start: 'top 80%'
          },
          onUpdate: function() {
            const current = Math.ceil(parseFloat(el.textContent || '0'));
            el.textContent = current + (isPercentage ? '%' : isPlus ? '+' : '');
          }
        }
      );
    });
  }, []);

  return (
    <section ref={statsRef} className="bg-[#111110] grid grid-cols-2 md:grid-cols-4 py-10 md:py-0 md:h-[200px]">
      {stats.map((stat, index) => (
        <div 
          key={index}
          className="stat-item flex flex-col items-center justify-center py-8 md:py-0 relative"
          style={{
            borderRight: index % 2 === 0 ? '1px solid rgba(255, 255, 255, 0.08)' : 'none',
            borderBottom: index < 2 ? '1px solid rgba(255, 255, 255, 0.08)' : 'none'
          }}
        >
          <div className="text-[10px] md:text-[12px] uppercase tracking-[0.2em] mb-2 md:mb-3 font-dm font-medium" style={{ color: 'rgba(255, 255, 255, 0.5)' }}>
            {stat.label}
          </div>
          <div className="stat-number font-bebas text-white text-[48px] md:text-[72px] leading-none">
            {stat.value}
          </div>
          <div className="text-[10px] md:text-[12px] uppercase tracking-[0.2em] mt-2 md:mt-3 font-dm" style={{ color: 'rgba(255, 255, 255, 0.4)' }}>
            {stat.sublabel}
          </div>
        </div>
      ))}
    </section>
  );
}
