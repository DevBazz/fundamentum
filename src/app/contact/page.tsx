"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Footer from "@/components/Footer";
import MenuButton from "@/components/MenuButton";

gsap.registerPlugin(ScrollTrigger);

export default function ContactPage() {
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-item", {
        scrollTrigger: {
          trigger: ".contact-grid",
          start: "top 70%",
        },
        opacity: 0,
        y: 40,
        stagger: 0.15,
        duration: 1,
      });

      gsap.from(".form-field", {
        scrollTrigger: {
          trigger: formRef.current,
          start: "top 70%",
        },
        opacity: 0,
        x: -30,
        stagger: 0.1,
        duration: 0.8,
      });

      gsap.from(".faq-item", {
        scrollTrigger: {
          trigger: ".faq-section",
          start: "top 70%",
        },
        opacity: 0,
        y: 40,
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
            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop"
            alt="Contact"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[#0a0a0a]" />
        </div>
        
        <div className="relative z-10 text-center px-10">
          <h1 className="font-bebas text-white text-[180px] leading-[0.9] mb-6" style={{ letterSpacing: '-0.01em' }}>
            CONNECT
          </h1>
          <p className="italic text-[16px] mb-8" style={{ color: 'rgba(255, 255, 255, 0.5)' }}>
            "begin your journey with us"
          </p>
          <p className="font-dm font-light text-[17px] max-w-[600px] mx-auto leading-[1.8]" style={{ color: 'rgba(255, 255, 255, 0.6)' }}>
            Every great acquisition begins with a conversation. Reach out to our team of curators.
          </p>
        </div>

        <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/50 rounded-full mt-2" />
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-32 px-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Contact Info */}
            <div className="contact-grid space-y-12">
              <div className="contact-item">
                <h3 className="font-dm text-[11px] uppercase tracking-[0.2em] mb-4 text-[#f97316]">PHONE</h3>
                <p className="font-bebas text-[32px] leading-none mb-2">+44 20 7123 4567</p>
                <p className="font-dm font-light text-[17px] leading-[1.8]" style={{ color: 'rgba(255, 255, 255, 0.45)' }}>
                  24-hour concierge available
                </p>
              </div>

              <div className="contact-item">
                <h3 className="font-dm text-[11px] uppercase tracking-[0.2em] mb-4 text-[#f97316]">EMAIL</h3>
                <p className="font-bebas text-[32px] leading-none mb-2">info@fundamentum.com</p>
                <p className="font-dm font-light text-[17px] leading-[1.8]" style={{ color: 'rgba(255, 255, 255, 0.45)' }}>
                  Response within 2 hours
                </p>
              </div>

              <div className="contact-item">
                <h3 className="font-dm text-[11px] uppercase tracking-[0.2em] mb-4 text-[#f97316]">HEADQUARTERS</h3>
                <p className="font-bebas text-[32px] leading-none">114 Mount Street</p>
                <p className="font-bebas text-[32px] leading-none mb-2">Mayfair, London W1K 3NH</p>
                <p className="font-dm font-light text-[17px] leading-[1.8]" style={{ color: 'rgba(255, 255, 255, 0.45)' }}>
                  By appointment only
                </p>
              </div>

              <div className="contact-item border-t border-white/10 pt-12">
                <h3 className="font-dm text-[11px] uppercase tracking-[0.2em] mb-6 text-[#f97316]">OFFICE HOURS</h3>
                <div className="space-y-2 font-dm font-light text-[17px] leading-[1.8]" style={{ color: 'rgba(255, 255, 255, 0.45)' }}>
                  <p>Monday - Friday: 9:00 AM - 8:00 PM</p>
                  <p>Saturday: 10:00 AM - 6:00 PM</p>
                  <p>Sunday: By Appointment</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <form ref={formRef} className="space-y-8">
              <div className="form-field">
                <label className="font-dm text-[11px] uppercase tracking-[0.2em] block mb-3">FULL NAME</label>
                <input
                  type="text"
                  className="w-full bg-transparent border-b border-white/10 py-4 font-dm font-light text-[17px] focus:border-[#f97316] outline-none transition-colors"
                  placeholder="Enter your name"
                />
              </div>

              <div className="form-field">
                <label className="font-dm text-[11px] uppercase tracking-[0.2em] block mb-3">EMAIL ADDRESS</label>
                <input
                  type="email"
                  className="w-full bg-transparent border-b border-white/10 py-4 font-dm font-light text-[17px] focus:border-[#f97316] outline-none transition-colors"
                  placeholder="your@email.com"
                />
              </div>

              <div className="form-field">
                <label className="font-dm text-[11px] uppercase tracking-[0.2em] block mb-3">PHONE NUMBER</label>
                <input
                  type="tel"
                  className="w-full bg-transparent border-b border-white/10 py-4 font-dm font-light text-[17px] focus:border-[#f97316] outline-none transition-colors"
                  placeholder="+44 20 xxxx xxxx"
                />
              </div>

              <div className="form-field">
                <label className="font-dm text-[11px] uppercase tracking-[0.2em] block mb-3">INTEREST</label>
                <select className="w-full bg-transparent border-b border-white/10 py-4 font-dm font-light text-[17px] focus:border-[#f97316] outline-none transition-colors">
                  <option value="" className="bg-[#0a0a0a]">Select your interest</option>
                  <option value="buying" className="bg-[#0a0a0a]">Buying a Property</option>
                  <option value="selling" className="bg-[#0a0a0a]">Selling a Property</option>
                  <option value="consultation" className="bg-[#0a0a0a]">Private Consultation</option>
                  <option value="membership" className="bg-[#0a0a0a]">Membership Inquiry</option>
                </select>
              </div>

              <div className="form-field">
                <label className="font-dm text-[11px] uppercase tracking-[0.2em] block mb-3">MESSAGE</label>
                <textarea
                  rows={5}
                  className="w-full bg-transparent border border-white/10 p-4 font-dm font-light text-[17px] focus:border-[#f97316] outline-none transition-colors resize-none"
                  placeholder="Tell us about your vision..."
                />
              </div>

              <button type="submit" className="form-field px-7 py-4 rounded-full text-white text-[14px] border transition hover:bg-white/10" style={{ background: 'rgba(255, 255, 255, 0.1)', borderColor: 'rgba(255, 255, 255, 0.2)' }}>
                Send Inquiry →
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="px-10 mb-32">
        <div className="max-w-7xl mx-auto">
          <div className="relative h-[60vh] overflow-hidden grayscale">
            <div className="absolute inset-0 bg-black/40 z-10 flex items-center justify-center">
              <div className="text-center">
                <h3 className="font-bebas text-[48px] mb-4 leading-none">Visit Our Showroom</h3>
                <p className="font-dm text-[11px] uppercase tracking-[0.2em]">114 MOUNT STREET, MAYFAIR</p>
              </div>
            </div>
            <img
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop"
              alt="Mayfair Location"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section py-32 px-10 bg-white/[0.02]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="font-bebas text-[140px] leading-none" style={{ letterSpacing: '-0.01em' }}>
              FAQ
            </h2>
          </div>

          <div className="space-y-12">
            {[
              {
                q: "What makes Fundamentum different?",
                a: "We approach real estate as a curatorial art form, selecting only properties with architectural significance and soul. Our bespoke matching process ensures you find not just a house, but a home that resonates with your vision."
              },
              {
                q: "How long does the property search process take?",
                a: "Every client journey is unique. Some find their perfect property within weeks, while others prefer a more considered approach over several months. We never rush the process—excellence takes time."
              },
              {
                q: "Do you offer property management services?",
                a: "Yes, our lifetime concierge service includes comprehensive property management, from maintenance coordination to rental management for investment properties."
              },
              {
                q: "What is your fee structure?",
                a: "Our fees are transparent and competitive. We'll discuss our commission structure during your initial consultation, tailored to your specific requirements and property type."
              }
            ].map((faq, i) => (
              <div key={i} className="faq-item border-b border-white/10 pb-12">
                <h3 className="font-bebas text-[28px] mb-4 leading-none">{faq.q}</h3>
                <p className="font-dm font-light text-[17px] leading-[1.8]" style={{ color: 'rgba(255, 255, 255, 0.45)' }}>
                  {faq.a}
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
