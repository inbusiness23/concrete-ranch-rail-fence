import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Trophy,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Concrete vs Wood vs Vinyl Fence Comparison",
  description:
    "Compare concrete ranch rail fence to wood split rail and vinyl ranch rail. See upfront cost, 20-year cost, lifespan, maintenance, fire resistance, and more side by side.",
  keywords: [
    "concrete fence vs wood fence",
    "concrete ranch rail vs vinyl",
    "fence comparison Florida",
    "best ranch rail fence material",
    "fence cost comparison 20 years",
  ],
};

type Rating = "excellent" | "good" | "fair" | "poor";

interface ComparisonRow {
  label: string;
  concrete: string;
  wood: string;
  vinyl: string;
  concreteRating: Rating;
  woodRating: Rating;
  vinylRating: Rating;
}

const comparisonData: ComparisonRow[] = [
  {
    label: "Upfront Cost/ft",
    concrete: "$34 - $40",
    wood: "$15 - $25",
    vinyl: "$25 - $35",
    concreteRating: "fair",
    woodRating: "excellent",
    vinylRating: "good",
  },
  {
    label: "20-Year Cost/ft",
    concrete: "$34 - $40",
    wood: "$45 - $75",
    vinyl: "$50 - $70",
    concreteRating: "excellent",
    woodRating: "poor",
    vinylRating: "poor",
  },
  {
    label: "Lifespan",
    concrete: "40+ years",
    wood: "7 - 12 years",
    vinyl: "15 - 20 years",
    concreteRating: "excellent",
    woodRating: "poor",
    vinylRating: "fair",
  },
  {
    label: "Maintenance",
    concrete: "None",
    wood: "Stain/seal every 2-3 years",
    vinyl: "Occasional cleaning",
    concreteRating: "excellent",
    woodRating: "poor",
    vinylRating: "good",
  },
  {
    label: "Fire Resistance",
    concrete: "Fireproof",
    wood: "Combustible",
    vinyl: "Melts at 200\u00b0F",
    concreteRating: "excellent",
    woodRating: "poor",
    vinylRating: "poor",
  },
  {
    label: "Termite Resistance",
    concrete: "Immune",
    wood: "Vulnerable",
    vinyl: "Immune",
    concreteRating: "excellent",
    woodRating: "poor",
    vinylRating: "excellent",
  },
  {
    label: "Rot Resistance",
    concrete: "Immune",
    wood: "Vulnerable (even treated)",
    vinyl: "Immune",
    concreteRating: "excellent",
    woodRating: "poor",
    vinylRating: "excellent",
  },
  {
    label: "Appearance Over Time",
    concrete: "Unchanged for decades",
    wood: "Grays, warps, splits",
    vinyl: "Yellows, becomes brittle",
    concreteRating: "excellent",
    woodRating: "poor",
    vinylRating: "fair",
  },
  {
    label: "Installation Ease",
    concrete: "Moderate (heavier panels)",
    wood: "Easy",
    vinyl: "Easy",
    concreteRating: "good",
    woodRating: "excellent",
    vinylRating: "excellent",
  },
  {
    label: "Environmental Impact",
    concrete: "Low (one-time install, no chemicals)",
    wood: "High (treatments, replacements)",
    vinyl: "High (PVC production, landfill)",
    concreteRating: "excellent",
    woodRating: "poor",
    vinylRating: "poor",
  },
];

function ratingColor(rating: Rating): string {
  switch (rating) {
    case "excellent":
      return "text-green-700 bg-green-50";
    case "good":
      return "text-blue-700 bg-blue-50";
    case "fair":
      return "text-amber-700 bg-amber-50";
    case "poor":
      return "text-red-700 bg-red-50";
  }
}

function RatingIcon({ rating }: { rating: Rating }) {
  switch (rating) {
    case "excellent":
      return <CheckCircle2 size={14} className="text-green-600 flex-shrink-0" />;
    case "good":
      return <CheckCircle2 size={14} className="text-blue-500 flex-shrink-0" />;
    case "fair":
      return <AlertTriangle size={14} className="text-amber-500 flex-shrink-0" />;
    case "poor":
      return <XCircle size={14} className="text-red-500 flex-shrink-0" />;
  }
}

