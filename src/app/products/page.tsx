import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Fence,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Concrete Ranch Rail Products",
  description:
    "Browse 2-rail, 3-rail, and 4-rail precast concrete ranch rail fence configurations. Starting at $34/ft with zero maintenance and 40+ year lifespan. Florida distributor pricing.",
  keywords: [
    "concrete ranch rail fence",
    "2 rail concrete fence",
    "3 rail concrete fence",
    "4 rail concrete fence",
    "precast concrete fence pricing",
  ],
};

const configurations = [
  {
    name: "2-Rail Concrete Ranch Rail",
    rails: 2,
    price: 34,
    height: "~3 ft",
    description:
      "Clean, elegant profile ideal for decorative boundaries and property lines. The perfect low-profile fence that defines your property without blocking the view.",
    bestFor: "Decorative borders, property lines, garden boundaries",
    popular: false,
  },
  {
    name: "3-Rail Concrete Ranch Rail",
    rails: 3,
    price: 37,
    height: "~4.5 ft",
    description:
      "The most popular configuration. The classic ranch rail look that balances visibility with boundary definition. Ideal for horse farms, estates, and rural properties.",
    bestFor: "Horse farms, estates, rural properties, HOA communities",
    popular: true,
  },
  {
    name: "4-Rail Concrete Ranch Rail",
    rails: 4,
    price: 40,
    height: "~5.5 ft",
    description:
      "Maximum containment and security. The tallest configuration provides full boundary definition for livestock operations and commercial properties.",
    bestFor: "Livestock containment, maximum security, commercial sites",
    popular: false,
  },
];

const specs = [
  { label: "PSI Rating", value: "5,000+ PSI" },
  { label: "Reinforcement", value: "Steel-reinforced" },
  { label: "Texture", value: "Deep wood-grain (both sides)" },
  { label: "Maintenance", value: "Zero" },
  { label: "Lifespan", value: "40+ years" },
];

const components = [
  {
    name: "Line Posts",
    description:
      "Standard posts placed every 8 feet along straight runs. Pre-slotted to accept rails from the top.",
  },
  {
    name: "End Posts",
    description:
      "Used at the beginning and end of each fence run. Slots on one side only for a clean finished look.",
  },
  {
    name: "Corner Posts",
    description:
      "Designed for 90-degree turns with slots on two adjacent sides. Maintains structural integrity at direction changes.",
  },
  {
    name: "Rails",
    description:
      "Horizontal fence boards that slide into post slots. Available in standard 8-foot lengths with authentic wood-grain texture on both sides.",
  },
];

export default function ProductsPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-stone-50 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-20 text-center">
          <h1 className="section-heading">
            Concrete Ranch Rail Configurations
          </h1>
          <p className="section-sub text-lg mt-4">
            Three configurations to match your property. Every option delivers
            5,000+ PSI steel-reinforced concrete with authentic wood-grain
            texture — zero maintenance, 40+ year lifespan.
          </p>
        </div>
      </section>

      {/* Product Cards */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {configurations.map((config) => (
            <div
              key={config.rails}
              className={`relative rounded-2xl border ${
                config.popular
                  ? "border-amber-400 ring-2 ring-amber-400/20"
                  : "border-stone-200"
              } bg-white overflow-hidden`}
            >
              {config.popular && (
                <div className="absolute top-0 left-0 right-0 bg-amber-500 text-stone-900 text-center text-xs font-bold py-1.5 uppercase tracking-wider">
                  Most Popular
                </div>
              )}

              <div className={`p-8 ${config.popular ? "pt-12" : ""}`}>
                {/* Header */}
                <div className="flex items-center gap-3 mb-2">
                  <Fence className="text-stone-400" size={22} />
                  <h2 className="text-xl font-bold text-stone-900">
                    {config.name}
                  </h2>
                </div>
                <p className="text-stone-500 text-sm mb-6">
                  {config.description}
                </p>

                {/* Price */}
                <div className="mb-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-black text-stone-900">
                      ${config.price}
                    </span>
                    <span className="text-stone-500 font-medium">/ft</span>
                  </div>
                  <p className="text-xs text-stone-400 mt-1">
                    Materials only &middot; Contractor pricing available
                  </p>
                </div>

                {/* Best For */}
                <div className="bg-stone-50 rounded-lg p-3 mb-6">
                  <p className="text-xs font-semibold text-stone-500 uppercase tracking-wide mb-1">
                    Best For
                  </p>
                  <p className="text-sm text-stone-700">{config.bestFor}</p>
                </div>

                {/* Specs Table */}
                <div className="mb-6">
                  <table className="w-full text-sm">
                    <tbody>
                      <tr className="border-b border-stone-100">
                        <td className="py-2 text-stone-500 font-medium">
                          Height
                        </td>
                        <td className="py-2 text-stone-900 font-semibold text-right">
                          {config.height}
                        </td>
                      </tr>
                      <tr className="border-b border-stone-100">
                        <td className="py-2 text-stone-500 font-medium">
                          Rails
                        </td>
                        <td className="py-2 text-stone-900 font-semibold text-right">
                          {config.rails}
                        </td>
                      </tr>
                      {specs.map((spec) => (
                        <tr
                          key={spec.label}
                          className="border-b border-stone-100 last:border-0"
                        >
                          <td className="py-2 text-stone-500 font-medium">
                            {spec.label}
                          </td>
                          <td className="py-2 text-stone-900 font-semibold text-right">
                            {spec.value}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* CTAs */}
                <div className="space-y-3">
                  <Link href="/quote" className="btn-cta w-full justify-center">
                    Get a Quote
                    <ArrowRight size={16} />
                  </Link>
                  <Link
                    href="/calculator"
                    className="btn-secondary w-full justify-center"
                  >
                    <Calculator size={16} />
                    Calculate Materials
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Components Section */}
      <section className="bg-stone-50 border-t border-stone-200">
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <h2 className="section-heading">Fence Components</h2>
            <p className="section-sub">
              Every concrete ranch rail system is built from four core
              components, all precast with matching wood-grain texture.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {components.map((component) => (
              <div
                key={component.name}
                className="bg-white rounded-xl border border-stone-200 p-6"
              >
                <h3 className="font-bold text-stone-900 mb-2">
                  {component.name}
                </h3>
                <p className="text-sm text-stone-500 leading-relaxed">
                  {component.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Shared Specs Banner */}
      <section className="bg-stone-900 text-white">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h2 className="text-2xl font-bold mb-2">
                All Configurations Share These Specs
              </h2>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-stone-300 text-sm">
                {specs.map((spec) => (
                  <span key={spec.label} className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-amber-500" />
                    {spec.label}: {spec.value}
                  </span>
                ))}
              </div>
            </div>
            <Link
              href="/quote"
              className="btn-cta flex-shrink-0"
            >
              Request Contractor Pricing
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
