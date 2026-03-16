"use client";

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const logoRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    gsap.fromTo(
      logoRef.current,
      { scale: 0.8, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: logoRef.current,
          start: 'top 90%'
        }
      }
    );

    gsap.fromTo(
      '.footer-col',
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.footer-col',
          start: 'top 90%'
        }
      }
    );
  }, []);

  return (
    <footer className="bg-[#0a0a0a] px-10 md:px-[60px] xl:px-[80px] pt-32 pb-12 border-t border-white/10">
      {/* Info Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24 max-w-7xl mx-auto">
        <div className="footer-col">
          <h4 className="font-dm text-[13px] uppercase tracking-[0.2em] mb-5 text-[#f97316]">
            ADDRESS
          </h4>
          <p className="font-dm font-light text-[15px] leading-[1.8]" style={{ color: 'rgba(255, 255, 255, 0.6)' }}>
            143 Ridge Avenue<br/>
            Colorado Springs, CO<br/>
            80903
          </p>
        </div>

        <div className="footer-col">
          <h4 className="font-dm text-[13px] uppercase tracking-[0.2em] mb-5 text-[#f97316]">
            PHONE
          </h4>
          <p className="font-dm font-light text-[15px] leading-[1.8]" style={{ color: 'rgba(255, 255, 255, 0.6)' }}>
            +1 (555) 123-4567
          </p>
        </div>

        <div className="footer-col">
          <h4 className="font-dm text-[13px] uppercase tracking-[0.2em] mb-5 text-[#f97316]">
            LINKS
          </h4>
          <div className="space-y-3">
            <a href="/" className="block font-dm font-light text-[15px] hover:text-[#f97316] transition-colors duration-300" style={{ color: 'rgba(255, 255, 255, 0.6)' }}>
              Home
            </a>
            <a href="/properties" className="block font-dm font-light text-[15px] hover:text-[#f97316] transition-colors duration-300" style={{ color: 'rgba(255, 255, 255, 0.6)' }}>
              Properties
            </a>
            <a href="/services" className="block font-dm font-light text-[15px] hover:text-[#f97316] transition-colors duration-300" style={{ color: 'rgba(255, 255, 255, 0.6)' }}>
              Services
            </a>
            <a href="/about" className="block font-dm font-light text-[15px] hover:text-[#f97316] transition-colors duration-300" style={{ color: 'rgba(255, 255, 255, 0.6)' }}>
              About
            </a>
            <a href="/contact" className="block font-dm font-light text-[15px] hover:text-[#f97316] transition-colors duration-300" style={{ color: 'rgba(255, 255, 255, 0.6)' }}>
              Contact
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h4 className="font-dm text-[13px] uppercase tracking-[0.2em] mb-5 text-[#f97316]">
            SOCIALS
          </h4>
          <div className="space-y-3">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="block font-dm font-light text-[15px] hover:text-[#f97316] transition-colors duration-300" style={{ color: 'rgba(255, 255, 255, 0.6)' }}>
              Instagram
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="block font-dm font-light text-[15px] hover:text-[#f97316] transition-colors duration-300" style={{ color: 'rgba(255, 255, 255, 0.6)' }}>
              Facebook
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="block font-dm font-light text-[15px] hover:text-[#f97316] transition-colors duration-300" style={{ color: 'rgba(255, 255, 255, 0.6)' }}>
              LinkedIn
            </a>
          </div>
        </div>
      </div>

      {/* Large Gradient Logo */}
      <h2 
        ref={logoRef}
        className="font-bebas mb-16 text-center"
        style={{ 
          fontSize: 'clamp(80px, 12vw, 160px)',
          background: 'linear-gradient(90deg, #f5f5f3 0%, #f97316 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          lineHeight: '1',
          letterSpacing: '-0.01em'
        }}
      >
        FUNDAMENTUM
      </h2>

      {/* Bottom Bar */}
      <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t max-w-7xl mx-auto" style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }}>
        <div className="font-dm text-[12px] uppercase tracking-[0.2em] mb-4 md:mb-0" style={{ color: 'rgba(255, 255, 255, 0.4)' }}>
          ©2026 FUNDAMENTUM™
        </div>
        <div className="font-dm text-[12px] uppercase tracking-[0.2em] flex gap-6 mb-4 md:mb-0" style={{ color: 'rgba(255, 255, 255, 0.4)' }}>
          <a href="#" className="hover:text-[#f97316] transition-colors duration-300">Cookie Policy</a>
          <span>·</span>
          <a href="#" className="hover:text-[#f97316] transition-colors duration-300">Terms</a>
        </div>
        <div className="font-dm text-[12px] uppercase tracking-[0.2em]" style={{ color: 'rgba(255, 255, 255, 0.4)' }}>
          Site by Studio
        </div>
      </div>
    </footer>
  );
}
