import type { Metadata } from "next";
import { FadeIn } from "@/components/motion/fade-in";
import { PortfolioGrid } from "@/components/portfolio/portfolio-components";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Galerija realizovanih projekata Manibo Team — finalna proizvodnja drveta, nameštaj po meri, enterijer i izvoz u Evropu.",
  openGraph: {
    title: `Portfolio | ${SITE.name}`,
    description:
      "Pregledajte našu galeriju realizovanih stolarskih projekata.",
  },
};

export default function PortfolioPage() {
  return (
    <div className="section-padding pt-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeIn className="mb-16 max-w-2xl">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-bronze">
            Portfolio
          </p>
          <h1 className="font-serif text-4xl font-medium text-charcoal dark:text-cream md:text-5xl lg:text-6xl">
            Galerija proizvoda
          </h1>
          <p className="mt-4 text-lg text-charcoal/60 dark:text-cream/60">
            Pregled realizovanih projekata iz naše proizvodne galerije — svaki
            rad predstavlja posvećenost kvalitetu, preciznosti i evropskim
            standardima.
          </p>
        </FadeIn>

        <PortfolioGrid />
      </div>
    </div>
  );
}
