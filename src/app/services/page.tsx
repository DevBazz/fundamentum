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
      gsap.set(".service-card", { autoAlpha: 1, y: 0 });
      gsap.from(".service-card", {
        scrollTrigger: { trigger: ".services-grid", start: "top 80%" },
        autoAlpha: 0,
        y: 60,
        stagger: 0.15,
        duration: 1,
      });

      gsap.set(".process-step", { autoAlpha: 1, x: 0 });
      gsap.from(".process-step", {
        scrollTrigger: { trigger: ".process-section", start: "top 80%" },
        autoAlpha: 0,
        x: -40,
        stagger: 0.2,
        duration: 1,
      });

      gsap.set(".benefit-card", { autoAlpha: 1, scale: 1 });
      gsap.from(".benefit-card", {
        scrollTrigger: { trigger: ".benefits-section", start: "top 80%" },
        autoAlpha: 0,
        scale: 0.95,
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
      <section className="min-h-screen py-40 px-10 md:px-[60px] xl:px-[80px] flex flex-col justify-center">
        <div className="max-w-7xl mx-auto w-full">
          <div className="text-center mb-24">
            <span className="font-dm text-[11px] uppercase tracking-[0.2em] text-[#f97316] block mb-6">WHAT WE OFFER</span>
            <h2 className="font-bebas text-[160px] leading-none mb-8" style={{ letterSpacing: '-0.01em' }}>
              CORE●SERVICES
            </h2>
            <p className="font-dm font-light text-[17px] max-w-[600px] mx-auto leading-[1.8]" style={{ color: 'rgba(255, 255, 255, 0.45)' }}>
              Tailored solutions for every aspect of luxury real estate
            </p>
          </div>

          <div className="services-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border border-white/10">
            {[
              { num: "01", title: "Property Acquisition", desc: "Expert guidance in finding and securing your dream property with exclusive access to off-market listings." },
              { num: "02", title: "Property Management", desc: "Comprehensive management services ensuring your investment is maintained to the highest standards." },
              { num: "03", title: "Investment Advisory", desc: "Strategic insights and market analysis to maximize your real estate investment returns." },
              { num: "04", title: "Relocation Services", desc: "Seamless transition assistance for individuals and families moving to new locations worldwide." },
              { num: "05", title: "Legal & Compliance", desc: "Expert legal support ensuring all transactions are secure, compliant, and fully transparent." },
              { num: "06", title: "Concierge Services", desc: "24/7 dedicated support for all your property-related needs and lifestyle requirements." }
            ].map((service, i) => (
              <div key={i} className="service-card border border-white/10 p-12 hover:bg-[#f97316]/5 hover:border-[#f97316] transition-all duration-500 group">
                <div className="font-bebas text-[56px] leading-none text-[#f97316] mb-6 opacity-40 group-hover:opacity-100 transition-opacity duration-500">{service.num}</div>
                <h3 className="font-bebas text-[36px] mb-5 leading-none group-hover:text-[#f97316] transition-colors duration-300">{service.title}</h3>
                <p className="font-dm font-light text-[17px] leading-[1.8]" style={{ color: 'rgba(255, 255, 255, 0.45)' }}>
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="process-section min-h-screen py-40 px-10 md:px-[60px] xl:px-[80px] bg-white/[0.02] flex flex-col justify-center">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
            {/* Left: sticky heading */}
            <div className="lg:sticky lg:top-40">
              <span className="font-dm text-[11px] uppercase tracking-[0.2em] text-[#f97316] block mb-6">METHODOLOGY</span>
              <h2 className="font-bebas text-[120px] leading-none mb-8" style={{ letterSpacing: '-0.01em' }}>
                OUR●PROCESS
              </h2>
              <p className="font-dm font-light text-[17px] leading-[1.8] max-w-[420px]" style={{ color: 'rgba(255, 255, 255, 0.45)' }}>
                A refined five-step methodology built on decades of experience in luxury real estate.
              </p>
            </div>

            {/* Right: steps */}
            <div className="space-y-0 border border-white/10">
              {[
                { step: "01", title: "Initial Consultation", desc: "We begin with an in-depth conversation to understand your vision, requirements, and investment goals." },
                { step: "02", title: "Property Curation", desc: "Our team curates a selection of properties that align perfectly with your criteria and lifestyle." },
                { step: "03", title: "Site Visits & Analysis", desc: "Guided tours of selected properties with detailed analysis of features, potential, and market value." },
                { step: "04", title: "Negotiation & Closing", desc: "Expert negotiation to secure the best terms, followed by seamless transaction management." },
                { step: "05", title: "Post-Purchase Support", desc: "Ongoing support including property management, maintenance coordination, and lifestyle services." }
              ].map((process, i) => (
                <div key={i} className="process-step flex gap-10 items-start p-10 border-b border-white/10 last:border-b-0 hover:bg-[#f97316]/5 transition-all duration-500 group">
                  <div className="font-bebas text-[64px] leading-none text-[#f97316] flex-shrink-0 w-24 opacity-50 group-hover:opacity-100 transition-opacity duration-300">{process.step}</div>
                  <div className="flex-1 pt-2">
                    <h3 className="font-bebas text-[40px] mb-3 leading-none group-hover:text-[#f97316] transition-colors duration-300">{process.title}</h3>
                    <p className="font-dm font-light text-[17px] leading-[1.8]" style={{ color: 'rgba(255, 255, 255, 0.45)' }}>
                      {process.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits-section min-h-screen py-40 px-10 md:px-[60px] xl:px-[80px] flex flex-col justify-center">
        <div className="max-w-7xl mx-auto w-full">
          <div className="text-center mb-24">
            <span className="font-dm text-[11px] uppercase tracking-[0.2em] text-[#f97316] block mb-6">THE DIFFERENCE</span>
            <h2 className="font-bebas text-[130px] leading-none mb-8" style={{ letterSpacing: '-0.01em' }}>
              WHY●CHOOSE●US
            </h2>
            <p className="font-dm font-light text-[17px] max-w-[600px] mx-auto leading-[1.8]" style={{ color: 'rgba(255, 255, 255, 0.45)' }}>
              Experience the difference of working with true professionals
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border border-white/10">
            {[
              {
                num: "01",
                title: "Exclusive Access",
                desc: "First access to off-market properties and exclusive listings not available to the general public."
              },
              {
                num: "02",
                title: "Expert Network",
                desc: "Connections with top architects, designers, contractors, and legal professionals in the industry."
              },
              {
                num: "03",
                title: "Market Intelligence",
                desc: "Real-time market data and insights to make informed decisions and maximize investment returns."
              },
              {
                num: "04",
                title: "Personalized Service",
                desc: "Dedicated team focused solely on your needs with 24/7 availability and white-glove service."
              }
            ].map((benefit, i) => (
              <div key={i} className="benefit-card border border-white/10 p-16 hover:bg-[#f97316]/5 hover:border-[#f97316] transition-all duration-500 group">
                <div className="font-bebas text-[56px] leading-none text-[#f97316] mb-6 opacity-30 group-hover:opacity-100 transition-opacity duration-500">{benefit.num}</div>
                <h3 className="font-bebas text-[56px] mb-6 leading-none group-hover:text-[#f97316] transition-colors duration-300">{benefit.title}</h3>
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
