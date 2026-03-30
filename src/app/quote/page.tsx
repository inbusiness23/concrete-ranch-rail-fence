"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  Send,
  ArrowRight,
} from "lucide-react";

export default function QuotePage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    projectType: "",
    linearFeet: "",
    railConfig: "3-rail",
    colorPreference: "",
    installation: "materials-only",
    message: "",
  });

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <div className="max-w-lg text-center">
          <CheckCircle2 size={56} className="text-green-500 mx-auto mb-6" />
          <h1 className="text-3xl font-bold text-stone-900 mb-3">
            Thank You!
          </h1>
          <p className="text-stone-600 text-lg mb-2">
            Your quote request has been submitted. Our team will review your
            project details and get back to you within one business day.
          </p>
          <p className="text-stone-500 text-sm mb-8">
            Need an answer sooner? Call us directly at{" "}
            <a
              href="tel:6892198009"
              className="text-stone-900 font-semibold hover:underline"
            >
              (689) 219-8009
            </a>
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="btn-primary">
              Back to Home
            </Link>
            <Link href="/products" className="btn-secondary">
              Browse Products
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Hero */}
      <section className="bg-stone-50 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-20 text-center">
          <h1 className="section-heading">Get a Free Quote</h1>
          <p className="section-sub text-lg mt-4">
            Tell us about your project and we will prepare a detailed quote for
            concrete ranch rail fence materials — delivered to your site.
          </p>
        </div>
      </section>

      {/* Form + Sidebar */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="firstName"
                    className="block text-sm font-semibold text-stone-700 mb-1.5"
                  >
                    First Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    required
                    value={form.firstName}
                    onChange={handleChange}
                    className="w-full border border-stone-300 rounded-lg px-4 py-2.5 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 transition-colors"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label
                    htmlFor="lastName"
                    className="block text-sm font-semibold text-stone-700 mb-1.5"
                  >
                    Last Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    required
                    value={form.lastName}
                    onChange={handleChange}
                    className="w-full border border-stone-300 rounded-lg px-4 py-2.5 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 transition-colors"
                    placeholder="Smith"
                  />
                </div>
              </div>

              {/* Contact Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-stone-700 mb-1.5"
                  >
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    className="w-full border border-stone-300 rounded-lg px-4 py-2.5 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-semibold text-stone-700 mb-1.5"
                  >
                    Phone <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    className="w-full border border-stone-300 rounded-lg px-4 py-2.5 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 transition-colors"
                    placeholder="(555) 123-4567"
                  />
                </div>
              </div>

              {/* Project Type + Linear Feet */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="projectType"
                    className="block text-sm font-semibold text-stone-700 mb-1.5"
                  >
                    Project Type <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    required
                    value={form.projectType}
                    onChange={handleChange}
                    className="w-full border border-stone-300 rounded-lg px-4 py-2.5 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 transition-colors bg-white"
                  >
                    <option value="">Select project type...</option>
                    <option value="residential">Residential</option>
                    <option value="farm-ranch">Farm &amp; Ranch</option>
                    <option value="commercial">Commercial</option>
                    <option value="hoa-community">HOA Community</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="linearFeet"
                    className="block text-sm font-semibold text-stone-700 mb-1.5"
                  >
                    Estimated Linear Feet
                  </label>
                  <input
                    type="number"
                    id="linearFeet"
                    name="linearFeet"
                    min="1"
                    value={form.linearFeet}
                    onChange={handleChange}
                    className="w-full border border-stone-300 rounded-lg px-4 py-2.5 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 transition-colors"
                    placeholder="e.g. 200"
                  />
                </div>
              </div>

              {/* Rail Configuration */}
              <fieldset>
                <legend className="block text-sm font-semibold text-stone-700 mb-3">
                  Rail Configuration <span className="text-red-500">*</span>
                </legend>
                <div className="flex flex-wrap gap-4">
                  {[
                    { value: "2-rail", label: "2-Rail ($34/ft)", height: "~3 ft" },
                    { value: "3-rail", label: "3-Rail ($37/ft)", height: "~4.5 ft" },
                    { value: "4-rail", label: "4-Rail ($40/ft)", height: "~5.5 ft" },
                  ].map((option) => (
                    <label
                      key={option.value}
                      className={`flex-1 min-w-[140px] cursor-pointer border-2 rounded-lg p-4 text-center transition-colors ${
                        form.railConfig === option.value
                          ? "border-amber-500 bg-amber-50"
                          : "border-stone-200 bg-white hover:border-stone-300"
                      }`}
                    >
                      <input
                        type="radio"
                        name="railConfig"
                        value={option.value}
                        checked={form.railConfig === option.value}
                        onChange={handleChange}
                        className="sr-only"
                      />
                      <div className="font-bold text-stone-900 text-sm">
                        {option.label}
                      </div>
                      <div className="text-xs text-stone-500 mt-0.5">
                        {option.height}
                      </div>
                    </label>
                  ))}
                </div>
              </fieldset>

              {/* Color Preference */}
              <div>
                <label
                  htmlFor="colorPreference"
                  className="block text-sm font-semibold text-stone-700 mb-1.5"
                >
                  Color Preference
                </label>
                <select
                  id="colorPreference"
                  name="colorPreference"
                  value={form.colorPreference}
                  onChange={handleChange}
                  className="w-full border border-stone-300 rounded-lg px-4 py-2.5 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 transition-colors bg-white"
                >
                  <option value="">Select color...</option>
                  <option value="natural-wood">Natural Wood</option>
                  <option value="cedar">Cedar</option>
                  <option value="weathered-barnwood">Weathered Barnwood</option>
                  <option value="custom">Custom</option>
                </select>
              </div>

              {/* Installation */}
              <fieldset>
                <legend className="block text-sm font-semibold text-stone-700 mb-3">
                  Installation <span className="text-red-500">*</span>
                </legend>
                <div className="flex flex-wrap gap-4">
                  {[
                    {
                      value: "materials-only",
                      label: "Materials Only",
                      desc: "I have my own installer",
                    },
                    {
                      value: "materials-install",
                      label: "Materials + Install Quote",
                      desc: "Connect me with an installer",
                    },
                  ].map((option) => (
                    <label
                      key={option.value}
                      className={`flex-1 min-w-[200px] cursor-pointer border-2 rounded-lg p-4 transition-colors ${
                        form.installation === option.value
                          ? "border-amber-500 bg-amber-50"
                          : "border-stone-200 bg-white hover:border-stone-300"
                      }`}
                    >
                      <input
                        type="radio"
                        name="installation"
                        value={option.value}
                        checked={form.installation === option.value}
                        onChange={handleChange}
                        className="sr-only"
                      />
                      <div className="font-bold text-stone-900 text-sm">
                        {option.label}
                      </div>
                      <div className="text-xs text-stone-500 mt-0.5">
                        {option.desc}
                      </div>
                    </label>
                  ))}
                </div>
              </fieldset>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold text-stone-700 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  className="w-full border border-stone-300 rounded-lg px-4 py-2.5 text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 transition-colors resize-y"
                  placeholder="Tell us about your project — property type, terrain, timeline, special requirements..."
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="btn-cta w-full sm:w-auto justify-center text-base py-4 px-10"
              >
                <Send size={18} />
                Submit Quote Request
              </button>
            </form>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 space-y-6">
              {/* Contact Info */}
              <div className="bg-white rounded-xl border border-stone-200 p-6">
                <h3 className="font-bold text-stone-900 mb-4">Contact Us</h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <Phone
                      size={16}
                      className="text-amber-500 mt-0.5 flex-shrink-0"
                    />
                    <div>
                      <p className="text-sm font-semibold text-stone-900">
                        Phone
                      </p>
                      <a
                        href="tel:6892198009"
                        className="text-sm text-stone-600 hover:text-stone-900 transition-colors"
                      >
                        (689) 219-8009
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail
                      size={16}
                      className="text-amber-500 mt-0.5 flex-shrink-0"
                    />
                    <div>
                      <p className="text-sm font-semibold text-stone-900">
                        Email
                      </p>
                      <a
                        href="mailto:info@topfencesupply.com"
                        className="text-sm text-stone-600 hover:text-stone-900 transition-colors"
                      >
                        info@topfencesupply.com
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin
                      size={16}
                      className="text-amber-500 mt-0.5 flex-shrink-0"
                    />
                    <div>
                      <p className="text-sm font-semibold text-stone-900">
                        Address
                      </p>
                      <p className="text-sm text-stone-600">
                        2215 Griffin Road
                        <br />
                        Leesburg, FL 34748
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock
                      size={16}
                      className="text-amber-500 mt-0.5 flex-shrink-0"
                    />
                    <div>
                      <p className="text-sm font-semibold text-stone-900">
                        Hours
                      </p>
                      <p className="text-sm text-stone-600">
                        Mon-Fri: 7am - 5pm
                        <br />
                        Saturday: 8am - 1pm
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* What Happens Next */}
              <div className="bg-stone-50 rounded-xl border border-stone-200 p-6">
                <h3 className="font-bold text-stone-900 mb-4">
                  What Happens Next
                </h3>
                <ol className="space-y-3">
                  {[
                    "We review your project details within 1 business day",
                    "Our team prepares a detailed material quote with quantities",
                    "We call you to discuss pricing, delivery, and timeline",
                  ].map((step, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-6 h-6 bg-stone-800 text-white rounded-full flex items-center justify-center text-xs font-bold">
                        {i + 1}
                      </div>
                      <p className="text-sm text-stone-600">{step}</p>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Calculator Link */}
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
                <h3 className="font-bold text-stone-900 mb-2">
                  Not Sure How Much You Need?
                </h3>
                <p className="text-sm text-stone-600 mb-3">
                  Use our material calculator to estimate post counts, rail
                  quantities, and total costs before submitting your quote.
                </p>
                <Link
                  href="/calculator"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-stone-900 hover:text-amber-700 transition-colors"
                >
                  Open Calculator
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
