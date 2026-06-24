"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { SectionLink } from "@/components/layout/section-link";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  const showSolid = scrolled || !isHome || mobileOpen;

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const mobileMenu =
    mounted && mobileOpen
      ? createPortal(
          <div
            className="fixed inset-0 top-20 z-40 bg-cream dark:bg-charcoal lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Navigacija"
          >
            <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-6">
              {NAV_LINKS.map((link) => (
                <SectionLink
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-md px-4 py-3 text-lg font-medium text-charcoal transition-colors hover:bg-charcoal/5 dark:text-cream dark:hover:bg-cream/5"
                >
                  {link.label}
                </SectionLink>
              ))}
              <Button asChild className="mt-4 self-start">
                <SectionLink
                  href="/#kontakt"
                  onClick={() => setMobileOpen(false)}
                >
                  Zatražite ponudu
                </SectionLink>
              </Button>
            </nav>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div
          className={cn(
            "transition-all duration-500",
            showSolid
              ? "bg-cream shadow-sm dark:bg-charcoal"
              : "bg-transparent"
          )}
        >
          <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/images/brand/logo.png"
                alt={`${SITE.name} logo`}
                width={48}
                height={48}
                className="h-10 w-auto object-contain"
                priority
              />
              <span
                className={cn(
                  "font-serif text-lg tracking-wide transition-colors",
                  showSolid
                    ? "text-charcoal dark:text-cream"
                    : "text-cream drop-shadow-sm"
                )}
              >
                {SITE.name}
              </span>
            </Link>

            <nav className="hidden items-center gap-8 lg:flex">
              {NAV_LINKS.map((link) => (
                <SectionLink
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "text-sm font-medium tracking-wide transition-colors hover:text-bronze",
                    showSolid
                      ? "text-charcoal/80 dark:text-cream/80"
                      : "text-cream/90"
                  )}
                >
                  {link.label}
                </SectionLink>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              {mounted && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() =>
                    setTheme(resolvedTheme === "dark" ? "light" : "dark")
                  }
                  className={cn(
                    showSolid
                      ? "text-charcoal dark:text-cream"
                      : "text-cream hover:bg-cream/10"
                  )}
                  aria-label="Promeni temu"
                >
                  {resolvedTheme === "dark" ? (
                    <Sun className="h-5 w-5" />
                  ) : (
                    <Moon className="h-5 w-5" />
                  )}
                </Button>
              )}

              <Button asChild className="hidden sm:inline-flex" size="sm">
                <SectionLink href="/#kontakt">Zatražite ponudu</SectionLink>
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className={cn(
                  "lg:hidden",
                  showSolid ? "text-charcoal dark:text-cream" : "text-cream"
                )}
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label={mobileOpen ? "Zatvori meni" : "Otvori meni"}
              >
                {mobileOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </Button>
            </div>
          </div>
        </div>
      </header>
      {mobileMenu}
    </>
  );
}
