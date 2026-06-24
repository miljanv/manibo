import Image from "next/image";
import { FadeIn } from "@/components/motion/fade-in";
import { aboutContent } from "@/content/site-content";
import { EXPORT_MARKETS } from "@/lib/constants";

export function AboutSection() {
  return (
    <section id="o-nama" className="section-padding bg-cream dark:bg-charcoal">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <FadeIn>
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-bronze">
              {aboutContent.label}
            </p>
            <h2 className="font-serif text-3xl font-medium leading-tight text-charcoal dark:text-cream md:text-4xl lg:text-5xl">
              {aboutContent.title}
            </h2>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-charcoal/70 dark:text-cream/70">
              {aboutContent.paragraphs.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
            <blockquote className="mt-8 border-l-2 border-bronze pl-6 italic text-charcoal/80 dark:text-cream/80">
              {aboutContent.philosophy}
            </blockquote>

            <div className="mt-10">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-charcoal/50 dark:text-cream/50">
                Tržišta izvoza
              </p>
              <div className="flex flex-wrap gap-2">
                {EXPORT_MARKETS.map((market) => (
                  <span
                    key={market}
                    className="rounded-full border border-charcoal/10 px-3 py-1 text-xs text-charcoal/70 dark:border-cream/10 dark:text-cream/70"
                  >
                    {market}
                  </span>
                ))}
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.2} direction="left">
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
              <Image
                src={aboutContent.image}
                alt={aboutContent.imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-charcoal/10 dark:ring-cream/10" />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
