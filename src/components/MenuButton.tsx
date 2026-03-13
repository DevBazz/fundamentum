"use client";

import { useState } from 'react';
import Menu from './Menu';

export default function MenuButton() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      {/* Menu Button */}
      <button
        onClick={() => setIsMenuOpen(true)}
        className="fixed top-8 right-8 z-50 w-14 h-14 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm flex flex-col items-center justify-center gap-1.5 hover:bg-white/10 transition-all duration-300 group"
      >
        <span className="w-6 h-[1.5px] bg-white transition-all duration-300 group-hover:w-7"></span>
        <span className="w-6 h-[1.5px] bg-white transition-all duration-300 group-hover:w-5"></span>
        <span className="w-6 h-[1.5px] bg-white transition-all duration-300 group-hover:w-7"></span>
      </button>

      {/* Menu Component */}
      <Menu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
}
