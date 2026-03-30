import Link from "next/link";
import { Phone, MapPin, Clock, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-stone-700 text-white font-black text-sm px-2.5 py-1.5 rounded-lg leading-none">
                CRR
              </div>
              <div>
                <div className="font-bold text-white text-sm">Concrete Ranch Rail</div>
                <div className="text-[10px] text-stone-500">by Top Fence Supply</div>
              </div>
            </div>
            <p className="text-sm text-stone-400 leading-relaxed">
              Florida&apos;s authorized distributor for precast concrete ranch rail fence.
              Looks like wood, lasts like concrete. Zero maintenance, 40+ year lifespan.
            </p>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-bold text-white text-sm uppercase tracking-wide mb-4">Products</h3>
            <ul className="space-y-2.5">
              {[
                { name: "2-Rail Fence", href: "/products/2-rail" },
                { name: "3-Rail Fence", href: "/products/3-rail" },
                { name: "4-Rail Fence", href: "/products/4-rail" },
                { name: "All Products", href: "/products" },
                { name: "Material Calculator", href: "/calculator" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-stone-400 hover:text-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-bold text-white text-sm uppercase tracking-wide mb-4">Resources</h3>
            <ul className="space-y-2.5">
              {[
                { name: "Concrete vs. Wood", href: "/compare" },
                { name: "Installation Guide", href: "/installation" },
                { name: "Photo Gallery", href: "/gallery" },
                { name: "FAQ", href: "/faq" },
                { name: "Get a Quote", href: "/quote" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-stone-400 hover:text-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-white text-sm uppercase tracking-wide mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <Phone size={15} className="text-stone-500 mt-0.5 flex-shrink-0" />
                <a href="tel:6892198009" className="text-sm text-stone-400 hover:text-white transition-colors">
                  (689) 219-8009
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail size={15} className="text-stone-500 mt-0.5 flex-shrink-0" />
                <a href="mailto:info@topfencesupply.com" className="text-sm text-stone-400 hover:text-white transition-colors">
                  info@topfencesupply.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={15} className="text-stone-500 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-stone-400">
                  2215 Griffin Road<br />Leesburg, FL 34748
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock size={15} className="text-stone-500 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-stone-400">
                  <div>Mon-Fri: 7am-5pm</div>
                  <div>Saturday: 8am-1pm</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-stone-800 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-stone-500">
            &copy; {new Date().getFullYear()} Top Fence Supply LLC. All rights reserved.
          </p>
          <p className="text-xs text-stone-600">
            Distributed by{" "}
            <a href="https://www.topfencesupply.com" className="text-stone-400 hover:text-white transition-colors">
              Top Fence Supply
            </a>
            {" "}&middot; Manufactured by The Concrete Fence Company
          </p>
        </div>
      </div>
    </footer>
  );
}