export default function ComparePage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-stone-50 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-20 text-center">
          <h1 className="section-heading">
            Concrete vs. Wood vs. Vinyl Ranch Rail
          </h1>
          <p className="section-sub text-lg mt-4">
            See how concrete ranch rail stacks up against traditional wood split
            rail and vinyl ranch rail across every metric that matters.
          </p>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead>
              <tr className="border-b-2 border-stone-200">
                <th className="text-left py-4 pr-4 text-sm font-bold text-stone-900 w-1/4">
                  Feature
                </th>
                <th className="py-4 px-4 text-sm font-bold text-stone-900 w-1/4">
                  <div className="flex items-center justify-center gap-2">
                    <Trophy size={16} className="text-amber-500" />
                    Concrete Ranch Rail
                  </div>
                </th>
                <th className="py-4 px-4 text-sm font-bold text-stone-500 w-1/4">
                  Wood Split Rail
                </th>
                <th className="py-4 px-4 text-sm font-bold text-stone-500 w-1/4">
                  Vinyl Ranch Rail
                </th>
              </tr>
            </thead>
            <tbody>
              {comparisonData.map((row, i) => (
                <tr
                  key={row.label}
                  className={`border-b border-stone-100 ${
                    i % 2 === 0 ? "bg-white" : "bg-stone-50/50"
                  }`}
                >
                  <td className="py-4 pr-4 text-sm font-semibold text-stone-700">
                    {row.label}
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center justify-center gap-2">
                      <RatingIcon rating={row.concreteRating} />
                      <span
                        className={`text-sm font-medium px-2 py-0.5 rounded ${ratingColor(
                          row.concreteRating
                        )}`}
                      >
                        {row.concrete}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center justify-center gap-2">
                      <RatingIcon rating={row.woodRating} />
                      <span
                        className={`text-sm font-medium px-2 py-0.5 rounded ${ratingColor(
                          row.woodRating
                        )}`}
                      >
                        {row.wood}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center justify-center gap-2">
                      <RatingIcon rating={row.vinylRating} />
                      <span
                        className={`text-sm font-medium px-2 py-0.5 rounded ${ratingColor(
                          row.vinylRating
                        )}`}
                      >
                        {row.vinyl}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Cost Over Time */}
      <section className="bg-stone-50 border-t border-b border-stone-200">
        <div className="max-w-4xl mx-auto px-4 py-16">
          <h2 className="section-heading text-center mb-4">
            Cost Over 20 Years
          </h2>
          <p className="text-stone-500 text-center mb-10 max-w-2xl mx-auto">
            The real cost of a fence is not what you pay on day one. Here is how
            100 linear feet of 3-rail fence plays out over two decades.
          </p>

          <div className="space-y-8">
            {/* Concrete */}
            <div className="bg-white rounded-xl border border-stone-200 p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <h3 className="font-bold text-stone-900">
                  Concrete Ranch Rail &mdash; $3,700 total
                </h3>
              </div>
              <p className="text-sm text-stone-600 leading-relaxed">
                <strong>Year 0:</strong> $3,700 for materials and installation.{" "}
                <strong>Years 1-20:</strong> $0 in maintenance. No staining, no
                sealing, no replacing rotted boards. The fence looks the same in
                year 20 as it did the day it was installed. Your total 20-year
                investment: <strong>$3,700</strong>.
              </p>
            </div>

            {/* Wood */}
            <div className="bg-white rounded-xl border border-stone-200 p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <h3 className="font-bold text-stone-900">
                  Wood Split Rail &mdash; $4,500 - $7,500 total
                </h3>
              </div>
              <p className="text-sm text-stone-600 leading-relaxed">
                <strong>Year 0:</strong> $1,500 - $2,500 for materials and
                installation.{" "}
                <strong>Years 2-3:</strong> First stain/seal application at $300
                - $500.{" "}
                <strong>Years 5-7:</strong> First rail replacements begin as
                boards split and rot, $200 - $500 per repair visit.{" "}
                <strong>Year 8-10:</strong> Full fence replacement needed at
                $1,500 - $2,500 again.{" "}
                <strong>Years 10-20:</strong> Repeat the entire cycle. Your total
                20-year investment:{" "}
                <strong>$4,500 - $7,500</strong> (2-3x replacements plus ongoing
                maintenance).
              </p>
            </div>

            {/* Vinyl */}
            <div className="bg-white rounded-xl border border-stone-200 p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-3 h-3 rounded-full bg-amber-500" />
                <h3 className="font-bold text-stone-900">
                  Vinyl Ranch Rail &mdash; $5,000 - $7,000 total
                </h3>
              </div>
              <p className="text-sm text-stone-600 leading-relaxed">
                <strong>Year 0:</strong> $2,500 - $3,500 for materials and
                installation.{" "}
                <strong>Years 5-8:</strong> UV damage causes yellowing and
                brittleness. Sections crack in storms or from impact.{" "}
                <strong>Years 10-15:</strong> Major sections need replacement.
                Finding matching color is difficult as manufacturers change
                formulas.{" "}
                <strong>Year 15-20:</strong> Full replacement likely needed.
                Total 20-year investment:{" "}
                <strong>$5,000 - $7,000</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Winner Callout */}
      <section className="bg-stone-900 text-white">
        <div className="max-w-4xl mx-auto px-4 py-14 text-center">
          <Trophy size={40} className="text-amber-500 mx-auto mb-4" />
          <h2 className="text-2xl md:text-3xl font-bold mb-3">
            Concrete Ranch Rail Wins on Total Cost
          </h2>
          <p className="text-stone-300 text-lg max-w-2xl mx-auto mb-8">
            Concrete ranch rail costs more upfront but saves thousands over 20
            years. Zero maintenance, zero replacements, zero headaches &mdash;
            just a fence that looks like wood and lasts like stone.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/calculator" className="btn-cta">
              <Calculator size={18} />
              Calculate Your Savings
            </Link>
            <Link href="/quote" className="inline-flex items-center gap-2 border-2 border-stone-600 hover:border-stone-400 text-white font-semibold py-3.5 px-7 rounded-lg transition-colors">
              Get a Free Quote
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
