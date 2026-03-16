"use client";

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface MenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Menu({ isOpen, onClose }: MenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    // Create timeline for coordinated animations
    const tl = gsap.timeline({ paused: true });
    
    tl.to(overlayRef.current, {
      opacity: 1,
      duration: 0.3,
      ease: 'power2.out'
    }, 0)
    .to(menuRef.current, {
      x: 0,
      duration: 0.6,
      ease: 'power3.out'
    }, 0)
    .fromTo(
      '.menu-link',
      { x: 50, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.5,
        stagger: 0.1,
        ease: 'power2.out'
      },
      0.3
    );

    timelineRef.current = tl;

    return () => {
      tl.kill();
    };
  }, []);

  useEffect(() => {
    if (timelineRef.current) {
      if (isOpen) {
        timelineRef.current.play();
      } else {
        timelineRef.current.reverse();
      }
    }
  }, [isOpen]);

  const menuItems = [
    { name: 'HOME', href: '/' },
    { name: 'PROPERTIES', href: '/properties' },
    { name: 'SERVICES', href: '/services' },
    { name: 'ABOUT', href: '/about' },
    { name: 'CONTACT', href: '/contact' }
  ];

  return (
    <div style={{ pointerEvents: isOpen ? 'auto' : 'none' }}>
      {/* Overlay */}
      <div
        ref={overlayRef}
        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[60] opacity-0"
        onClick={onClose}
        style={{ pointerEvents: isOpen ? 'auto' : 'none' }}
      />

      {/* Menu Panel */}
      <div
        ref={menuRef}
        className="fixed top-0 right-0 h-screen w-full md:w-[600px] bg-[#0a0a0a] border-l border-white/10 z-[70] overflow-y-auto"
        style={{ transform: 'translateX(100%)' }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 md:top-10 md:right-10 text-white text-[14px] hover:text-[#f97316] transition-colors duration-300 group z-[80]"
          style={{ pointerEvents: 'auto' }}
        >
          <div className="flex items-center gap-3">
            <span className="font-dm text-[12px] uppercase tracking-[0.15em] opacity-60 group-hover:opacity-100 transition-opacity">Close</span>
            <svg className="w-8 h-8 md:w-10 md:h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
        </button>

        {/* Menu Content */}
        <div className="min-h-full flex flex-col justify-center px-8 md:px-16 py-24 md:py-0">
          {/* Logo */}
          <div className="font-bebas text-white text-[32px] md:text-[42px] mb-10 md:mb-20 opacity-40 tracking-wide">
            FUNDAMENTUM
          </div>

          {/* Menu Links */}
          <nav className="space-y-1 md:space-y-4 mb-10 md:mb-16">
            {menuItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                onClick={onClose}
                className="menu-link group flex items-center gap-4 md:gap-6 font-bebas text-white text-[52px] md:text-[72px] leading-[1.1] transition-all duration-300"
                style={{ letterSpacing: '-0.02em' }}
              >
                <span className="block w-0 h-[3px] bg-[#f97316] group-hover:w-8 md:group-hover:w-10 transition-all duration-300 flex-shrink-0 mt-2" />
                <span className="group-hover:text-[#f97316] group-hover:translate-x-2 transition-all duration-300 inline-block">
                  {item.name}
                </span>
              </a>
            ))}
          </nav>

          {/* Divider */}
          <div className="w-full h-[1px] bg-white/10 my-8 md:my-12 menu-link" />

          {/* Contact Info */}
          <div className="space-y-6 menu-link">
            <div>
              <p className="font-dm text-[11px] uppercase tracking-[0.2em] mb-3 text-[#f97316]">GET IN TOUCH</p>
              <p className="font-dm font-light text-[15px] md:text-[17px] leading-relaxed" style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                info@fundamentum.com<br />
                +1 (555) 123-4567
              </p>
            </div>
          </div>

          {/* Social Links */}
          <div className="mt-8 md:mt-10 flex gap-6 md:gap-8 menu-link">
            <a href="#" className="font-dm text-[12px] md:text-[13px] uppercase tracking-[0.15em] hover:text-[#f97316] transition-colors duration-300" style={{ color: 'rgba(255, 255, 255, 0.6)' }}>Instagram</a>
            <a href="#" className="font-dm text-[12px] md:text-[13px] uppercase tracking-[0.15em] hover:text-[#f97316] transition-colors duration-300" style={{ color: 'rgba(255, 255, 255, 0.6)' }}>Facebook</a>
            <a href="#" className="font-dm text-[12px] md:text-[13px] uppercase tracking-[0.15em] hover:text-[#f97316] transition-colors duration-300" style={{ color: 'rgba(255, 255, 255, 0.6)' }}>LinkedIn</a>
          </div>
        </div>
      </div>
    </div>
  );
}
