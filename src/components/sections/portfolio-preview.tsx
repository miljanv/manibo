import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { Button } from "@/components/ui/button";
import { getFeaturedProjects } from "@/content/portfolio";

export function PortfolioPreview() {
  const featured = getFeaturedProjects().slice(0, 6);

  return (
    <section className="section-padding bg-cream dark:bg-charcoal">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeIn className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-bronze">
              Portfolio
            </p>
            <h2 className="font-serif text-3xl font-medium text-charcoal dark:text-cream md:text-4xl lg:text-5xl">
              Izabrani projekti
            </h2>
            <p className="mt-4 max-w-xl text-charcoal/60 dark:text-cream/60">
              Pregled realizovanih radova iz naše proizvodne galerije — svaki
              projekat predstavlja posvećenost kvalitetu i preciznosti.
            </p>
          </div>
          <Button asChild variant="secondary">
            <Link href="/portfolio">
              Svi projekti
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Button>
        </FadeIn>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:grid-rows-2 lg:gap-6">
          {featured.map((project, i) => (
            <FadeIn key={project.slug} delay={i * 0.05}>
              <div className="overflow-hidden rounded-lg">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={project.coverImage}
                    alt={project.altTexts[0]}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PortfolioBanner() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/hero/workshop.jpg"
          alt="Stolarija po meri — Manibo Team radionica"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-charcoal/75" />
      </div>
      <div className="relative section-padding">
        <FadeIn className="mx-auto max-w-3xl px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-medium text-cream md:text-4xl lg:text-5xl">
            Stolarija po meri, prilagođena vašim potrebama
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-cream/75">
            Pregledajte našu galeriju realizovanih projekata — od unikatnog
            nameštaja do kompleksnih enterijerskih rešenja za evropska tržišta.
          </p>
          <Button asChild size="lg" className="mt-8">
            <Link href="/portfolio">Pogledajte portfolio</Link>
          </Button>
        </FadeIn>
      </div>
    </section>
  );
}
