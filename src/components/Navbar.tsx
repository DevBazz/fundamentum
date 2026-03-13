"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 px-10 py-8 flex justify-between items-center mix-blend-difference">
        <div className="flex-1 hidden md:flex gap-8">
          <Link href="/properties" className="uppercase text-xs tracking-[0.2em] font-[family-name:var(--font-inter)] hover:opacity-70 transition-opacity">
            PROPERTIES
          </Link>
          <Link href="/about" className="uppercase text-xs tracking-[0.2em] font-[family-name:var(--font-inter)] hover:opacity-70 transition-opacity">
            ABOUT
          </Link>
          <Link href="/team" className="uppercase text-xs tracking-[0.2em] font-[family-name:var(--font-inter)] hover:opacity-70 transition-opacity">
            TEAM
          </Link>
        </div>
        
        <div className="flex-1 text-center">
          <Link href="/" className="text-2xl font-[family-name:var(--font-cormorant)] tracking-widest font-light hover:italic transition-all">
            FUNDAMENTUM
          </Link>
        </div>

        <div className="flex-1 text-right hidden md:block">
          <Link href="/contact" className="uppercase text-xs tracking-[0.2em] font-[family-name:var(--font-inter)] hover:opacity-70 transition-opacity">
            ENQUIRE
          </Link>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white z-50"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {isOpen && (
        <div className="fixed inset-0 bg-[#090807] z-40 flex items-center justify-center md:hidden">
          <div className="flex flex-col gap-8 text-center">
            <Link
              href="/properties"
              onClick={() => setIsOpen(false)}
              className="text-4xl font-[family-name:var(--font-cormorant)] hover:italic transition-all"
            >
              Properties
            </Link>
            <Link
              href="/about"
              onClick={() => setIsOpen(false)}
              className="text-4xl font-[family-name:var(--font-cormorant)] hover:italic transition-all"
            >
              About
            </Link>
            <Link
              href="/team"
              onClick={() => setIsOpen(false)}
              className="text-4xl font-[family-name:var(--font-cormorant)] hover:italic transition-all"
            >
              Team
            </Link>
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="text-4xl font-[family-name:var(--font-cormorant)] hover:italic transition-all gradient-text"
            >
              Enquire
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
