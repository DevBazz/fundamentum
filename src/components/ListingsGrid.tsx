"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const listings = [
  { name: "Aurelian House", image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071&auto=format&fit=crop", status: "Available" },
  { name: "The Zenith Villa", image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=2070&auto=format&fit=crop", status: "In Escrow" },
  { name: "Echo Ridge", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop", status: "Available" },
  { name: "Members' Reserve", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1974&auto=format&fit=crop", status: "Preview Only", locked: true },
];

export default function ListingsGrid() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".listing-card", {
        scrollTrigger: {
          trigger: ".listing-grid",
          start: "top 80%",
        },
        opacity: 0,
        y: 40,
        stagger: 0.1,
        duration: 1.2,
        ease: "power2.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-40">
      <h2 className="text-6xl md:text-9xl font-serif mb-20 gradient-text leading-[0.8] italic tracking-tighter">
        This Season's Collection
      </h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 listing-grid">
        {listings.map((item, i) => (
          <div key={i} className="listing-card group cursor-pointer">
            <div className="relative aspect-square overflow-hidden mb-8 rounded-full border border-white/10 p-2">
              <div className="w-full h-full rounded-full overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-700"
                />
              </div>
              {item.locked && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/60 rounded-full">
                  <span className="nav-label text-[10px] text-center px-4">Locked for Members</span>
                </div>
              )}
            </div>
            <div className="text-center">
              <p className="nav-label text-[10px] opacity-40 mb-2">{item.status}</p>
              <h3 className="text-2xl font-serif tracking-wide group-hover:italic transition-all italic">{item.name}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
