import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion/fade-in";
import { processSteps } from "@/content/site-content";

export function ProcessSection() {
  return (
    <section id="proces" className="section-padding bg-charcoal text-cream">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeIn className="mx-auto mb-16 max-w-2xl text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-bronze">
            Proces
          </p>
          <h2 className="font-serif text-3xl font-medium md:text-4xl lg:text-5xl">
            Od ideje do realizacije
          </h2>
          <p className="mt-4 text-cream/60">
            Strukturiran pristup koji garantuje kvalitet u svakoj fazi —
            od prvog razgovora do finalne isporuke.
          </p>
        </FadeIn>

        <StaggerContainer className="grid gap-8 md:grid-cols-5">
          {processSteps.map((step) => (
            <StaggerItem key={step.step}>
              <div className="relative">
                <span className="mb-4 block font-serif text-5xl font-light text-bronze/40">
                  {String(step.step).padStart(2, "0")}
                </span>
                <h3 className="mb-3 font-medium">{step.title}</h3>
                <p className="text-sm leading-relaxed text-cream/60">
                  {step.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
