import Image from "next/image";
import Link from "next/link";
import {
  Flame,
  Bug,
  CloudRain,
  Timer,
  Shield,
  TreePine,
  Phone,
  Calculator,
  FileText,
  Home,
  Building2,
  Tractor,
  Check,
  X,
  ChevronRight,
  Star,
} from "lucide-react";

const PHONE_NUMBER = "(689) 219-8009";
const PHONE_HREF = "tel:+16892198009";

const benefits = [
  {
    icon: Flame,
    title: "Fireproof",
    description:
      "Non-combustible precast concrete rated for wildfire zones. Protects your property where wood fails.",
  },
  {
    icon: Bug,
    title: "Termite-Proof",
    description:
      "Concrete is completely immune to termites, carpenter ants, and all wood-boring insects.",
  },
  {
    icon: CloudRain,
    title: "Rot & Weather-Proof",
    description:
      "Engineered to withstand Florida's heat, humidity, hurricanes, and UV exposure without degradation.",
  },
  {
    icon: Timer,
    title: "Zero Maintenance 40+ Years",
    description:
      "No staining, sealing, painting, or replacing. Install it once and forget it for decades.",
  },
  {
    icon: Shield,
    title: "Steel-Reinforced Strength",
    description:
      "5,000 PSI concrete with internal rebar and fiber mesh reinforcement for structural integrity.",
  },
  {
    icon: TreePine,
    title: "Authentic Wood-Grain Texture",
    description:
      "Cast from real wood molds for a natural split-rail appearance that looks like timber.",
  },
];

const configurations = [
  {
    rails: 2,
    price: "$34",
    height: "~3 ft",
    badge: null,
    description:
      "Clean two-rail profile ideal for property lines, decorative borders, and open pasture delineation.",
  },
  {
    rails: 3,
    price: "$37",
    height: "~4.5 ft",
    badge: "Most Popular",
    description:
      "The classic ranch rail look. Perfect balance of visibility, containment, and curb appeal.",
  },
  {
    rails: 4,
    price: "$40",
    height: "~5.5 ft",
    badge: null,
    description:
      "Maximum rail coverage for enhanced privacy, livestock containment, and estate perimeters.",
  },
];

const comparisonRows = [
  {
    feature: "Lifespan",
    concrete: "40+ years",
    wood: "10–15 years",
  },
  {
    feature: "Maintenance",
    concrete: "None — ever",
    wood: "Stain/seal every 3–5 years",
  },
  {
    feature: "Termites",
    concrete: "Immune",
    wood: "Vulnerable",
  },
  {
    feature: "Fire Rating",
    concrete: "Non-combustible",
    wood: "Flammable",
  },
  {
    feature: "Installation",
    concrete: "Slot-in system, no mortar",
    wood: "Nails, screws, brackets",
  },
  {
    feature: "20-Year Cost",
    concrete: "$34–40/ft (one-time)",
    wood: "$45–75/ft (with maintenance + replacement)",
  },
];

