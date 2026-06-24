"use client";

import { useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactContent } from "@/content/site-content";
import { CONTACT } from "@/lib/constants";

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="kontakt" className="section-padding bg-cream-warm dark:bg-charcoal-light">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2">
          <FadeIn>
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-bronze">
              {contactContent.label}
            </p>
            <h2 className="font-serif text-3xl font-medium text-charcoal dark:text-cream md:text-4xl lg:text-5xl">
              {contactContent.title}
            </h2>
            <p className="mt-4 leading-relaxed text-charcoal/70 dark:text-cream/70">
              {contactContent.description}
            </p>

            <div className="mt-10 space-y-6">
              {CONTACT.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-4 text-charcoal/80 transition-colors hover:text-bronze dark:text-cream/80"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-bronze/10">
                    <Phone className="h-4 w-4 text-bronze" />
                  </div>
                  <span>{phone}</span>
                </a>
              ))}
              <a
                href={`mailto:${CONTACT.email}`}
                className="flex items-center gap-4 text-charcoal/80 transition-colors hover:text-bronze dark:text-cream/80"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-bronze/10">
                  <Mail className="h-4 w-4 text-bronze" />
                </div>
                <span>{CONTACT.email}</span>
              </a>
              <div className="flex items-start gap-4 text-charcoal/80 dark:text-cream/80">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-bronze/10">
                  <MapPin className="h-4 w-4 text-bronze" />
                </div>
                <div>
                  <p className="font-medium">Kancelarija</p>
                  <p className="text-sm text-charcoal/60 dark:text-cream/60">
                    {CONTACT.office.full}
                  </p>
                  <p className="mt-3 font-medium">Proizvodnja</p>
                  <p className="text-sm text-charcoal/60 dark:text-cream/60">
                    {CONTACT.production.full}
                  </p>
                  <p className="mt-1 text-xs text-charcoal/50 dark:text-cream/50">
                    {CONTACT.production.note}
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.15} direction="left">
            {submitted ? (
              <div className="flex h-full items-center justify-center rounded-lg border border-bronze/20 bg-bronze/5 p-12 text-center">
                <p className="font-serif text-xl text-charcoal dark:text-cream">
                  {contactContent.form.success}
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-6 rounded-lg border border-charcoal/8 bg-cream p-8 shadow-sm dark:border-cream/8 dark:bg-charcoal"
              >
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">{contactContent.form.name}</Label>
                    <Input id="name" name="name" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">{contactContent.form.phone}</Label>
                    <Input id="phone" name="phone" type="tel" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">{contactContent.form.email}</Label>
                  <Input id="email" name="email" type="email" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">{contactContent.form.message}</Label>
                  <Textarea id="message" name="message" required />
                </div>
                <Button type="submit" size="lg" className="w-full sm:w-auto">
                  {contactContent.form.submit}
                </Button>
              </form>
            )}
          </FadeIn>
        </div>

        <FadeIn delay={0.2} className="mt-16 overflow-hidden rounded-lg">
          <iframe
            src={CONTACT.mapEmbed}
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Manibo Team lokacija na mapi"
            className="rounded-lg"
          />
        </FadeIn>
      </div>
    </section>
  );
}
