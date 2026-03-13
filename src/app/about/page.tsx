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

      gsap.from(".story-text", {
        scrollTrigger: {
          trigger: ".story-text",
          start: "top 80%",
        },
        opacity: 0,
        y: 50,
        stagger: 0.2,
        duration: 1.5,
      });

      gsap.from(".value-card", {
        scrollTrigger: {
          trigger: ".values-section",
          start: "top 70%",
        },
        opacity: 0,
        y: 60,
        stagger: 0.2,
        duration: 1.2,
      });

      gsap.from(".milestone-item", {
        scrollTrigger: {
          trigger: ".milestones-section",
          start: "top 70%",
        },
        opacity: 0,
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
        <div className="max-w-7xl mx-auto px-10 grid grid-cols-1 md:grid-cols-2 gap-20">
          <div>
            <h2 className="font-bebas text-[72px] mb-10 story-text leading-none">
              A LEGACY OF EXCELLENCE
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
          <div className="story-text">
            <div className="border-l border-white/10 pl-10">
              <h3 className="font-dm text-[11px] uppercase tracking-[0.2em] mb-6 text-[#f97316]">OUR APPROACH</h3>
              <ul className="space-y-6">
                {["Bespoke Client Matching", "Architectural Curation", "Discretion & Privacy", "Lifetime Concierge"].map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <span className="w-2 h-2 bg-[#f97316] rounded-full mt-2" />
                    <span className="font-dm font-light text-[17px] leading-[1.8]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="values-section py-32 px-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="font-bebas text-[140px] leading-none" style={{ letterSpacing: '-0.01em' }}>
              CORE●VALUES
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {[
              { title: "Integrity", desc: "Every promise kept, every detail honored. Our reputation is built on unwavering commitment to our clients' trust." },
              { title: "Artistry", desc: "Architecture as the highest form of expression. We celebrate design that moves the soul and stands the test of time." },
              { title: "Legacy", desc: "Building homes that transcend generations. Each property is selected to become part of your family's story." }
            ].map((value, i) => (
              <div key={i} className="value-card border border-white/10 p-12 hover:border-[#f97316] transition-colors duration-500">
                <h3 className="font-bebas text-[48px] mb-6 leading-none">{value.title}</h3>
                <p className="font-dm font-light text-[17px] leading-[1.8]" style={{ color: 'rgba(255, 255, 255, 0.45)' }}>
                  {value.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones Timeline */}
      <section className="milestones-section py-32 px-10 bg-white/[0.02]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-20">
            <div className="inline-block mb-6">
              <span className="font-dm text-[11px] uppercase tracking-[0.2em] text-[#f97316]">TIMELINE</span>
            </div>
            <h2 className="font-bebas text-[140px] leading-none" style={{ letterSpacing: '-0.01em' }}>
              OUR●JOURNEY
            </h2>
          </div>

          <div className="space-y-16">
            {[
              { year: "2010", title: "Foundation", desc: "Fundamentum established in Mayfair, London with a vision to redefine luxury real estate." },
              { year: "2013", title: "International Expansion", desc: "Opened offices in Monaco, New York, and Dubai, bringing our curatorial approach to global markets." },
              { year: "2016", title: "100th Property", desc: "Celebrated our 100th curated property sale, marking a milestone in architectural excellence." },
              { year: "2019", title: "Private Members Club", desc: "Launched exclusive membership program for ultra-high-net-worth individuals seeking discretion." },
              { year: "2024", title: "Industry Recognition", desc: "Named 'Most Prestigious Real Estate Firm' by Luxury Property Magazine for the third consecutive year." }
            ].map((milestone, i) => (
              <div key={i} className="milestone-item flex gap-12 items-start">
                <div className="font-bebas text-[72px] leading-none text-[#f97316] flex-shrink-0 w-32">{milestone.year}</div>
                <div className="border-l border-white/10 pl-12 flex-1">
                  <h3 className="font-bebas text-[36px] mb-4 leading-none">{milestone.title}</h3>
                  <p className="font-dm font-light text-[17px] leading-[1.8]" style={{ color: 'rgba(255, 255, 255, 0.45)' }}>
                    {milestone.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
