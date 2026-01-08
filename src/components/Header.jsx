"use client";

import { useState } from "react";
import MobileMenu from "./MobileMenu";

export default function Header({ onBookDemo }) {
  const [open, setOpen] = useState(false);

  function handleBookDemo() {
    if (onBookDemo) {
      onBookDemo();
    } else {
      window.location.href = "/?demo=true";
    }
  }

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <a href="/" className="text-lg font-semibold text-gray-900">
          Ryze
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm text-gray-900">
          <a href="/features">Features</a>
          <a href="/pricing">Pricing</a>
          <button
            onClick={handleBookDemo}
            className="px-4 py-2 rounded-xl bg-[#F5E9A6] hover:bg-[#EEDC82] font-medium transition"
          >
            Book demo
          </button>
        </nav>

        {/* Mobile menu */}
        <button
          className="md:hidden"
          onClick={() => setOpen(true)}
        >
          ☰
        </button>
      </div>

      {open && (
        <MobileMenu
          onClose={() => setOpen(false)}
          onBookDemo={handleBookDemo}
        />
      )}
    </header>
  );
}
