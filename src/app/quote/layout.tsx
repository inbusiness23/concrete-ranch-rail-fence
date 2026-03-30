import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Get a Free Quote",
  description:
    "Request a free quote for concrete ranch rail fence materials. Tell us your project details and we will prepare a detailed material estimate with contractor pricing.",
  keywords: [
    "concrete fence quote Florida",
    "concrete ranch rail pricing",
    "fence material quote",
    "Top Fence Supply quote",
  ],
};

export default function QuoteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
