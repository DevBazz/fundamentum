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
        className="fixed top-0 right-0 h-screen w-full md:w-[600px] bg-[#0a0a0a] border-l border-white/10 z-[70]"
        style={{ transform: 'translateX(100%)' }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-10 right-10 text-white text-[14px] hover:text-[#f97316] transition-colors duration-300 group z-[80]"
          style={{ pointerEvents: 'auto' }}
        >
          <div className="flex items-center gap-3">
            <span className="font-dm text-[12px] uppercase tracking-[0.15em] opacity-60 group-hover:opacity-100 transition-opacity">Close</span>
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
        </button>

        {/* Menu Content */}
        <div className="h-full flex flex-col justify-center px-20">
          {/* Logo */}
          <div className="font-bebas text-white text-[42px] mb-20 opacity-40 tracking-wide">
            FUNDAMENTUM
          </div>

          {/* Menu Links */}
          <nav className="space-y-4 mb-16">
            {menuItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                onClick={onClose}
                className="menu-link block font-bebas text-white text-[72px] leading-[1.1] hover:text-[#f97316] transition-colors duration-300 hover:translate-x-2 transition-transform"
                style={{ letterSpacing: '-0.02em' }}
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* Divider */}
          <div className="w-full h-[1px] bg-white/10 my-12 menu-link" />

          {/* Contact Info */}
          <div className="space-y-6 menu-link">
            <div>
              <p className="font-dm text-[11px] uppercase tracking-[0.2em] mb-3 text-[#f97316]">
                GET IN TOUCH
              </p>
              <p className="font-dm font-light text-[17px] leading-relaxed" style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                info@fundamentum.com<br />
                +1 (555) 123-4567
              </p>
            </div>
          </div>

          {/* Social Links */}
          <div className="mt-10 flex gap-8 menu-link">
            <a href="#" className="font-dm text-[13px] uppercase tracking-[0.15em] hover:text-[#f97316] transition-colors duration-300" style={{ color: 'rgba(255, 255, 255, 0.6)' }}>
              Instagram
            </a>
            <a href="#" className="font-dm text-[13px] uppercase tracking-[0.15em] hover:text-[#f97316] transition-colors duration-300" style={{ color: 'rgba(255, 255, 255, 0.6)' }}>
              Facebook
            </a>
            <a href="#" className="font-dm text-[13px] uppercase tracking-[0.15em] hover:text-[#f97316] transition-colors duration-300" style={{ color: 'rgba(255, 255, 255, 0.6)' }}>
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
