import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Photo Gallery",
  description:
    "See concrete ranch rail fence installed on Florida properties. Authentic wood-grain texture, multiple configurations, and stain color options in real-world settings.",
  keywords: [
    "concrete ranch rail photos",
    "concrete fence gallery",
    "precast concrete fence Florida",
    "concrete fence before and after",
  ],
};

const galleryImages = [
  {
    src: "/images/concrete-ranch-rail-hero.jpg",
    alt: "Concrete ranch rail fence with wood-grain texture along a Florida property line, showing 3-rail configuration in natural wood color",
  },
  {
    src: "/images/concrete-ranch-rail-gallery-1.png",
    alt: "Close-up of precast concrete ranch rail fence detail showing realistic wood-grain texture and steel-reinforced construction",
  },
  {
    src: "/images/concrete-ranch-rail-gallery-2.jpg",
    alt: "Concrete ranch rail fence installed on a horse farm property with open pasture, demonstrating the classic ranch aesthetic",
  },
  {
    src: "/images/concrete-ranch-rail-gallery-3.jpg",
    alt: "Concrete ranch rail fence along a residential estate driveway, showcasing the decorative boundary application",
  },
];

export default function GalleryPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-stone-50 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-20 text-center">
          <h1 className="section-heading">Photo Gallery</h1>
          <p className="section-sub text-lg mt-4">
            See concrete ranch rail fence in the real world. Authentic wood-grain
            texture that looks like timber but lasts a lifetime.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="relative aspect-[4/3] rounded-xl overflow-hidden border border-stone-200 group"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <p className="absolute bottom-0 left-0 right-0 p-4 text-white text-xs leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {image.alt}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-stone-900 text-white">
        <div className="max-w-4xl mx-auto px-4 py-14 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">
            Want This Look for Your Property?
          </h2>
          <p className="text-stone-300 text-lg max-w-2xl mx-auto mb-8">
            Whether you are fencing a horse farm, estate, or HOA community,
            concrete ranch rail delivers the classic wood look with zero
            maintenance. Get a free quote today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/quote" className="btn-cta">
              Get a Free Quote
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 border-2 border-stone-600 hover:border-stone-400 text-white font-semibold py-3.5 px-7 rounded-lg transition-colors"
            >
              View All Configurations
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
