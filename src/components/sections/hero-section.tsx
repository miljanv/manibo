"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Armchair, Factory, Globe, Home, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionLink } from "@/components/layout/section-link";
import { featureCards, heroContent } from "@/content/site-content";

const iconMap: Record<string, LucideIcon> = {
  Armchair,
  Home,
  Globe,
  Factory,
};

export function HeroSection() {
  return (
    <section className="relative bg-charcoal">
      <div className="relative lg:min-h-screen">
        <div className="absolute inset-0">
          <Image
            src="/images/hero/production.jpg"
            alt="Radionica za preradu drveta — Manibo Team proizvodnja"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/50 to-charcoal/95" />
        </div>

        <div className="relative mx-auto flex max-w-7xl flex-col justify-center px-6 pb-10 pt-28 sm:px-8 sm:pt-32 lg:min-h-screen lg:pb-56">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="max-w-3xl"
          >
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-bronze sm:mb-4 sm:text-sm">
              Manibo Team · Novi Sad
            </p>
            <h1 className="font-serif text-3xl font-medium leading-[1.1] tracking-tight text-cream sm:text-5xl md:text-6xl lg:text-7xl">
              {heroContent.headline}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-cream/80 sm:mt-6 sm:text-lg md:text-xl">
              {heroContent.subheadline}
            </p>
            <div className="mt-8 flex flex-col items-start gap-2.5 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-3">
              <Button
                asChild
                size="lg"
                className="h-10 px-5 text-sm sm:h-12 sm:px-8 sm:text-base"
              >
                <SectionLink href="/#kontakt">
                  {heroContent.ctaPrimary}
                </SectionLink>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-10 border-cream/30 px-5 text-sm text-cream hover:bg-cream hover:text-charcoal sm:h-12 sm:px-8 sm:text-base"
              >
                <Link href="/portfolio">{heroContent.ctaSecondary}</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="relative z-10 border-t border-cream/10 bg-charcoal lg:absolute lg:bottom-0 lg:left-0 lg:right-0 lg:border-0 lg:bg-transparent">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-3 px-6 py-8 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-6 lg:px-8 lg:pb-12 lg:pt-0">
          {featureCards.map((card, i) => {
            const Icon = iconMap[card.icon] ?? Armchair;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.08, duration: 0.5 }}
                className="rounded-lg bg-charcoal/90 p-4 backdrop-blur-sm sm:p-5 lg:bg-charcoal/95 lg:p-6"
              >
                <Icon
                  className="mb-3 h-5 w-5 text-bronze sm:mb-4 sm:h-6 sm:w-6"
                  strokeWidth={1.5}
                />
                <h3 className="mb-1.5 text-sm font-medium text-cream sm:mb-2 sm:text-base">
                  {card.title}
                </h3>
                <p className="text-xs leading-relaxed text-cream/60 sm:text-sm">
                  {card.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
