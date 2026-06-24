import Link from "next/link";
import {
  Armchair,
  ChefHat,
  DoorOpen,
  LayoutGrid,
  PenTool,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion/fade-in";
import { Button } from "@/components/ui/button";
import { SectionLink } from "@/components/layout/section-link";
import { services } from "@/content/site-content";

const iconMap: Record<string, LucideIcon> = {
  Armchair,
  ChefHat,
  LayoutGrid,
  DoorOpen,
  TrendingUp,
  PenTool,
};

export function ServicesSection() {
  return (
    <section id="usluge" className="section-padding bg-cream-warm dark:bg-charcoal-light">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeIn className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-bronze">
            Usluge
          </p>
          <h2 className="font-serif text-3xl font-medium text-charcoal dark:text-cream md:text-4xl lg:text-5xl">
            Naše usluge
          </h2>
          <p className="mt-4 text-charcoal/60 dark:text-cream/60">
            Finalna proizvodnja drveta — od unikatnog nameštaja do kompleksnih
            enterijerskih projekata, sa fokusom na kvalitet i preciznost.
          </p>
        </FadeIn>

        <StaggerContainer className="grid auto-rows-fr gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = iconMap[service.icon] ?? Armchair;
            return (
              <StaggerItem key={service.id} className="h-full">
                <article className="flex h-full flex-col rounded-lg border border-charcoal/8 bg-cream p-6 shadow-sm transition-shadow hover:shadow-md dark:border-cream/8 dark:bg-charcoal">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-bronze/10">
                      <Icon
                        className="h-5 w-5 text-bronze"
                        strokeWidth={1.5}
                      />
                    </div>
                    <h3 className="font-serif text-xl text-charcoal dark:text-cream">
                      {service.title}
                    </h3>
                  </div>

                  <p className="mb-6 flex-1 text-sm leading-relaxed text-charcoal/60 dark:text-cream/60">
                    {service.description}
                  </p>

                  <ul className="mb-6 flex min-h-[2rem] flex-wrap gap-2">
                    {service.highlights.map((h) => (
                      <li
                        key={h}
                        className="rounded-full bg-charcoal/5 px-2.5 py-0.5 text-xs text-charcoal/60 dark:bg-cream/5 dark:text-cream/60"
                      >
                        {h}
                      </li>
                    ))}
                  </ul>

                  <Button asChild variant="secondary" size="sm" className="w-fit">
                      <SectionLink href="/#kontakt">Zatražite ponudu</SectionLink>
                  </Button>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
