"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Calculator,
  ChevronRight,
  Phone,
  RotateCcw,
  Ruler,
  Scale,
  ShieldCheck,
  Truck,
  Info,
  Fence,
} from "lucide-react";
import { calculate, type RailConfig, type CalculatorResult } from "@/lib/calculator";

export default function CalculatorPage() {
  const [linearFeet, setLinearFeet] = useState("");
  const [railConfig, setRailConfig] = useState<RailConfig>(3);
  const [corners, setCorners] = useState(0);
  const [gates, setGates] = useState(0);
  const [result, setResult] = useState<CalculatorResult | null>(null);

  const railOptions: {
    config: RailConfig;
    label: string;
    pricePerFt: number;
    height: string;
  }[] = [
    { config: 2, label: "2-Rail", pricePerFt: 34, height: "~36 in" },
    { config: 3, label: "3-Rail", pricePerFt: 37, height: "~48 in" },
    { config: 4, label: "4-Rail", pricePerFt: 40, height: "~60 in" },
  ];

  function handleCalculate() {
    const feet = parseInt(linearFeet, 10);
    if (!feet || feet < 1) return;
    const res = calculate({
      linearFeet: feet,
      railConfig,
      corners,
      gates,
    });
    setResult(res);
  }

  function handleRecalculate() {
    setResult(null);
  }

  function formatCurrency(value: number): string {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  }

  function formatWeight(lbs: number): string {
    if (lbs >= 2000) {
      return `${(lbs / 2000).toFixed(1)} tons (${lbs.toLocaleString()} lbs)`;
    }
    return `${lbs.toLocaleString()} lbs`;
  }

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Header */}
      <section className="bg-stone-800 text-white py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-stone-700/60 text-stone-200 text-sm font-medium px-4 py-1.5 rounded-full mb-4">
            <Calculator className="w-4 h-4" />
            Material Estimator
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            Concrete Ranch Rail Calculator
          </h1>
          <p className="mt-4 text-stone-300 text-lg max-w-2xl mx-auto">
            Estimate the materials and cost for your concrete ranch rail fence
            project. Enter your fence details below to get an instant breakdown.
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        {!result ? (
          /* ─── Calculator Form ─── */
          <div className="bg-white rounded-2xl shadow-sm border border-stone-200 p-6 sm:p-10 max-w-2xl mx-auto">
            <h2 className="text-xl font-semibold text-stone-800 mb-6 flex items-center gap-2">
              <Ruler className="w-5 h-5 text-stone-500" />
              Fence Details
            </h2>

            {/* Linear Feet */}
            <div className="mb-6">
              <label
                htmlFor="linearFeet"
                className="block text-sm font-medium text-stone-700 mb-1.5"
              >
                Total Linear Feet
              </label>
              <input
                id="linearFeet"
                type="number"
                min={1}
                value={linearFeet}
                onChange={(e) => setLinearFeet(e.target.value)}
                placeholder="e.g. 200"
                className="w-full rounded-lg border border-stone-300 bg-stone-50 px-4 py-3 text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-500 focus:border-transparent transition"
              />
            </div>

            {/* Rail Configuration */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-stone-700 mb-2">
                Rail Configuration
              </label>
              <div className="grid grid-cols-3 gap-3">
                {railOptions.map((opt) => (
                  <button
                    key={opt.config}
                    type="button"
                    onClick={() => setRailConfig(opt.config)}
                    className={`relative rounded-xl border-2 p-4 text-center transition-all ${
                      railConfig === opt.config
                        ? "border-stone-700 bg-stone-800 text-white shadow-md"
                        : "border-stone-200 bg-white text-stone-700 hover:border-stone-400 hover:bg-stone-50"
                    }`}
                  >
                    {/* Visual rail indicator */}
                    <div className="flex flex-col items-center gap-0.5 mb-2">
                      {Array.from({ length: opt.config }).map((_, i) => (
                        <div
                          key={i}
                          className={`h-1 w-10 rounded-full ${
                            railConfig === opt.config
                              ? "bg-stone-400"
                              : "bg-stone-300"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm font-semibold">{opt.label}</span>
                    <span
                      className={`block text-xs mt-0.5 ${
                        railConfig === opt.config
                          ? "text-stone-300"
                          : "text-stone-500"
                      }`}
                    >
                      {formatCurrency(opt.pricePerFt)}/ft &middot; {opt.height}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Corners & Gates */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div>
                <label
                  htmlFor="corners"
                  className="block text-sm font-medium text-stone-700 mb-1.5"
                >
                  Corners
                </label>
                <select
                  id="corners"
                  value={corners}
                  onChange={(e) => setCorners(parseInt(e.target.value, 10))}
                  className="w-full rounded-lg border border-stone-300 bg-stone-50 px-4 py-3 text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-500 focus:border-transparent transition"
                >
                  {[0, 1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="gates"
                  className="block text-sm font-medium text-stone-700 mb-1.5"
                >
                  Gates
                </label>
                <select
                  id="gates"
                  value={gates}
                  onChange={(e) => setGates(parseInt(e.target.value, 10))}
                  className="w-full rounded-lg border border-stone-300 bg-stone-50 px-4 py-3 text-stone-900 focus:outline-none focus:ring-2 focus:ring-stone-500 focus:border-transparent transition"
                >
                  {[0, 1, 2, 3, 4].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Calculate Button */}
            <button
              type="button"
              onClick={handleCalculate}
              disabled={!linearFeet || parseInt(linearFeet, 10) < 1}
              className="w-full flex items-center justify-center gap-2 bg-stone-800 text-white font-semibold py-3.5 rounded-xl hover:bg-stone-900 disabled:bg-stone-300 disabled:cursor-not-allowed transition-colors"
            >
              <Calculator className="w-5 h-5" />
              Calculate Materials
            </button>
          </div>
        ) : (
          /* ─── Results ─── */
          <div className="space-y-8">
            {/* Summary bar */}
            <div className="bg-stone-800 text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
              <div>
                <p className="text-stone-400 text-sm font-medium uppercase tracking-wide">
                  Estimated Total
                </p>
                <p className="text-3xl sm:text-4xl font-bold mt-1">
                  {formatCurrency(result.totalMaterialsCost)}
                </p>
                <p className="text-stone-400 text-sm mt-1">
                  {result.totalLinearFeet} linear ft &middot;{" "}
                  {result.railConfig}-rail configuration
                </p>
              </div>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2 bg-stone-700/60 rounded-lg px-4 py-2">
                  <Truck className="w-4 h-4 text-stone-400" />
                  <div>
                    <p className="text-stone-400 text-xs">Est. Weight</p>
                    <p className="font-medium">
                      {formatWeight(result.estimatedWeight)}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Materials Table */}
            <div className="bg-white rounded-2xl shadow-sm border border-stone-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-stone-100">
                <h2 className="text-lg font-semibold text-stone-800">
                  Material Breakdown
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-stone-50 text-stone-500 text-xs uppercase tracking-wider">
                      <th className="px-6 py-3 font-medium">Material</th>
                      <th className="px-6 py-3 font-medium text-right">Qty</th>
                      <th className="px-6 py-3 font-medium">Unit</th>
                      <th className="px-6 py-3 font-medium text-right">
                        Unit Price
                      </th>
                      <th className="px-6 py-3 font-medium text-right">
                        Subtotal
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {result.materials.map((item, idx) => (
                      <tr
                        key={idx}
                        className="text-sm text-stone-700 hover:bg-stone-50/50 transition-colors"
                      >
                        <td className="px-6 py-3.5 font-medium text-stone-900">
                          {item.name}
                          {item.note && (
                            <span className="block text-xs text-stone-400 mt-0.5">
                              {item.note}
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-3.5 text-right tabular-nums">
                          {item.qty}
                        </td>
                        <td className="px-6 py-3.5">{item.unit}</td>
                        <td className="px-6 py-3.5 text-right tabular-nums">
                          {formatCurrency(item.unitPrice)}
                        </td>
                        <td className="px-6 py-3.5 text-right tabular-nums font-medium">
                          {formatCurrency(item.subtotal)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="bg-stone-50 font-semibold text-stone-900">
                      <td className="px-6 py-4" colSpan={4}>
                        Total Estimated Cost
                      </td>
                      <td className="px-6 py-4 text-right tabular-nums text-lg">
                        {formatCurrency(result.totalMaterialsCost)}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            {/* 20-Year Cost Comparison */}
            <div className="bg-white rounded-2xl shadow-sm border border-stone-200 p-6 sm:p-8">
              <h2 className="text-lg font-semibold text-stone-800 mb-1">
                20-Year Cost Comparison
              </h2>
              <p className="text-sm text-stone-500 mb-6">
                Concrete is a one-time cost. Wood and vinyl require ongoing
                maintenance and replacement.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Concrete */}
                <div className="relative rounded-xl border-2 border-stone-700 bg-stone-800 text-white p-5">
                  <div className="absolute -top-3 left-4">
                    <span className="inline-flex items-center gap-1 bg-stone-700 text-white text-xs font-semibold px-2.5 py-0.5 rounded-full">
                      <ShieldCheck className="w-3 h-3" />
                      Best Value
                    </span>
                  </div>
                  <p className="text-stone-400 text-sm font-medium mt-2">
                    Concrete Ranch Rail
                  </p>
                  <p className="text-2xl font-bold mt-1">
                    {formatCurrency(result.concreteCost20yr)}
                  </p>
                  <ul className="mt-3 space-y-1 text-xs text-stone-300">
                    <li>One-time purchase</li>
                    <li>Zero maintenance</li>
                    <li>40+ year lifespan</li>
                  </ul>
                </div>

                {/* Wood */}
                <div className="rounded-xl border border-stone-200 bg-white p-5">
                  <p className="text-stone-500 text-sm font-medium">
                    Wood Split Rail
                  </p>
                  <p className="text-2xl font-bold text-stone-800 mt-1">
                    {formatCurrency(result.woodSplitRailCost20yr)}
                  </p>
                  <ul className="mt-3 space-y-1 text-xs text-stone-500">
                    <li>Initial installation</li>
                    <li>4 re-staining cycles</li>
                    <li>Full replacement at ~12 yrs</li>
                  </ul>
                </div>

                {/* Vinyl */}
                <div className="rounded-xl border border-stone-200 bg-white p-5">
                  <p className="text-stone-500 text-sm font-medium">
                    Vinyl Ranch Rail
                  </p>
                  <p className="text-2xl font-bold text-stone-800 mt-1">
                    {formatCurrency(result.vinylRanchRailCost20yr)}
                  </p>
                  <ul className="mt-3 space-y-1 text-xs text-stone-500">
                    <li>Initial installation</li>
                    <li>Yellows and cracks over time</li>
                    <li>Partial replacement at ~15 yrs</li>
                  </ul>
                </div>
              </div>

              {/* Savings callout */}
              <div className="mt-6 bg-green-50 border border-green-200 rounded-xl p-4 flex items-start gap-3">
                <Scale className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-green-800">
                    Save {formatCurrency(result.savings20yrVsWood)} over 20 years
                    vs. wood
                  </p>
                  <p className="text-xs text-green-700 mt-0.5">
                    Concrete pays for itself through zero maintenance and no
                    replacement costs.
                  </p>
                </div>
              </div>
            </div>

            {/* Next Steps */}
            <div className="bg-white rounded-2xl shadow-sm border border-stone-200 p-6 sm:p-8">
              <h2 className="text-lg font-semibold text-stone-800 mb-4">
                Next Steps
              </h2>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/quote"
                  className="flex-1 flex items-center justify-center gap-2 bg-stone-800 text-white font-semibold py-3.5 rounded-xl hover:bg-stone-900 transition-colors"
                >
                  Get Exact Pricing
                  <ChevronRight className="w-4 h-4" />
                </Link>
                <a
                  href="tel:6892198009"
                  className="flex-1 flex items-center justify-center gap-2 border-2 border-stone-300 text-stone-800 font-semibold py-3.5 rounded-xl hover:bg-stone-50 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  Call (689) 219-8009
                </a>
              </div>
              <button
                type="button"
                onClick={handleRecalculate}
                className="mt-4 w-full flex items-center justify-center gap-2 text-stone-500 text-sm font-medium hover:text-stone-700 transition-colors py-2"
              >
                <RotateCcw className="w-4 h-4" />
                Recalculate with Different Specs
              </button>
            </div>
          </div>
        )}

        {/* Notes Section */}
        <div className="mt-12 border-t border-stone-200 pt-10">
          <h3 className="text-sm font-semibold text-stone-500 uppercase tracking-wider mb-4 flex items-center gap-2">
            <Info className="w-4 h-4" />
            Installation Notes
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                text: "Posts require a minimum 2 ft burial depth for stability and wind load compliance.",
              },
              {
                text: "Rails slot directly into routed posts \u2014 no mortar or adhesive required.",
              },
              {
                text: "Stain color options available: natural gray, sandstone, walnut, and weathered cedar.",
              },
              {
                text: "Contractor and wholesale pricing available \u2014 call for volume rates.",
              },
            ].map((note, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 bg-stone-100/60 rounded-lg p-4"
              >
                <Fence className="w-4 h-4 text-stone-400 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-stone-600">{note.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
