"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Footer from "@/components/Footer";
import MenuButton from "@/components/MenuButton";

gsap.registerPlugin(ScrollTrigger);

export default function ServicesPage() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".service-card", {
        scrollTrigger: { trigger: ".services-grid", start: "top 70%" },
        opacity: 0,
        y: 60,
        stagger: 0.15,
        duration: 1,
      });

      gsap.from(".process-step", {
        scrollTrigger: { trigger: ".process-section", start: "top 70%" },
        opacity: 0,
        x: -40,
        stagger: 0.2,
        duration: 1,
      });

      gsap.from(".benefit-card", {
        scrollTrigger: { trigger: ".benefits-section", start: "top 70%" },
        opacity: 0,
        scale: 0.9,
        stagger: 0.15,
        duration: 1,
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <MenuButton />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2070&auto=format&fit=crop"
            alt="Services"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[#0a0a0a]" />
        </div>
        
        <div className="relative z-10 text-center px-10">
          <h1 className="font-bebas text-white text-[180px] leading-[0.9] mb-6" style={{ letterSpacing: '-0.01em' }}>
            SERVICES
          </h1>
          <p className="italic text-[16px] mb-8" style={{ color: 'rgba(255, 255, 255, 0.5)' }}>
            "comprehensive solutions for luxury living"
          </p>
          <p className="font-dm font-light text-[17px] max-w-[600px] mx-auto leading-[1.8]" style={{ color: 'rgba(255, 255, 255, 0.6)' }}>
            From acquisition to management, we provide end-to-end services that redefine luxury real estate.
          </p>
        </div>

        <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/50 rounded-full mt-2" />
          </div>
        </div>
      </section>

      {/* Core Services */}
      <section className="py-32 px-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="font-bebas text-[140px] leading-none mb-6" style={{ letterSpacing: '-0.01em' }}>
              CORE●SERVICES
            </h2>
            <p className="font-dm font-light text-[17px] max-w-[600px] mx-auto leading-[1.8]" style={{ color: 'rgba(255, 255, 255, 0.45)' }}>
              Tailored solutions for every aspect of luxury real estate
            </p>
          </div>

          <div className="services-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {[
              {
                title: "Property Acquisition",
                desc: "Expert guidance in finding and securing your dream property with exclusive access to off-market listings."
              },
              {
                title: "Property Management",
                desc: "Comprehensive management services ensuring your investment is maintained to the highest standards."
              },
              {
                title: "Investment Advisory",
                desc: "Strategic insights and market analysis to maximize your real estate investment returns."
              },
              {
                title: "Relocation Services",
                desc: "Seamless transition assistance for individuals and families moving to new locations."
              },
              {
                title: "Legal & Compliance",
                desc: "Expert legal support ensuring all transactions are secure, compliant, and transparent."
              },
              {
                title: "Concierge Services",
                desc: "24/7 dedicated support for all your property-related needs and lifestyle requirements."
              }
            ].map((service, i) => (
              <div key={i} className="service-card border border-white/10 p-10 hover:border-[#f97316] transition-colors duration-500 group">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center mb-6 group-hover:border-[#f97316] transition-colors duration-500">
                  <div className="w-3 h-3 bg-[#f97316] rounded-full" />
                </div>
                <h3 className="font-bebas text-[32px] mb-4 leading-none">{service.title}</h3>
                <p className="font-dm font-light text-[17px] leading-[1.8]" style={{ color: 'rgba(255, 255, 255, 0.45)' }}>
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="process-section py-32 px-10 bg-white/[0.02]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-20">
            <div className="inline-block mb-6">
              <span className="font-dm text-[11px] uppercase tracking-[0.2em] text-[#f97316]">METHODOLOGY</span>
            </div>
            <h2 className="font-bebas text-[140px] leading-none" style={{ letterSpacing: '-0.01em' }}>
              OUR●PROCESS
            </h2>
          </div>

          <div className="space-y-16">
            {[
              {
                step: "01",
                title: "Initial Consultation",
                desc: "We begin with an in-depth conversation to understand your vision, requirements, and investment goals."
              },
              {
                step: "02",
                title: "Property Curation",
                desc: "Our team curates a selection of properties that align perfectly with your criteria and lifestyle."
              },
              {
                step: "03",
                title: "Site Visits & Analysis",
                desc: "Guided tours of selected properties with detailed analysis of features, potential, and market value."
              },
              {
                step: "04",
                title: "Negotiation & Closing",
                desc: "Expert negotiation to secure the best terms, followed by seamless transaction management."
              },
              {
                step: "05",
                title: "Post-Purchase Support",
                desc: "Ongoing support including property management, maintenance coordination, and lifestyle services."
              }
            ].map((process, i) => (
              <div key={i} className="process-step flex gap-12 items-start border-l border-white/10 pl-12">
                <div className="font-bebas text-[72px] leading-none text-[#f97316] flex-shrink-0 w-32">{process.step}</div>
                <div className="flex-1">
                  <h3 className="font-bebas text-[36px] mb-4 leading-none">{process.title}</h3>
                  <p className="font-dm font-light text-[17px] leading-[1.8]" style={{ color: 'rgba(255, 255, 255, 0.45)' }}>
                    {process.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits-section py-32 px-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="font-bebas text-[140px] leading-none mb-6" style={{ letterSpacing: '-0.01em' }}>
              WHY●CHOOSE●US
            </h2>
            <p className="font-dm font-light text-[17px] max-w-[600px] mx-auto leading-[1.8]" style={{ color: 'rgba(255, 255, 255, 0.45)' }}>
              Experience the difference of working with true professionals
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {[
              {
                title: "Exclusive Access",
                desc: "First access to off-market properties and exclusive listings not available to the general public."
              },
              {
                title: "Expert Network",
                desc: "Connections with top architects, designers, contractors, and legal professionals in the industry."
              },
              {
                title: "Market Intelligence",
                desc: "Real-time market data and insights to make informed decisions and maximize investment returns."
              },
              {
                title: "Personalized Service",
                desc: "Dedicated team focused solely on your needs with 24/7 availability and white-glove service."
              }
            ].map((benefit, i) => (
              <div key={i} className="benefit-card border border-white/10 p-12 hover:border-[#f97316] transition-colors duration-500">
                <h3 className="font-bebas text-[48px] mb-6 leading-none">{benefit.title}</h3>
                <p className="font-dm font-light text-[17px] leading-[1.8]" style={{ color: 'rgba(255, 255, 255, 0.45)' }}>
                  {benefit.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
