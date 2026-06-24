import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { SectionLink } from "@/components/layout/section-link";
import { CONTACT, NAV_LINKS, SITE } from "@/lib/constants";
import { footerContent } from "@/content/site-content";

export function Footer() {
  return (
    <footer className="border-t border-charcoal/8 bg-charcoal text-cream dark:border-cream/8">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/images/brand/logo.png"
                alt={`${SITE.name} logo`}
                width={40}
                height={40}
                className="h-9 w-auto brightness-0 invert"
              />
              <span className="font-serif text-lg">{SITE.name}</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-cream/60">
              {footerContent.tagline}
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-bronze">
              Navigacija
            </h3>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <SectionLink
                    href={link.href}
                    className="text-sm text-cream/70 transition-colors hover:text-cream"
                  >
                    {link.label}
                  </SectionLink>
                </li>
              ))}
              <li>
                <Link
                  href="/portfolio"
                  className="text-sm text-cream/70 transition-colors hover:text-cream"
                >
                  Portfolio
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-bronze">
              Kontakt
            </h3>
            <ul className="space-y-3">
              {CONTACT.phones.map((phone) => (
                <li key={phone}>
                  <a
                    href={`tel:${phone.replace(/\s/g, "")}`}
                    className="flex items-center gap-2 text-sm text-cream/70 transition-colors hover:text-cream"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-bronze" />
                    {phone}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="flex items-center gap-2 text-sm text-cream/70 transition-colors hover:text-cream"
                >
                  <Mail className="h-4 w-4 shrink-0 text-bronze" />
                  {CONTACT.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-bronze">
              Lokacije
            </h3>
            <ul className="space-y-3">
              <li className="flex gap-2 text-sm text-cream/70">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-bronze" />
                <span>{CONTACT.office.full}</span>
              </li>
              <li className="flex gap-2 text-sm text-cream/70">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-bronze" />
                <span>{CONTACT.production.full}</span>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-10 bg-cream/10" />

        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-cream/50">
            © {new Date().getFullYear()} {footerContent.copyright}
          </p>
          <p className="text-sm text-cream/50">
            Finalna proizvodnja drveta · Novi Sad · Bački Jarak
          </p>
        </div>
      </div>
    </footer>
  );
}
