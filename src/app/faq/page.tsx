import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, HelpCircle, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Get answers about concrete ranch rail fence: pricing, installation, durability, livestock containment, Florida hurricane performance, contractor pricing, and delivery.",
  keywords: [
    "concrete ranch rail FAQ",
    "concrete fence cost",
    "concrete fence installation questions",
    "concrete ranch rail Florida",
    "precast concrete fence durability",
  ],
};

const faqs = [
  {
    question: "What does concrete ranch rail fence cost?",
    answer:
      "Material pricing starts at $34 per linear foot for 2-rail, $37/ft for 3-rail, and $40/ft for 4-rail. These are materials-only prices. Installation quotes are available upon request. For 100 feet of 3-rail fence, you are looking at approximately $3,700 in materials. Contractor and volume pricing is available — call us for wholesale rates.",
  },
  {
    question: "Does it really look like wood?",
    answer:
      "Yes. Each concrete rail and post is cast from molds taken from real wood, producing a deep wood-grain texture on both sides. From a distance, most people cannot tell the difference between concrete ranch rail and natural timber. Up close, the texture is convincing and consistent across every piece. Multiple stain colors are available to enhance the wood appearance.",
  },
  {
    question: "How is concrete ranch rail fence installed?",
    answer:
      "Posts are set in concrete footings (2 feet deep, 2 bags of 60-lb fast-set per post). After a 24-hour cure, the horizontal rails simply slide into pre-molded slots in the posts from the top. No mortar, adhesive, or mechanical fasteners are needed. The weight of the concrete holds everything in place. A typical 100-foot run can be completed in a day by two people.",
  },
  {
    question: "What configurations are available?",
    answer:
      "Three standard configurations: 2-rail (approximately 3 feet tall, ideal for decorative borders), 3-rail (approximately 4.5 feet, the most popular for horse farms and estates), and 4-rail (approximately 5.5 feet, maximum containment for livestock). Multiple stain colors are available: Natural Wood, Cedar, Weathered Barnwood, and custom colors.",
  },
  {
    question: "Can concrete ranch rail contain livestock?",
    answer:
      "Yes. Every rail and post is rated at 5,000+ PSI and is steel-reinforced. The 3-rail and 4-rail configurations are specifically designed for horse farms, cattle ranches, and other livestock operations. Unlike wood that horses can chew, kick through, or lean until it breaks, concrete ranch rail stands up to animal contact without damage.",
  },
  {
    question: "How does it handle Florida hurricanes and weather?",
    answer:
      "Concrete ranch rail is impervious to rain, humidity, UV exposure, and wind. Posts are set in 2-foot-deep concrete footings that provide excellent wind resistance. Unlike wood that rots in Florida moisture or vinyl that becomes brittle in sun, concrete actually gets stronger over time as it continues to cure. It will not warp, split, crack, or blow over in storms.",
  },
  {
    question: "Is Top Fence Supply an authorized distributor?",
    answer:
      "Yes. Top Fence Supply in Leesburg, Florida is an authorized distributor for The Concrete Fence Company. We stock inventory locally and can fulfill orders for contractors and property owners throughout Central Florida. As a direct distributor, we offer competitive pricing without middleman markups.",
  },
  {
    question: "Do you deliver?",
    answer:
      "Yes. We operate a flatbed truck equipped with a Moffett forklift for on-site material placement. We deliver throughout Central Florida including Lake, Orange, Seminole, Osceola, Volusia, and Sumter counties. Delivery scheduling and pricing depend on distance and order size — call us for a delivery quote.",
  },
  {
    question: "Is contractor pricing available?",
    answer:
      "Yes. We offer wholesale pricing for licensed fence contractors, landscapers, and builders. Volume discounts are available on large orders. Call us at (689) 219-8009 or submit a quote request and mention that you are a contractor to receive wholesale rate information.",
  },
  {
    question: "How does the 20-year cost compare to wood?",
    answer:
      "Concrete ranch rail costs $34-$40 per linear foot one time, with zero maintenance over its 40+ year lifespan. Wood split rail costs $15-$25 per foot initially but requires staining every 2-3 years ($3-5/ft each time), plus full replacement every 7-12 years. Over 20 years, wood costs $45-$75 per foot when you factor in maintenance and replacements. Concrete saves you 30-50% over two decades while looking better the entire time.",
  },
];

export default function FaqPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-stone-50 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 py-16 md:py-20 text-center">
          <h1 className="section-heading">Frequently Asked Questions</h1>
          <p className="section-sub text-lg mt-4">
            Everything you need to know about concrete ranch rail fence —
            pricing, installation, durability, and ordering.
          </p>
        </div>
      </section>

      {/* FAQ List */}
      <section className="max-w-3xl mx-auto px-4 py-16">
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details
              key={index}
              className="group bg-white rounded-xl border border-stone-200 overflow-hidden"
            >
              <summary className="flex items-start gap-3 cursor-pointer p-5 md:p-6 hover:bg-stone-50 transition-colors list-none [&::-webkit-details-marker]:hidden">
                <HelpCircle
                  size={20}
                  className="text-amber-500 mt-0.5 flex-shrink-0 group-open:text-stone-800 transition-colors"
                />
                <span className="text-stone-900 font-semibold text-sm md:text-base leading-snug pr-4">
                  {faq.question}
                </span>
                <span className="ml-auto text-stone-400 group-open:rotate-45 transition-transform text-xl leading-none flex-shrink-0">
                  +
                </span>
              </summary>
              <div className="px-5 md:px-6 pb-5 md:pb-6 pt-0">
                <div className="pl-8 border-l-2 border-stone-100">
                  <p className="text-sm text-stone-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-stone-900 text-white">
        <div className="max-w-4xl mx-auto px-4 py-14 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">
            Still Have Questions?
          </h2>
          <p className="text-stone-300 text-lg max-w-2xl mx-auto mb-8">
            Our team is ready to help. Call us directly or submit a quote
            request and we will get back to you within one business day.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/quote" className="btn-cta">
              Get a Free Quote
              <ArrowRight size={16} />
            </Link>
            <a
              href="tel:6892198009"
              className="inline-flex items-center gap-2 border-2 border-stone-600 hover:border-stone-400 text-white font-semibold py-3.5 px-7 rounded-lg transition-colors"
            >
              <Phone size={16} />
              (689) 219-8009
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
