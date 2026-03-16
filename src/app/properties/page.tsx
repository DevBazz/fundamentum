"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Footer from "@/components/Footer";
import MenuButton from "@/components/MenuButton";

gsap.registerPlugin(ScrollTrigger);

const properties = [
  {
    name: "The Obsidian Penthouse",
    location: "Mayfair, London",
    price: "£28,500,000",
    beds: 5,
    baths: 6,
    sqft: "8,200",
    image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=2070&auto=format&fit=crop",
    status: "Available"
  },
  {
    name: "Aurelian House",
    location: "Knightsbridge, London",
    price: "£42,000,000",
    beds: 7,
    baths: 8,
    sqft: "12,500",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071&auto=format&fit=crop",
    status: "Available"
  },
  {
    name: "The Zenith Villa",
    location: "Monaco",
    price: "€65,000,000",
    beds: 6,
    baths: 7,
    sqft: "15,000",
    image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=2070&auto=format&fit=crop",
    status: "In Escrow"
  },
  {
    name: "Echo Ridge Estate",
    location: "Aspen, Colorado",
    price: "$38,000,000",
    beds: 8,
    baths: 10,
    sqft: "18,400",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop",
    status: "Available"
  },
  {
    name: "Seraphim Tower",
    location: "Manhattan, New York",
    price: "$52,000,000",
    beds: 6,
    baths: 7,
    sqft: "9,800",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2070&auto=format&fit=crop",
    status: "Available"
  },
  {
    name: "Villa Lumière",
    location: "Côte d'Azur, France",
    price: "€48,000,000",
    beds: 9,
    baths: 11,
    sqft: "22,000",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1974&auto=format&fit=crop",
    status: "Preview Only"
  }
];

