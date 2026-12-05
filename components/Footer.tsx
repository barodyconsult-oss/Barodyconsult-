"use client";

import React, { useState } from "react";
import Link from "next/link";
import { SocialLinks } from "./SocialLinks";

interface FooterProps {
  onOpenBooking?: (topic: string) => void;
}

export function Footer({ onOpenBooking }: FooterProps) {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="bg-slateDark-950 border-t border-white/10 pt-16 pb-10 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-3">
              <div className="px-3.5 py-2 rounded-2xl bg-white shadow-gold-sm border border-champagne-500/35">
                {!logoError ? (
                  <img
                    src="/a_clean_graphic_logo_image_on_a_transparent_backgr.png"
                    alt="Barody Consult Logo"
                    className="h-10 w-auto object-contain"
                    onError={() => setLogoError(true)}
                  />
                ) : (
                  <span className="font-black text-slateDark-950 text-base">barody</span>
                )}
              </div>
              <span className="text-xs font-extrabold tracking-[0.28em] text-champagne-300 uppercase">
                CONSULT
              </span>
            </div>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              A premier digital agency and consulting firm in Lagos, Nigeria—uniting strategic design, high-converting digital marketing, modern web engineering, and practical AI automation.
            </p>
            <SocialLinks compact />
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-champagne-400">
              Practice Areas
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link href="/digital-marketing-lagos" className="hover:text-champagne-300 transition-colors">
                  Digital Marketing in Lagos
                </Link>
              </li>
              <li>
                <Link href="/brand-identity-design" className="hover:text-champagne-300 transition-colors">
                  Graphic Design &amp; Brand Identity
                </Link>
              </li>
              <li>
                <Link href="/web-design-lagos" className="hover:text-champagne-300 transition-colors">
                  Web Design &amp; E-Commerce Lagos
                </Link>
              </li>
              <li>
                <Link href="/ai-automation-consulting" className="hover:text-champagne-300 transition-colors">
                  AI Support &amp; Business Automation
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-champagne-400">
              Direct Desk
            </h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                Phone:{" "}
                <a href="tel:+2348034292230" className="text-champagne-300 hover:underline">
                  +234 803 429 2230
                </a>
              </li>
              <li>
                Email:{" "}
                <a href="mailto:barodyconsult@gmail.com" className="text-champagne-300 hover:underline">
                  barodyconsult@gmail.com
                </a>
              </li>
              <li>Location: Lagos, Nigeria</li>
            </ul>
            <div className="pt-2">
              {onOpenBooking ? (
                <button
                  onClick={() => onOpenBooking("Executive Discovery Call")}
                  className="px-5 py-2.5 rounded-xl bg-slateDark-800 hover:bg-slateDark-700 border border-champagne-500/35 text-champagne-300 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
                >
                  Schedule Discovery Call
                </button>
              ) : (
                <Link
                  href="/#contact"
                  className="inline-block px-5 py-2.5 rounded-xl bg-slateDark-800 hover:bg-slateDark-700 border border-champagne-500/35 text-champagne-300 text-xs font-bold uppercase tracking-wider transition-all"
                >
                  Schedule Discovery Call
                </Link>
              )}
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Barody Consult. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/#services" className="hover:text-slate-300 transition-colors">
              Services
            </Link>
            <Link href="/#portfolio" className="hover:text-slate-300 transition-colors">
              Portfolio
            </Link>
            <Link href="/#ai-edge" className="hover:text-slate-300 transition-colors">
              AI Explorer
            </Link>
            <Link href="/#contact" className="hover:text-slate-300 transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
