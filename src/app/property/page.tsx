"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Bed, Bath, Maximize, MapPin, Calendar, Award } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

gsap.registerPlugin(ScrollTrigger);

const propertyImages = [
  "https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600607687644-c7171b42498f?q=80&w=2070&auto=format&fit=crop"
];

const features = [
  "Private Rooftop Terrace",
  "Temperature-Controlled Wine Cellar",
  "Dedicated Concierge Floor",
  "Private Art Gallery Wing",
  "Spa Suite with Sauna",
  "Smart Home Integration",
  "Panic Room",
  "Private Elevator Access",
  "Chef's Kitchen",
  "Home Theater",
  "Infinity Pool",
  "Underground Parking (4 cars)"
];

export default function PropertyDetailPage() {
  const [activeImage, setActiveImage] = useState(0);
  const galleryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".property-hero-img", {
        scrollTrigger: {
          trigger: ".property-hero",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
        y: 200,
        scale: 1.1,
      });

      gsap.from(".spec-item", {
        scrollTrigger: {
          trigger: ".specs-grid",
          start: "top 70%",
        },
        opacity: 0,
        y: 40,
        stagger: 0.1,
        duration: 1,
      });

      gsap.from(".feature-item", {
        scrollTrigger: {
          trigger: ".features-list",
          start: "top 70%",
        },
        opacity: 0,
        x: -30,
        stagger: 0.05,
        duration: 0.8,
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <main className="min-h-screen pt-32">
      <Navbar />
      
      {/* Hero */}
      <section className="property-hero relative h-screen overflow-hidden mb-20">
        <div className="absolute inset-0 property-hero-img">
          <div className="absolute inset-0 bg-black/40 z-10" />
          <img
            src={propertyImages[activeImage]}
            alt="The Obsidian Penthouse"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-20 h-full flex items-end p-20">
          <div>
            <span className="nav-label text-[#e8973a] mb-4 block">AVAILABLE NOW</span>
            <h1 className="text-7xl md:text-9xl font-serif italic mb-6">
              The Obsidian Penthouse
            </h1>
            <p className="text-2xl font-serif flex items-center gap-3">
              <MapPin className="w-5 h-5" />
              Mayfair, London W1K 3NH
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Thumbnails */}
      <section className="px-10 mb-20">
        <div ref={galleryRef} className="grid grid-cols-4 gap-6 max-w-7xl mx-auto">
          {propertyImages.map((img, i) => (
            <div
              key={i}
              onClick={() => setActiveImage(i)}
              className={`aspect-video overflow-hidden cursor-pointer transition-all duration-500 ${
                activeImage === i ? "ring-2 ring-[#e8973a]" : "grayscale opacity-60 hover:opacity-100"
              }`}
            >
              <img src={img} alt={`View ${i + 1}`} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </section>

      {/* Specs */}
      <section className="px-10 py-20 border-y border-white/10">
        <div className="specs-grid grid grid-cols-2 md:grid-cols-4 gap-12 max-w-7xl mx-auto">
          <div className="spec-item text-center">
            <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center mx-auto mb-4">
              <Bed className="w-7 h-7 text-[#e8973a]" />
            </div>
            <p className="text-4xl font-serif mb-2">5</p>
            <p className="nav-label text-[10px] opacity-60">BEDROOMS</p>
          </div>
          <div className="spec-item text-center">
            <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center mx-auto mb-4">
              <Bath className="w-7 h-7 text-[#e8973a]" />
            </div>
            <p className="text-4xl font-serif mb-2">6</p>
            <p className="nav-label text-[10px] opacity-60">BATHROOMS</p>
          </div>
          <div className="spec-item text-center">
            <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center mx-auto mb-4">
              <Maximize className="w-7 h-7 text-[#e8973a]" />
            </div>
            <p className="text-4xl font-serif mb-2">8,200</p>
            <p className="nav-label text-[10px] opacity-60">SQUARE FEET</p>
          </div>
          <div className="spec-item text-center">
            <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center mx-auto mb-4">
              <Award className="w-7 h-7 text-[#e8973a]" />
            </div>
            <p className="text-4xl font-serif mb-2">2024</p>
            <p className="nav-label text-[10px] opacity-60">BUILT YEAR</p>
          </div>
        </div>
      </section>

      {/* Description & Features */}
      <section className="px-10 py-40">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 max-w-7xl mx-auto">
          <div>
            <h2 className="text-5xl font-serif mb-10 gradient-text italic">About This Property</h2>
            <p className="text-lg text-[rgba(245,240,234,0.45)] font-serif leading-relaxed mb-6">
              The Obsidian Penthouse represents the pinnacle of contemporary luxury living. 
              Perched atop one of Mayfair's most prestigious addresses, this architectural 
              masterpiece offers unparalleled views across London's skyline.
            </p>
            <p className="text-lg text-[rgba(245,240,234,0.45)] font-serif leading-relaxed mb-6">
              Every detail has been meticulously curated by award-winning architects and 
              interior designers. From the hand-selected Italian marble to the bespoke 
              lighting installations, this residence is a testament to uncompromising quality.
            </p>
            <p className="text-lg text-[rgba(245,240,234,0.45)] font-serif leading-relaxed mb-10">
              The property features floor-to-ceiling windows that flood the space with natural 
              light, creating an ever-changing canvas throughout the day. The open-plan living 
              areas seamlessly blend indoor and outdoor spaces, perfect for both intimate 
              gatherings and grand entertaining.
            </p>
            
            <div className="flex items-center gap-6 mb-10">
              <Calendar className="w-5 h-5 text-[#e8973a]" />
              <div>
                <p className="nav-label text-[10px] mb-1">AVAILABLE FROM</p>
                <p className="font-serif text-xl">Immediate Occupancy</p>
              </div>
            </div>

            <div className="text-5xl font-serif mb-4 gradient-text">£28,500,000</div>
            <button className="pill-cta group">
              SCHEDULE PRIVATE VIEWING
              <ArrowRight className="ml-3 w-4 h-4 transition-transform group-hover:translate-x-2" />
            </button>
          </div>

          <div>
            <h3 className="text-4xl font-serif mb-10 italic">Premium Features</h3>
            <ul className="features-list space-y-4">
              {features.map((feature, i) => (
                <li key={i} className="feature-item flex items-center gap-4 text-[rgba(245,240,234,0.7)] font-serif">
                  <span className="w-2 h-2 bg-[#e8973a] rounded-full flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="px-10 py-20 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-serif mb-10 text-center gradient-text italic">Prime Location</h2>
          <div className="relative h-[60vh] overflow-hidden grayscale mb-10">
            <img
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop"
              alt="Mayfair Location"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
            <div>
              <p className="text-3xl font-serif mb-2">5 min</p>
              <p className="nav-label text-[10px] opacity-60">TO HYDE PARK</p>
            </div>
            <div>
              <p className="text-3xl font-serif mb-2">10 min</p>
              <p className="nav-label text-[10px] opacity-60">TO BOND STREET</p>
            </div>
            <div>
              <p className="text-3xl font-serif mb-2">15 min</p>
              <p className="nav-label text-[10px] opacity-60">TO HEATHROW</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Agent */}
      <section className="px-10 py-40">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-6xl font-serif mb-10 gradient-text italic">Interested?</h2>
          <p className="text-lg text-[rgba(245,240,234,0.45)] font-serif mb-12">
            Contact our private client team for an exclusive viewing and detailed property prospectus.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="pill-cta group">
              SCHEDULE VIEWING
              <ArrowRight className="ml-3 w-4 h-4 transition-transform group-hover:translate-x-2" />
            </button>
            <button className="pill-cta group">
              DOWNLOAD BROCHURE
              <ArrowRight className="ml-3 w-4 h-4 transition-transform group-hover:translate-x-2" />
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
