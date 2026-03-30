"use client";

import { useState } from "react";
import Link from "next/link";
import { Phone, Menu, X } from "lucide-react";

const navLinks = [
  { name: "Products", href: "/products" },
  { name: "Calculator", href: "/calculator" },
  { name: "Compare", href: "/compare" },
  { name: "Gallery", href: "/gallery" },
  { name: "Installation", href: "/installation" },
  { name: "FAQ", href: "/faq" },
];

export default function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="bg-white border-b border-stone-200 sticky top-0 z-50 shadow-sm">
      {/* Top bar */}
      <div className="bg-stone-900 text-white text-sm py-2">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <span className="hidden sm:block text-stone-400">
            Authorized Florida Distributor &middot; Top Fence Supply, Leesburg FL
          </span>
          <a
            href="tel:6892198009"
            className="flex items-center gap-2 font-semibold hover:text-amber-400 transition-colors ml-auto"
          >
            <Phone size={14} />
            (689) 219-8009
          </a>
        </div>
      </div>

      {/* Main nav */}
      <nav className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="flex-shrink-0">
            <div className="flex items-center gap-2">
              <div className="bg-stone-800 text-white font-black text-sm px-2.5 py-1.5 rounded-lg leading-none">
                CRR
              </div>
              <div className="hidden sm:block">
                <div className="font-bold text-stone-900 text-sm leading-tight">Concrete Ranch Rail</div>
                <div className="text-[10px] text-stone-500 leading-tight">by Top Fence Supply</div>
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-stone-600 hover:text-stone-900 font-medium text-sm rounded-lg hover:bg-stone-50 transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="flex items-center gap-3">
            <Link
              href="/quote"
              className="hidden sm:inline-flex items-center gap-2 bg-stone-800 hover:bg-stone-900 text-white font-semibold text-sm py-2 px-5 rounded-lg transition-colors"
            >
              Get a Quote
            </Link>
            <button
              className="md:hidden p-2 text-stone-600"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-stone-100 mt-3 pt-3 pb-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-3 py-2.5 text-stone-700 font-medium hover:bg-stone-50 rounded-lg"
                onClick={() => setMobileOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/quote"
              className="block mt-2 text-center bg-stone-800 text-white font-semibold py-2.5 rounded-lg"
              onClick={() => setMobileOpen(false)}
            >
              Get a Free Quote
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
