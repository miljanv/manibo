import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { SITE, CONTACT } from "@/lib/constants";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | Finalna proizvodnja drveta — Novi Sad`,
    template: `%s | ${SITE.name}`,
  },
  description:
    "Manibo Team — finalna proizvodnja u oblasti prerade drveta. Unikatni predmeti, prilagodljiv dizajn i izvoz u Evropu. Novi Sad & Bački Jarak.",
  keywords: [
    "stolarija",
    "nameštaj po meri",
    "prerada drveta",
    "Novi Sad",
    "Bački Jarak",
    "izvoz nameštaja",
    "enterijer",
    "Manibo Team",
  ],
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  openGraph: {
    type: "website",
    locale: SITE.locale,
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} | Finalna proizvodnja drveta`,
    description:
      "Unikatni predmeti od drveta — prilagodljiv dizajn, vrhunska izrada i izvoz u Evropu.",
    images: [
      {
        url: "/images/hero/production.jpg",
        width: 1200,
        height: 630,
        alt: "Manibo Team — proizvodnja drveta",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} | Finalna proizvodnja drveta`,
    description:
      "Unikatni predmeti od drveta — prilagodljiv dizajn i izvoz u Evropu.",
    images: ["/images/hero/production.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: { canonical: SITE.url },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [{ url: "/images/brand/logo-m.png", type: "image/png" }],
    apple: "/images/brand/logo-m.png",
    shortcut: "/images/brand/logo-m.png",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F9F7F2" },
    { media: "(prefers-color-scheme: dark)", color: "#1A1A1A" },
  ],
  width: "device-width",
  initialScale: 1,
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE.name,
  description:
    "Finalna proizvodnja u oblasti prerade drveta. Unikatni predmeti, prilagodljiv dizajn i izvoz u Evropu.",
  url: SITE.url,
  email: CONTACT.email,
  telephone: CONTACT.phones,
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: CONTACT.office.street,
      addressLocality: CONTACT.office.city,
      postalCode: CONTACT.office.postalCode,
      addressCountry: "RS",
    },
  ],
  areaServed: [
    "Švajcarska",
    "Francuska",
    "Nemačka",
    "Grčka",
    "Austrija",
    "Velika Britanija",
    "Srbija",
  ],
  image: `${SITE.url}/images/hero/production.jpg`,
  priceRange: "$$",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang={SITE.language} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
      </head>
      <body
        className={`${inter.variable} ${cormorant.variable} min-h-screen bg-cream font-sans text-charcoal antialiased dark:bg-charcoal dark:text-cream`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          storageKey="manibo-theme"
          disableTransitionOnChange
        >
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
