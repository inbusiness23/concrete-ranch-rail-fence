import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  MapPin,
  Ruler,
  Shovel,
  CheckSquare,
  Hammer,
  Eye,
  Paintbrush,
  Phone,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Installation Guide",
  description:
    "Step-by-step concrete ranch rail fence installation guide. Learn post spacing, hole depth, concrete footings, rail seating, and professional tips for a perfect install.",
  keywords: [
    "concrete ranch rail installation",
    "how to install concrete fence",
    "concrete fence post spacing",
    "precast concrete fence DIY",
    "concrete ranch rail installation guide Florida",
  ],
};

const steps = [
  {
    number: 1,
    title: "Plan & Layout",
    icon: MapPin,
    description:
      "Mark post locations every 8 feet along your fence line. Use stakes and string to establish a straight reference line. Account for corners and gate openings in your layout. Verify property lines before digging.",
    tips: [
      "Use spray paint to mark each post location",
      "Add an extra 4 inches of width at gate openings",
      "Confirm all underground utilities are marked (call 811)",
    ],
  },
  {
    number: 2,
    title: "Dig Post Holes",
    icon: Shovel,
    description:
      'Dig each post hole to a minimum of 2 feet deep with a 10-inch diameter. In sandy Florida soil, consider going 6 inches deeper for extra stability. Remove loose soil from the bottom of each hole.',
    tips: [
      "Use a post hole digger or power auger",
      "Keep holes as vertical as possible",
      'Add 2-3 inches of gravel at the bottom for drainage',
    ],
  },
  {
    number: 3,
    title: "Set Posts",
    icon: Hammer,
    description:
      "Place each post in its hole and plumb it with a level on two adjacent sides. Pour 2 bags of 60-lb fast-set concrete per post, adding water as directed. Brace the post and let it cure for a minimum of 24 hours before installing rails.",
    tips: [
      "Use temporary 2x4 braces to hold posts plumb while curing",
      "Check plumb again after adding concrete",
      "Do not disturb posts during the 24-hour cure period",
    ],
  },
  {
    number: 4,
    title: "Install Rails",
    icon: CheckSquare,
    description:
      "Once posts are fully cured, slide the concrete rails into the post slots from the top. Rails drop into place by gravity. No mortar, adhesive, or mechanical fasteners are needed. The weight of the concrete rails holds them securely in the slots.",
    tips: [
      "Start from one end and work sequentially",
      "Install bottom rail first, then work upward",
      "Use a helper — each rail weighs approximately 75-100 lbs",
    ],
  },
  {
    number: 5,
    title: "Final Inspection",
    icon: Eye,
    description:
      "Walk the entire fence line and verify all posts are plumb and rails are fully seated in their slots. Check for any gaps between rails and posts. Clean up any excess concrete or disturbed soil around the post bases.",
    tips: [
      "Re-check plumb on every post with a level",
      "Ensure rails sit evenly and do not rock",
      "Backfill around post bases and tamp firmly",
    ],
  },
];

const sidebarSpecs = [
  { label: "Post Spacing", value: "8 ft on center" },
  { label: "Burial Depth", value: "2 ft minimum" },
  { label: "Hole Diameter", value: '10"' },
  { label: "Concrete Per Post", value: "2 x 60 lb bags" },
  { label: "Cure Time", value: "24 hours" },
];

const toolsNeeded = [
  "Post hole digger or power auger",
  "4-ft spirit level",
  "Tape measure (25 ft+)",
  "Concrete mix (fast-set)",
  "String line and stakes",
  "Gravel (drainage base)",
  "Temporary bracing lumber",
];

export default function InstallationPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-stone-50 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-20 text-center">
          <h1 className="section-heading">Installation Guide</h1>
          <p className="section-sub text-lg mt-4">
            Concrete ranch rail fence installs faster than you think. Posts set
            in concrete footings, rails slide into slots from the top — no
            mortar, no fasteners.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Steps */}
          <div className="lg:col-span-2">
            <div className="space-y-8">
              {steps.map((step) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.number}
                    className="bg-white rounded-xl border border-stone-200 p-6 md:p-8"
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <div className="flex-shrink-0 w-10 h-10 bg-stone-800 text-white rounded-lg flex items-center justify-center font-bold text-sm">
                        {step.number}
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-stone-900 flex items-center gap-2">
                          <Icon size={20} className="text-stone-400" />
                          {step.title}
                        </h2>
                      </div>
                    </div>
                    <p className="text-stone-600 leading-relaxed mb-4">
                      {step.description}
                    </p>
                    <div className="bg-stone-50 rounded-lg p-4">
                      <p className="text-xs font-semibold text-stone-500 uppercase tracking-wide mb-2">
                        Pro Tips
                      </p>
                      <ul className="space-y-1.5">
                        {step.tips.map((tip, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-sm text-stone-600"
                          >
                            <CheckSquare
                              size={14}
                              className="text-amber-500 mt-0.5 flex-shrink-0"
                            />
                            {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 space-y-6">
              {/* Specs */}
              <div className="bg-white rounded-xl border border-stone-200 p-6">
                <h3 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                  <Ruler size={18} className="text-stone-400" />
                  Installation Specs
                </h3>
                <table className="w-full text-sm">
                  <tbody>
                    {sidebarSpecs.map((spec) => (
                      <tr
                        key={spec.label}
                        className="border-b border-stone-100 last:border-0"
                      >
                        <td className="py-2.5 text-stone-500 font-medium">
                          {spec.label}
                        </td>
                        <td className="py-2.5 text-stone-900 font-semibold text-right">
                          {spec.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Tools */}
              <div className="bg-white rounded-xl border border-stone-200 p-6">
                <h3 className="font-bold text-stone-900 mb-4 flex items-center gap-2">
                  <Hammer size={18} className="text-stone-400" />
                  Tools Needed
                </h3>
                <ul className="space-y-2">
                  {toolsNeeded.map((tool, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-2 text-sm text-stone-600"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-stone-300 flex-shrink-0" />
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stain Options */}
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
                <h3 className="font-bold text-stone-900 mb-2 flex items-center gap-2">
                  <Paintbrush size={18} className="text-amber-600" />
                  Stain Options
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed mb-3">
                  Concrete ranch rail comes in a natural concrete finish and can
                  be factory-stained in multiple wood tones including Cedar,
                  Weathered Barnwood, and Custom colors to match your property.
                </p>
                <p className="text-xs text-stone-500">
                  Ask about stain options when requesting your quote.
                </p>
              </div>

              {/* Professional Install CTA */}
              <div className="bg-stone-900 text-white rounded-xl p-6">
                <h3 className="font-bold mb-2">
                  Prefer Professional Installation?
                </h3>
                <p className="text-sm text-stone-300 leading-relaxed mb-4">
                  We work with experienced fence contractors throughout Central
                  Florida. Request a materials + installation quote and we will
                  connect you with a qualified installer.
                </p>
                <Link href="/quote" className="btn-cta w-full justify-center">
                  Get an Install Quote
                  <ArrowRight size={16} />
                </Link>
                <a
                  href="tel:6892198009"
                  className="flex items-center justify-center gap-2 text-sm text-stone-400 hover:text-white mt-3 transition-colors"
                >
                  <Phone size={14} />
                  (689) 219-8009
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
