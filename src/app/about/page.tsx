"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Footer from "@/components/Footer";
import MenuButton from "@/components/MenuButton";

gsap.registerPlugin(ScrollTrigger);

export default function AboutPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".about-hero-img", {
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
        y: 200,
        scale: 1.2,
      });

      ScrollTrigger.create({
        trigger: storyRef.current,
        start: "top top",
        end: "+=150%",
        pin: true,
        pinSpacing: true,
      });

      gsap.set(".story-text", { autoAlpha: 1, y: 0 });
      gsap.from(".story-text", {
        scrollTrigger: { trigger: storyRef.current, start: "top 80%" },
        autoAlpha: 0,
        y: 50,
        stagger: 0.2,
        duration: 1.5,
      });

      gsap.set(".value-card", { autoAlpha: 1, y: 0 });
      gsap.from(".value-card", {
        scrollTrigger: { trigger: ".values-section", start: "top 80%" },
        autoAlpha: 0,
        y: 60,
        stagger: 0.2,
        duration: 1.2,
      });

      gsap.set(".milestone-item", { autoAlpha: 1, x: 0 });
      gsap.from(".milestone-item", {
        scrollTrigger: { trigger: ".milestones-section", start: "top 80%" },
        autoAlpha: 0,
        x: -40,
        stagger: 0.15,
        duration: 1,
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <MenuButton />
      
      {/* Hero */}
      <section ref={heroRef} className="relative h-screen overflow-hidden">
        <div className="absolute inset-0 about-hero-img">
          <div className="absolute inset-0 bg-black/50 z-10" />
          <img
            src="https://images.unsplash.com/photo-1600607687644-c7171b42498f?q=80&w=2070&auto=format&fit=crop"
            alt="About"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-20 h-full flex items-center justify-center">
          <h1 className="font-bebas text-[180px] leading-[0.9]" style={{ letterSpacing: '-0.01em' }}>
            PHILOSOPHY
          </h1>
        </div>
      </section>

      {/* Story Section */}
      <section ref={storyRef} className="min-h-screen bg-[#0a0a0a] flex items-center py-40">
        <div className="max-w-7xl mx-auto px-10 md:px-[60px] xl:px-[80px] w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            {/* Left */}
            <div>
              <span className="font-dm text-[11px] uppercase tracking-[0.2em] text-[#f97316] block mb-8">OUR STORY</span>
              <h2 className="font-bebas text-[100px] leading-none mb-12 story-text" style={{ letterSpacing: '-0.01em' }}>
                A LEGACY OF<br />EXCELLENCE
              </h2>
              <p className="font-dm font-light text-[17px] leading-[1.8] mb-6 story-text" style={{ color: 'rgba(255, 255, 255, 0.45)' }}>
                Founded in 2010, Fundamentum emerged from a singular vision: to redefine luxury real estate 
                not as a transaction, but as a curatorial art form. We believe that the spaces we inhabit shape 
                the lives we lead.
              </p>
              <p className="font-dm font-light text-[17px] leading-[1.8] story-text" style={{ color: 'rgba(255, 255, 255, 0.45)' }}>
                Every property in our collection is selected with the precision of a museum curator choosing 
                a masterpiece. We look beyond square footage and location—we seek soul, story, and architectural 
                significance.
              </p>
            </div>

            {/* Right */}
            <div className="story-text space-y-0 border border-white/10">
              {["Bespoke Client Matching", "Architectural Curation", "Discretion & Privacy", "Lifetime Concierge"].map((item, i) => (
                <div key={i} className="flex items-center gap-8 px-10 py-10 border-b border-white/10 last:border-b-0 hover:bg-[#f97316]/5 hover:border-[#f97316] transition-all duration-500 group">
                  <span className="font-bebas text-[40px] leading-none text-[#f97316] opacity-30 group-hover:opacity-100 transition-opacity duration-300 w-10">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-bebas text-[36px] leading-none group-hover:text-[#f97316] transition-colors duration-300">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="values-section min-h-screen py-40 px-10 md:px-[60px] xl:px-[80px] bg-white/[0.02] flex flex-col justify-center">
        <div className="max-w-7xl mx-auto w-full">
          <div className="text-center mb-24">
            <span className="font-dm text-[11px] uppercase tracking-[0.2em] text-[#f97316] block mb-6">WHAT DRIVES US</span>
            <h2 className="font-bebas text-[160px] leading-none" style={{ letterSpacing: '-0.01em' }}>
              CORE●VALUES
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-white/10">
            {[
              { num: "01", title: "Integrity", desc: "Every promise kept, every detail honored. Our reputation is built on unwavering commitment to our clients' trust." },
              { num: "02", title: "Artistry", desc: "Architecture as the highest form of expression. We celebrate design that moves the soul and stands the test of time." },
              { num: "03", title: "Legacy", desc: "Building homes that transcend generations. Each property is selected to become part of your family's story." }
            ].map((value, i) => (
              <div key={i} className="value-card border border-white/10 p-16 hover:bg-[#f97316]/5 hover:border-[#f97316] transition-all duration-500 group">
                <div className="font-bebas text-[56px] leading-none text-[#f97316] mb-6 opacity-30 group-hover:opacity-100 transition-opacity duration-500">{value.num}</div>
                <h3 className="font-bebas text-[64px] mb-8 leading-none group-hover:text-[#f97316] transition-colors duration-300">{value.title}</h3>
                <p className="font-dm font-light text-[17px] leading-[1.8]" style={{ color: 'rgba(255, 255, 255, 0.45)' }}>
                  {value.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones Timeline */}
      <section className="milestones-section min-h-screen py-40 px-10 md:px-[60px] xl:px-[80px] flex flex-col justify-center">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
            {/* Left: sticky heading */}
            <div className="lg:sticky lg:top-40">
              <span className="font-dm text-[11px] uppercase tracking-[0.2em] text-[#f97316] block mb-6">TIMELINE</span>
              <h2 className="font-bebas text-[120px] leading-none mb-8" style={{ letterSpacing: '-0.01em' }}>
                OUR●JOURNEY
              </h2>
              <p className="font-dm font-light text-[17px] leading-[1.8] max-w-[380px]" style={{ color: 'rgba(255, 255, 255, 0.45)' }}>
                Over a decade of redefining luxury real estate across the world's most prestigious markets.
              </p>
            </div>

            {/* Right: timeline items */}
            <div className="border border-white/10">
              {[
                { year: "2010", title: "Foundation", desc: "Fundamentum established in Mayfair, London with a vision to redefine luxury real estate." },
                { year: "2013", title: "International Expansion", desc: "Opened offices in Monaco, New York, and Dubai, bringing our curatorial approach to global markets." },
                { year: "2016", title: "100th Property", desc: "Celebrated our 100th curated property sale, marking a milestone in architectural excellence." },
                { year: "2019", title: "Private Members Club", desc: "Launched exclusive membership program for ultra-high-net-worth individuals seeking discretion." },
                { year: "2024", title: "Industry Recognition", desc: "Named 'Most Prestigious Real Estate Firm' by Luxury Property Magazine for the third consecutive year." }
              ].map((milestone, i) => (
                <div key={i} className="milestone-item flex gap-10 items-start p-10 border-b border-white/10 last:border-b-0 hover:bg-[#f97316]/5 transition-all duration-500 group">
                  <div className="font-bebas text-[56px] leading-none text-[#f97316] flex-shrink-0 w-28 opacity-50 group-hover:opacity-100 transition-opacity duration-300">{milestone.year}</div>
                  <div className="flex-1 pt-1">
                    <h3 className="font-bebas text-[40px] mb-3 leading-none group-hover:text-[#f97316] transition-colors duration-300">{milestone.title}</h3>
                    <p className="font-dm font-light text-[17px] leading-[1.8]" style={{ color: 'rgba(255, 255, 255, 0.45)' }}>
                      {milestone.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