export default function PropertiesPage() {
  const [filter, setFilter] = useState("All");
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(".property-card", { autoAlpha: 1, y: 0 });
      gsap.from(".property-card", {
        scrollTrigger: { trigger: ".properties-grid", start: "top 80%" },
        autoAlpha: 0,
        y: 60,
        stagger: 0.15,
        duration: 1,
      });

      gsap.set(".location-item", { autoAlpha: 1, scale: 1 });
      gsap.from(".location-item", {
        scrollTrigger: { trigger: ".locations-section", start: "top 80%" },
        autoAlpha: 0,
        scale: 0.9,
        stagger: 0.08,
        duration: 0.8,
      });

      gsap.set(".investment-card", { autoAlpha: 1, x: 0 });
      gsap.from(".investment-card", {
        scrollTrigger: { trigger: ".investment-section", start: "top 80%" },
        autoAlpha: 0,
        x: -60,
        stagger: 0.2,
        duration: 1,
      });
    });
    return () => ctx.revert();
  }, [filter]);

  const filteredProperties = filter === "All"
    ? properties
    : properties.filter(p => p.status === filter);

  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <MenuButton />

      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1600607687644-c7171b42498f?q=80&w=2070&auto=format&fit=crop"
            alt="Properties"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[#0a0a0a]" />
        </div>
        
        <div className="relative z-10 text-center px-10 md:px-[60px] xl:px-[80px]">
          <h1 className="font-bebas text-white text-[180px] leading-[0.9] mb-6" style={{ letterSpacing: '-0.01em' }}>
            COLLECTION
          </h1>
          <p className="italic text-[16px] mb-8" style={{ color: 'rgba(255, 255, 255, 0.5)' }}>
            "curated residences for discerning individuals"
          </p>
          <p className="font-dm font-light text-[17px] max-w-[600px] mx-auto leading-[1.8]" style={{ color: 'rgba(255, 255, 255, 0.6)' }}>
            Explore our handpicked selection of extraordinary properties across the world's most prestigious addresses.
          </p>
        </div>

        <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/50 rounded-full mt-2" />
          </div>
        </div>
      </section>

      {/* Filters & Properties Grid */}
      <section className="py-32 px-10 md:px-[60px] xl:px-[80px]">
        <div className="max-w-7xl mx-auto">
          {/* Filters */}
          <div className="flex justify-center gap-12 mb-20 pb-8 border-b border-white/10">
            {["All", "Available", "In Escrow", "Preview Only"].map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`font-dm text-[11px] uppercase tracking-[0.2em] transition-colors duration-300 ${
                  filter === status ? "text-[#f97316]" : "text-white/40 hover:text-white/70"
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          {/* Properties Grid */}
          <div className="properties-grid grid grid-cols-1 md:grid-cols-2 gap-20">
            {filteredProperties.map((property, i) => (
              <div key={i} className="property-card group cursor-pointer">
                <div className="relative aspect-[4/3] overflow-hidden mb-6">
                  <img
                    src={property.image}
                    alt={property.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 scale-105 group-hover:scale-100 transition-all duration-700"
                  />
                  <div className="absolute top-6 right-6">
                    <span className="font-dm text-[10px] uppercase tracking-[0.15em] bg-black/60 backdrop-blur-sm px-4 py-2 rounded-full">
                      {property.status}
                    </span>
                  </div>
                </div>

                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-bebas text-[36px] leading-none mb-2 group-hover:text-[#f97316] transition-colors duration-300">
                      {property.name}
                    </h3>
                    <p className="font-dm text-[11px] uppercase tracking-[0.15em] text-[#f97316]">{property.location}</p>
                  </div>
                  <p className="font-bebas text-[28px]">{property.price}</p>
                </div>

                <div className="flex gap-8 text-[17px] leading-[1.8]" style={{ color: 'rgba(255, 255, 255, 0.45)' }}>
                  <span>{property.beds} Beds</span>
                  <span>{property.baths} Baths</span>
                  <span>{property.sqft} sqft</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Locations */}
      <section className="locations-section min-h-screen py-40 px-10 md:px-[60px] xl:px-[80px] bg-white/[0.02] flex flex-col justify-center">
        <div className="max-w-7xl mx-auto w-full">
          <div className="text-center mb-24">
            <span className="font-dm text-[11px] uppercase tracking-[0.2em] text-[#f97316] block mb-6">WORLDWIDE PRESENCE</span>
            <h2 className="font-bebas text-[160px] leading-none mb-8" style={{ letterSpacing: '-0.01em' }}>
              GLOBAL●REACH
            </h2>
            <p className="font-dm font-light text-[17px] max-w-[600px] mx-auto leading-[1.8]" style={{ color: 'rgba(255, 255, 255, 0.45)' }}>
              Prestigious properties in the world's most coveted destinations, curated for the discerning few
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-0 border border-white/10">
            {[
              { city: "London", region: "United Kingdom" },
              { city: "Monaco", region: "French Riviera" },
              { city: "New York", region: "United States" },
              { city: "Dubai", region: "UAE" },
              { city: "Paris", region: "France" },
              { city: "Hong Kong", region: "China SAR" },
              { city: "Los Angeles", region: "United States" },
              { city: "Singapore", region: "Southeast Asia" },
              { city: "Miami", region: "United States" },
              { city: "Geneva", region: "Switzerland" },
              { city: "Tokyo", region: "Japan" },
              { city: "Sydney", region: "Australia" },
            ].map((item, i) => (
              <div key={i} className="location-item text-center py-16 px-6 border border-white/10 hover:bg-[#f97316]/5 hover:border-[#f97316] transition-all duration-500 group cursor-pointer">
                <p className="font-bebas text-[40px] leading-none mb-2 group-hover:text-[#f97316] transition-colors duration-300">{item.city}</p>
                <p className="font-dm text-[10px] uppercase tracking-[0.15em]" style={{ color: 'rgba(255,255,255,0.3)' }}>{item.region}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Investment Intelligence */}
      <section className="investment-section min-h-screen py-40 px-10 md:px-[60px] xl:px-[80px] flex flex-col justify-center">
        <div className="max-w-7xl mx-auto w-full">
          <div className="text-center mb-24">
            <span className="font-dm text-[11px] uppercase tracking-[0.2em] text-[#f97316] block mb-6">INVESTMENT</span>
            <h2 className="font-bebas text-[160px] leading-none mb-8" style={{ letterSpacing: '-0.01em' }}>
              WEALTH●BUILDING
            </h2>
            <p className="font-dm font-light text-[17px] max-w-[600px] mx-auto leading-[1.8]" style={{ color: 'rgba(255, 255, 255, 0.45)' }}>
              Strategic real estate investments that generate lasting generational wealth
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-white/10 mb-24">
            {[
              { metric: "18.2%", label: "Average Annual ROI", desc: "Outperforming traditional markets" },
              { metric: "£2.4M", label: "Average Appreciation", desc: "Per property over 5 years" },
              { metric: "97%", label: "Client Satisfaction", desc: "Across all transactions" }
            ].map((stat, i) => (
              <div key={i} className="investment-card text-center py-20 px-12 border border-white/10 hover:bg-[#f97316]/5 hover:border-[#f97316] transition-all duration-500 group">
                <div className="font-bebas text-[100px] leading-none mb-4 text-[#f97316] group-hover:scale-110 transition-transform duration-500">{stat.metric}</div>
                <p className="font-bebas text-[22px] mb-3 leading-none">{stat.label}</p>
                <p className="font-dm text-[13px]" style={{ color: 'rgba(255, 255, 255, 0.35)' }}>{stat.desc}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
            <div className="border-l-2 border-[#f97316] pl-12">
              <h3 className="font-bebas text-[56px] mb-10 leading-none">Market Performance</h3>
              <div className="space-y-8">
                {[
                  "Limited supply in prime locations",
                  "35% increase in ultra-luxury segment",
                  "Strong capital appreciation",
                  "Rental yield optimization"
                ].map((point, i) => (
                  <div key={i} className="flex items-start gap-5">
                    <span className="w-2 h-2 bg-[#f97316] rounded-full mt-3 flex-shrink-0" />
                    <span className="font-dm font-light text-[17px] leading-[1.8]" style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                      {point}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-l-2 border-white/10 pl-12">
              <h3 className="font-bebas text-[56px] mb-10 leading-none">Strategic Value</h3>
              <div className="space-y-8">
                {[
                  "Tangible asset with intrinsic value",
                  "Hedge against market volatility",
                  "Generational wealth building",
                  "Lifestyle and financial returns"
                ].map((point, i) => (
                  <div key={i} className="flex items-start gap-5">
                    <span className="w-2 h-2 bg-[#f97316] rounded-full mt-3 flex-shrink-0" />
                    <span className="font-dm font-light text-[17px] leading-[1.8]" style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                      {point}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
