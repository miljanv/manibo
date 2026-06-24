"use client";

import { useEffect, useRef, useState } from "react";
import { FadeIn } from "@/components/motion/fade-in";
import { stats } from "@/content/site-content";
import { trustSection } from "@/content/site-content";
import { CheckCircle2 } from "lucide-react";

function AnimatedStat({
  value,
  suffix,
  label,
}: {
  value: string;
  suffix?: string;
  label: string;
}) {
  const [display, setDisplay] = useState("0");
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const numeric = parseFloat(value.replace(/[^0-9.]/g, ""));
          if (isNaN(numeric)) {
            setDisplay(value);
            return;
          }
          const duration = 1500;
          const start = performance.now();
          const animate = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(numeric * eased);
            setDisplay(
              value.includes(".")
                ? current.toLocaleString("sr-RS")
                : current.toLocaleString("sr-RS")
            );
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="text-center">
      <p className="font-serif text-4xl font-medium text-charcoal dark:text-cream md:text-5xl">
        {display}
        {suffix && (
          <span className="text-2xl text-bronze md:text-3xl">{suffix}</span>
        )}
      </p>
      <p className="mt-2 text-sm text-charcoal/60 dark:text-cream/60">
        {label}
      </p>
    </div>
  );
}

export function StatsSection() {
  return (
    <>
      <section className="section-padding bg-cream-warm dark:bg-charcoal-light">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <AnimatedStat
                key={stat.label}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-cream dark:bg-charcoal">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <FadeIn>
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div>
                <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-bronze">
                  {trustSection.label}
                </p>
                <h2 className="font-serif text-3xl font-medium text-charcoal dark:text-cream md:text-4xl">
                  {trustSection.title}
                </h2>
                <p className="mt-4 leading-relaxed text-charcoal/70 dark:text-cream/70">
                  {trustSection.description}
                </p>
              </div>
              <ul className="space-y-4">
                {trustSection.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-bronze"
                      strokeWidth={1.5}
                    />
                    <span className="text-charcoal/80 dark:text-cream/80">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
