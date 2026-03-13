"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".ghost-heading", {
        scrollTrigger: {
          trigger: ".ghost-heading",
          start: "top 90%",
        },
        opacity: 0,
        x: -100,
        duration: 2,
        ease: "power2.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-40 relative min-h-screen flex items-center overflow-hidden">
      {/* Ghost Heading */}
      <h2 className="absolute top-1/2 left-0 -translate-y-1/2 text-[20vw] font-serif opacity-[0.03] pointer-events-none whitespace-nowrap ghost-heading">
        Real Stories
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center z-10 w-full">
        <div className="flex flex-col">
          <div className="flex gap-1 mb-8">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
            ))}
          </div>
          
          <blockquote className="pull-quote font-serif italic mb-12">
            "They didn't just find us a house. They identified the architectural frequency we were searching for and matched it with surgical precision."
          </blockquote>
          
          <div className="flex items-center gap-10">
            <div>
              <p className="nav-label text-[10px] opacity-40">CLIENT</p>
              <p className="font-serif text-2xl">Julian & Clara Vane</p>
            </div>
            
            <div className="flex gap-4">
              <button className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors">
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors">
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="relative h-[80vh] w-full overflow-hidden grayscale brightness-75">
          <img
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop"
            alt="Client Portrait"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
