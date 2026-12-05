"use client";

import React, { useState } from "react";
import Link from "next/link";

interface NavbarProps {
  onOpenBooking?: (topic: string) => void;
}

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b border-white/5 bg-slateDark-900/85 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group focus:outline-none">
            <div className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-2xl bg-white shadow-gold-sm border border-champagne-500/35 group-hover:border-champagne-300 transition-all">
              {!logoError ? (
                <img
                  src="/a_clean_graphic_logo_image_on_a_transparent_backgr.png"
                  alt="Barody Consult Logo"
                  className="h-9 sm:h-11 w-auto object-contain"
                  onError={() => setLogoError(true)}
                />
              ) : (
                <div className="flex items-center gap-1.5">
                  <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-champagne-300 to-champagne-600 text-slateDark-950 font-black flex items-center justify-center text-sm">
                    b
                  </span>
                  <span className="font-extrabold text-slateDark-950 tracking-tight text-base">
                    barody
                  </span>
                </div>
              )}
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] sm:text-[11px] font-extrabold tracking-[0.25em] text-champagne-300 uppercase">
                CONSULT
              </span>
              <span className="text-[10px] text-slate-400 hidden sm:inline">
                Lagos • Nigeria
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <Link href="/#services" className="hover:text-champagne-300 transition-colors py-2">
              Services
            </Link>
            <Link href="/#portfolio" className="hover:text-champagne-300 transition-colors py-2">
              Portfolio
            </Link>
            <Link
              href="/#ai-edge"
              className="hover:text-champagne-300 transition-colors py-2 flex items-center gap-1.5"
            >
              <span>AI Edge</span>
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-champagne-400 animate-pulse" />
            </Link>
            <Link href="/#process" className="hover:text-champagne-300 transition-colors py-2">
              Process
            </Link>
            <Link href="/#contact" className="hover:text-champagne-300 transition-colors py-2">
              Contact
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            {onOpenBooking ? (
              <button
                onClick={() => onOpenBooking("General Strategy Consultation")}
                className="gold-btn px-5 py-2.5 rounded-xl text-sm font-bold tracking-wide shadow-gold-sm cursor-pointer"
              >
                Book a Consultation
              </button>
            ) : (
              <Link
                href="/#contact"
                className="gold-btn px-5 py-2.5 rounded-xl text-sm font-bold tracking-wide shadow-gold-sm"
              >
                Book a Consultation
              </Link>
            )}
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="md:hidden p-2.5 rounded-xl bg-slateDark-800/80 border border-white/10 text-slate-200 hover:text-champagne-300 focus:outline-none"
          >
            {!mobileOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-slateDark-950/95 backdrop-blur-2xl border-b border-champagne-500/25 px-4 pt-3 pb-6 space-y-2">
          <Link
            href="/#services"
            onClick={() => setMobileOpen(false)}
            className="block px-4 py-3 rounded-xl text-base font-medium text-slate-200 hover:bg-slateDark-800 hover:text-champagne-300"
          >
            Services
          </Link>
          <Link
            href="/#portfolio"
            onClick={() => setMobileOpen(false)}
            className="block px-4 py-3 rounded-xl text-base font-medium text-slate-200 hover:bg-slateDark-800 hover:text-champagne-300"
          >
            Portfolio
          </Link>
          <Link
            href="/#ai-edge"
            onClick={() => setMobileOpen(false)}
            className="block px-4 py-3 rounded-xl text-base font-medium text-slate-200 hover:bg-slateDark-800 hover:text-champagne-300"
          >
            AI Edge Explorer
          </Link>
          <Link
            href="/#process"
            onClick={() => setMobileOpen(false)}
            className="block px-4 py-3 rounded-xl text-base font-medium text-slate-200 hover:bg-slateDark-800 hover:text-champagne-300"
          >
            Our Process
          </Link>
          <Link
            href="/#contact"
            onClick={() => setMobileOpen(false)}
            className="block px-4 py-3 rounded-xl text-base font-medium text-slate-200 hover:bg-slateDark-800 hover:text-champagne-300"
          >
            Contact
          </Link>
          <div className="pt-3">
            {onOpenBooking ? (
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBooking("General Strategy Consultation");
                }}
                className="w-full gold-btn py-3.5 rounded-xl text-sm font-bold tracking-wide"
              >
                Book a Consultation
              </button>
            ) : (
              <Link
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                className="block text-center w-full gold-btn py-3.5 rounded-xl text-sm font-bold tracking-wide"
              >
                Book a Consultation
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