const customerTypes = [
  {
    icon: Tractor,
    title: "Horse Farms & Ranches",
    description:
      "Built for equestrian and agricultural properties that need durable, livestock-safe fencing without the upkeep of traditional wood rail.",
  },
  {
    icon: Home,
    title: "Estate Properties",
    description:
      "Elevate curb appeal with the timeless look of wood rail fencing backed by the permanence of concrete. Perfect for acreage and luxury homes.",
  },
  {
    icon: Building2,
    title: "HOA & Commercial",
    description:
      "Uniform appearance across developments with zero community maintenance burden. Ideal for entrances, common areas, and commercial boundaries.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ─── HERO ─── */}
      <section className="relative overflow-hidden bg-stone-900">
        <div className="absolute inset-0">
          <Image
            src="/images/concrete-ranch-rail-hero.jpg"
            alt="Concrete ranch rail fence installed on a Florida property"
            fill
            className="object-cover opacity-30"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-900 via-stone-900/80 to-stone-900/40" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
          <div className="max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-amber-500">
              Florida&apos;s Authorized Distributor
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Concrete Ranch Rail Fence
            </h1>
            <p className="mt-4 text-xl font-medium text-stone-200 sm:text-2xl">
              Looks Like Wood. Lasts Like Concrete.
            </p>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone-300">
              Precast concrete fencing with authentic wood-grain texture, zero
              lifetime maintenance, and a 40+ year lifespan. Immune to fire,
              termites, and rot — engineered for Florida&apos;s toughest
              conditions.
            </p>

            {/* CTAs */}
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/quote"
                className="inline-flex items-center justify-center rounded-lg bg-amber-500 px-8 py-4 text-base font-semibold text-stone-900 shadow-lg transition-colors hover:bg-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
              >
                <FileText className="mr-2 h-5 w-5" />
                Get a Free Quote
              </Link>
              <Link
                href="/calculator"
                className="inline-flex items-center justify-center rounded-lg border-2 border-stone-400 px-8 py-4 text-base font-semibold text-white transition-colors hover:border-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Calculator className="mr-2 h-5 w-5" />
                Calculate Materials
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-14 grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-8">
              {[
                { value: "40+", label: "Year Lifespan" },
                { value: "5,000", label: "PSI Strength" },
                { value: "Zero", label: "Maintenance" },
                { value: "$34–40", label: "Per Linear Ft" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-bold text-amber-500 sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm text-stone-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── KEY BENEFITS ─── */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
              Built to Outlast Everything
            </h2>
            <p className="mt-4 text-lg text-stone-600">
              Every panel is steel-reinforced, UV-stable, and engineered to
              perform in Florida&apos;s harshest conditions — decade after
              decade.
            </p>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={benefit.title}
                  className="rounded-xl border border-stone-200 bg-stone-50 p-8 transition-shadow hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-amber-500/10">
                    <Icon className="h-6 w-6 text-amber-600" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-stone-900">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-stone-600">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── CONFIGURATIONS ─── */}
      <section className="bg-stone-900 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Choose Your Configuration
            </h2>
            <p className="mt-4 text-lg text-stone-400">
              All configurations use the same 5,000 PSI steel-reinforced
              concrete with authentic wood-grain texture.
            </p>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-3">
            {configurations.map((config) => (
              <div
                key={config.rails}
                className={`relative rounded-2xl border p-8 transition-shadow hover:shadow-2xl ${
                  config.badge
                    ? "border-amber-500 bg-stone-800 shadow-lg shadow-amber-500/10"
                    : "border-stone-700 bg-stone-800"
                }`}
              >
                {config.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center rounded-full bg-amber-500 px-4 py-1 text-xs font-bold uppercase tracking-wider text-stone-900">
                      <Star className="mr-1 h-3 w-3" />
                      {config.badge}
                    </span>
                  </div>
                )}

                <div className="text-center">
                  <p className="text-5xl font-bold text-white">
                    {config.rails}
                  </p>
                  <p className="mt-1 text-sm font-medium uppercase tracking-wider text-stone-400">
                    Rail
                  </p>
                </div>

                <div className="mt-6 flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold text-amber-500">
                    {config.price}
                  </span>
                  <span className="text-stone-400">/ft</span>
                </div>

                <p className="mt-2 text-center text-sm text-stone-400">
                  Height: {config.height}
                </p>

                <p className="mt-6 text-center text-stone-300">
                  {config.description}
                </p>

                <Link
                  href="/quote"
                  className={`mt-8 flex w-full items-center justify-center rounded-lg px-6 py-3 text-sm font-semibold transition-colors ${
                    config.badge
                      ? "bg-amber-500 text-stone-900 hover:bg-amber-400"
                      : "bg-stone-700 text-white hover:bg-stone-600"
                  }`}
                >
                  Get a Quote
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── COMPARISON TABLE ─── */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
              Concrete vs. Wood — Side by Side
            </h2>
            <p className="mt-4 text-lg text-stone-600">
              See why concrete ranch rail is the smarter long-term investment
              for Florida property owners.
            </p>
          </div>

          <div className="mt-16 overflow-hidden rounded-xl border border-stone-200 shadow-sm">
            {/* Table Header */}
            <div className="grid grid-cols-3 bg-stone-800 text-white">
              <div className="px-6 py-4 text-sm font-semibold">Feature</div>
              <div className="px-6 py-4 text-sm font-semibold">
                Concrete Ranch Rail
              </div>
              <div className="px-6 py-4 text-sm font-semibold">
                Wood Split Rail
              </div>
            </div>

            {/* Table Rows */}
            {comparisonRows.map((row, index) => (
              <div
                key={row.feature}
                className={`grid grid-cols-3 ${
                  index % 2 === 0 ? "bg-white" : "bg-stone-50"
                }`}
              >
                <div className="px-6 py-4 text-sm font-medium text-stone-900">
                  {row.feature}
                </div>
                <div className="flex items-center gap-2 px-6 py-4 text-sm text-stone-700">
                  <Check className="h-4 w-4 flex-shrink-0 text-green-600" />
                  {row.concrete}
                </div>
                <div className="flex items-center gap-2 px-6 py-4 text-sm text-stone-500">
                  <X className="h-4 w-4 flex-shrink-0 text-red-500" />
                  {row.wood}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CALCULATOR CTA ─── */}
      <section className="bg-stone-100">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl bg-stone-800 shadow-xl">
            <div className="px-8 py-12 sm:px-12 sm:py-16 lg:flex lg:items-center lg:justify-between lg:px-16">
              <div className="max-w-xl">
                <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  Know Exactly What You Need
                </h2>
                <p className="mt-3 text-lg text-stone-300">
                  Use our free material calculator to get an instant estimate
                  based on your linear footage. Posts, rails, and total cost —
                  calculated in seconds.
                </p>
              </div>
              <div className="mt-8 lg:mt-0 lg:ml-12 lg:flex-shrink-0">
                <Link
                  href="/calculator"
                  className="inline-flex items-center rounded-lg bg-amber-500 px-8 py-4 text-base font-semibold text-stone-900 shadow-lg transition-colors hover:bg-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
                >
                  <Calculator className="mr-2 h-5 w-5" />
                  Open Material Calculator
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CUSTOMER TYPES ─── */}
      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
              Who It&apos;s Built For
            </h2>
            <p className="mt-4 text-lg text-stone-600">
              From working ranches to luxury estates, concrete ranch rail
              delivers lasting value across every property type.
            </p>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-3">
            {customerTypes.map((type) => {
              const Icon = type.icon;
              return (
                <div
                  key={type.title}
                  className="group rounded-xl border border-stone-200 bg-white p-8 transition-all hover:border-amber-300 hover:shadow-lg"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-stone-900">
                    <Icon className="h-7 w-7 text-amber-500" />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-stone-900">
                    {type.title}
                  </h3>
                  <p className="mt-3 text-stone-600">{type.description}</p>
                  <Link
                    href="/quote"
                    className="mt-6 inline-flex items-center text-sm font-semibold text-amber-600 transition-colors group-hover:text-amber-500"
                  >
                    Get a Quote
                    <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── FINAL CTA ─── */}
      <section className="bg-stone-900 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready for the Last Fence You&apos;ll Ever Install?
            </h2>
            <p className="mt-6 text-lg text-stone-300">
              Get a free quote from Florida&apos;s authorized concrete ranch
              rail distributor. Wholesale and contractor pricing available.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/quote"
                className="inline-flex items-center justify-center rounded-lg bg-amber-500 px-8 py-4 text-base font-semibold text-stone-900 shadow-lg transition-colors hover:bg-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
              >
                <FileText className="mr-2 h-5 w-5" />
                Get a Free Quote
              </Link>
              <a
                href={PHONE_HREF}
                className="inline-flex items-center justify-center rounded-lg border-2 border-stone-500 px-8 py-4 text-base font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
              >
                <Phone className="mr-2 h-5 w-5" />
                Call {PHONE_NUMBER}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
