"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Top bar */}
      <div className="bg-brand-blue-dark text-white text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center py-2">
          <div className="flex items-center gap-6">
            <a href="tel:8162889860" className="flex items-center gap-2 hover:text-brand-orange transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              (816) 288-9860
            </a>
            <a href="mailto:esrheatingandcooling@gmail.com" className="hidden sm:flex items-center gap-2 hover:text-brand-orange transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              esrheatingandcooling@gmail.com
            </a>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
              <circle cx="10" cy="10" r="10" />
            </svg>
            <span>Open 24/7 , Emergency Service Available</span>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/images/logo.png"
                alt="ESR Heating, Cooling & Refrigeration"
                width={160}
                height={100}
                className="h-16 w-auto"
                priority
              />
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-8">
              <Link href="/" className="text-brand-blue-dark font-semibold hover:text-brand-red transition-colors">
                Home
              </Link>
              <Link href="/services" className="text-brand-blue-dark font-semibold hover:text-brand-red transition-colors">
                Services
              </Link>
              <Link href="/about" className="text-brand-blue-dark font-semibold hover:text-brand-red transition-colors">
                About
              </Link>
              <Link href="/contact" className="text-brand-blue-dark font-semibold hover:text-brand-red transition-colors">
                Contact
              </Link>
              <a
                href="tel:8162889860"
                className="bg-brand-red text-white px-6 py-3 rounded-lg font-bold hover:bg-brand-red-dark transition-colors cta-pulse"
              >
                Call Now
              </a>
            </nav>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-4 space-y-3">
              <Link href="/" className="block text-brand-blue-dark font-semibold py-2" onClick={() => setMobileMenuOpen(false)}>
                Home
              </Link>
              <Link href="/services" className="block text-brand-blue-dark font-semibold py-2" onClick={() => setMobileMenuOpen(false)}>
                Services
              </Link>
              <Link href="/about" className="block text-brand-blue-dark font-semibold py-2" onClick={() => setMobileMenuOpen(false)}>
                About
              </Link>
              <Link href="/contact" className="block text-brand-blue-dark font-semibold py-2" onClick={() => setMobileMenuOpen(false)}>
                Contact
              </Link>
              <a
                href="tel:8162889860"
                className="block bg-brand-red text-white text-center px-6 py-3 rounded-lg font-bold"
              >
                Call (816) 288-9860
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
