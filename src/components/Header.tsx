"use client";

import Link from "next/link";
import { useState } from "react";

const navItems = [
  { label: "Studio", href: "/" },
  { label: "Servizi", href: "/servizi" },
  { label: "Articoli", href: "/articoli" },
  { label: "Contatti", href: "/contatti" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm">
      <div className="max-w-[1500px] mx-auto px-[6vw] md:px-[4vw] flex items-center justify-between h-20 md:h-24">
        <Link href="/" className="text-base md:text-xl font-serif font-bold tracking-[0.2em] uppercase text-foreground">
          Studio <span className="text-muted mx-0.5">·</span> Miolla
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="underline-hover text-sm tracking-wide uppercase text-muted hover:text-foreground transition-colors duration-300"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Mobile burger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col justify-center gap-1.5 w-8 h-8"
          aria-label="Menu"
        >
          <span
            className={`block h-[1.5px] w-full bg-foreground transition-all duration-300 ${
              menuOpen ? "rotate-45 translate-y-[4.5px]" : ""
            }`}
          />
          <span
            className={`block h-[1.5px] w-full bg-foreground transition-all duration-300 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-[1.5px] w-full bg-foreground transition-all duration-300 ${
              menuOpen ? "-rotate-45 -translate-y-[4.5px]" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
          menuOpen ? "max-h-80" : "max-h-0"
        }`}
      >
        <nav className="px-[6vw] pb-8 flex flex-col gap-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="text-2xl font-serif font-bold text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
