import type { PortfolioCategory, PortfolioProject } from "@/types/content";

export const categoryLabels: Record<PortfolioCategory, string> = {
  namestaj: "Nameštaj",
  kuhinje: "Kuhinje",
  enterijer: "Enterijer",
  vrata: "Vrata",
  stepenice: "Stepeništa",
  "projekti-po-meri": "Projekti po meri",
};

export const portfolioProjects: PortfolioProject[] = [
  {
    slug: "premium-namestaj-01",
    title: "Premium nameštaj — Projekat 01",
    excerpt: "Unikatni komad nameštaja izrađen po meri sa fokusom na preciznost i završnu obradu.",
    description:
      "Projekat finalne proizvodnje nameštaja iz naše radionice. Svaki detalj je pažljivo obrađen profesionalnom opremom, sa naglaskom na kvalitet materijala i besprekornu završnu obradu. Proizvod je deo našeg portfolija namenjenog evropskim tržištima.",
    category: "namestaj",
    coverImage: "/images/gallery/IMG-20250224-WA0022.jpg",
    images: [
      "/images/gallery/IMG-20250224-WA0022.jpg",
      "/images/gallery/1_IMG-20250224-WA0022.jpg",
    ],
    altTexts: [
      "Premium nameštaj po meri — Manibo Team proizvodnja",
      "Detalj premium nameštaja — završna obrada drveta",
    ],
    materials: ["Masivno drvo", "Premium lak", "Precizna stolarija"],
    details: [
      { label: "Tip", value: "Nameštaj po meri" },
      { label: "Tržište", value: "Izvoz — Evropa" },
    ],
    featured: true,
  },
  {
    slug: "premium-namestaj-02",
    title: "Premium nameštaj — Projekat 02",
    excerpt: "Elegantno stolarsko rešenje sa pažljivo biranim materijalima i savremenim dizajnom.",
    description:
      "Drugi projekat iz serije premium nameštaja — kombinacija tradicionalnog zanatskog pristupa i savremene proizvodne tehnologije. Idealno rešenje za zahtevne enterijere.",
    category: "namestaj",
    coverImage: "/images/gallery/IMG-20250224-WA0023.jpg",
    images: [
      "/images/gallery/IMG-20250224-WA0023.jpg",
      "/images/gallery/1_IMG-20250224-WA0023.jpg",
    ],
    altTexts: [
      "Elegantan nameštaj po meri — Manibo Team",
      "Detalj izrade nameštaja — precizna stolarija",
    ],
    materials: ["Kvalitetno drvo", "Profesionalna obrada"],
    featured: true,
  },
  {
    slug: "stolarski-element-03",
    title: "Stolarski element — Projekat 03",
    excerpt: "Precizno izrađen stolarski element sa fokusom na funkcionalnost i estetiku.",
    description:
      "Projekat koji ilustruje našu sposobnost da realizujemo specifične stolarske elemente sa visokim standardima kvaliteta, namenjene izvozu na evropska tržišta.",
    category: "enterijer",
    coverImage: "/images/gallery/IMG-20250224-WA0024.jpg",
    images: [
      "/images/gallery/IMG-20250224-WA0024.jpg",
      "/images/gallery/1_IMG-20250224-WA0024.jpg",
    ],
    altTexts: [
      "Stolarski element po meri — enterijerska stolarija",
      "Detalj stolarskog elementa — Manibo Team",
    ],
    materials: ["Drvo", "Precizna obrada"],
    featured: false,
  },
  {
    slug: "kuhinja-po-meri-04",
    title: "Kuhinja po meri — Projekat 04",
    excerpt: "Funkcionalna kuhinja sa premium završnom obradom i pažljivo planiranim detaljima.",
    description:
      "Kompletan kuhinjski projekat iz naše proizvodnje. Svaki element je izrađen u skladu sa specifikacijama projekta, sa fokusom na trajnost, ergonomiju i vizuelnu harmoniju.",
    category: "kuhinje",
    coverImage: "/images/gallery/IMG-20250224-WA0025.jpg",
    images: [
      "/images/gallery/IMG-20250224-WA0025.jpg",
      "/images/gallery/1_IMG-20250224-WA0025.jpg",
    ],
    altTexts: [
      "Kuhinja po meri — finalna proizvodnja Manibo Team",
      "Detalj kuhinje po meri — premium izrada",
    ],
    materials: ["Drvo", "Premium završna obrada", "Funkcionalni elementi"],
    featured: true,
  },
  {
    slug: "enterijer-projekat-05",
    title: "Enterijer — Projekat 05",
    excerpt: "Unutrašnja stolarija koja spaja eleganciju sa praktičnošću.",
    description:
      "Projekat unutrašnje stolarije iz naše galerije realizovanih radova. Pažljivo planirani detalji i precizna izrada čine ovaj projekat reprezentativnim primerom našeg rada.",
    category: "enterijer",
    coverImage: "/images/gallery/IMG-20250224-WA0026.jpg",
    images: [
      "/images/gallery/IMG-20250224-WA0026.jpg",
      "/images/gallery/1_IMG-20250224-WA0026.jpg",
    ],
    altTexts: [
      "Unutrašnja stolarija — enterijerski projekat Manibo Team",
      "Detalj enterijerske stolarije — premium izrada",
    ],
    materials: ["Drvo", "Enterijerski elementi"],
    featured: true,
  },
  {
    slug: "enterijer-projekat-06",
    title: "Enterijer — Projekat 06",
    excerpt: "Savremeno enterijersko rešenje sa pažnjom posvećenom svakom detalju.",
    description:
      "Još jedan primer naše enterijerske proizvodnje — projekat koji demonstrira fleksibilnost i preciznost naše radionice u realizaciji zahtevnih rešenja.",
    category: "enterijer",
    coverImage: "/images/gallery/IMG-20250224-WA0027.jpg",
    images: [
      "/images/gallery/IMG-20250224-WA0027.jpg",
      "/images/gallery/1_IMG-20250224-WA0027.jpg",
    ],
    altTexts: [
      "Enterijerski projekat — stolarija po meri",
      "Detalj enterijerskog projekta — Manibo Team",
    ],
    materials: ["Drvo", "Premium finish"],
    featured: true,
  },
  {
    slug: "vrata-projekat-07",
    title: "Vrata — Projekat 07",
    excerpt: "Precizno izrađena vrata sa naglaskom na kvalitet konstrukcije i završnu obradu.",
    description:
      "Projekat iz oblasti vrata i stolarskih elemenata. Svaki detalj je pažljivo obrađen u našoj proizvodnoj hali, spreman za ugradnju ili izvoz.",
    category: "vrata",
    coverImage: "/images/gallery/IMG-20250224-WA0028.jpg",
    images: [
      "/images/gallery/IMG-20250224-WA0028.jpg",
      "/images/gallery/1_IMG-20250224-WA0028.jpg",
    ],
    altTexts: [
      "Vrata po meri — stolarska proizvodnja Manibo Team",
      "Detalj vrata — precizna izrada",
    ],
    materials: ["Drvo", "Precizna konstrukija"],
    featured: true,
  },
  {
    slug: "stepeniste-projekat-08",
    title: "Stepenište — Projekat 08",
    excerpt: "Drveno stepenište koje spaja sigurnost, eleganciju i majstorstvo.",
    description:
      "Projekat stepeništa iz naše galerije — primer kako spajamo funkcionalnost sa estetskim zahtevima zahtevnih enterijerskih projekata.",
    category: "stepenice",
    coverImage: "/images/gallery/IMG-20250224-WA0029.jpg",
    images: [
      "/images/gallery/IMG-20250224-WA0029.jpg",
      "/images/gallery/1_IMG-20250224-WA0029.jpg",
    ],
    altTexts: [
      "Drveno stepenište po meri — Manibo Team",
      "Detalj stepeništa — premium stolarija",
    ],
    materials: ["Drvo", "Sigurna konstrukcija"],
    featured: true,
  },
  {
    slug: "projekat-po-meri-09",
    title: "Projekat po meri — 09",
    excerpt: "Specifično stolarsko rešenje prilagođeno jedinstvenim zahtevima projekta.",
    description:
      "Primer naše sposobnosti da realizujemo projekte po specifičnim zahtevima — fleksibilnost i preciznost u svakom koraku proizvodnje.",
    category: "projekti-po-meri",
    coverImage: "/images/gallery/IMG-20250224-WA0030.jpg",
    images: [
      "/images/gallery/IMG-20250224-WA0030.jpg",
      "/images/gallery/1_IMG-20250224-WA0030.jpg",
    ],
    altTexts: [
      "Projekat po meri — stolarska proizvodnja",
      "Detalj projekta po meri — Manibo Team",
    ],
    materials: ["Drvo", "Prilagođena izrada"],
    featured: false,
  },
  {
    slug: "projekat-po-meri-10",
    title: "Projekat po meri — 10",
    excerpt: "Kompleksno stolarsko rešenje iz naše proizvodne hale.",
    description:
      "Projekat koji ilustruje našu proizvodnu kapacitet i sposobnost da isporučimo kvalitetna rešenja na evropska tržišta.",
    category: "projekti-po-meri",
    coverImage: "/images/gallery/IMG-20250224-WA0031.jpg",
    images: [
      "/images/gallery/IMG-20250224-WA0031.jpg",
      "/images/gallery/1_IMG-20250224-WA0031.jpg",
    ],
    altTexts: [
      "Stolarski projekat po meri — Manibo Team proizvodnja",
      "Detalj stolarskog projekta — premium izrada",
    ],
    materials: ["Drvo", "Profesionalna obrada"],
    featured: false,
  },
  {
    slug: "projekat-po-meri-11",
    title: "Projekat po meri — 11",
    excerpt: "Finalna proizvodnja drveta sa pažnjom posvećenom kvalitetu.",
    description:
      "Još jedan primer iz naše galerije realizovanih projekata — precizna izrada i pažnja prema detaljima u svakoj fazi proizvodnje.",
    category: "projekti-po-meri",
    coverImage: "/images/gallery/IMG-20250224-WA0032.jpg",
    images: [
      "/images/gallery/IMG-20250224-WA0032.jpg",
      "/images/gallery/1_IMG-20250224-WA0032.jpg",
    ],
    altTexts: [
      "Finalna proizvodnja drveta — Manibo Team",
      "Detalj proizvodnje — stolarija po meri",
    ],
    materials: ["Drvo", "Finalna obrada"],
    featured: false,
  },
  {
    slug: "galerija-projekat-12",
    title: "Galerija — Projekat 12",
    excerpt: "Realizovan projekat iz naše proizvodne galerije.",
    description:
      "Projekat iz naše galerije proizvoda — reprezentativan primer finalne proizvodnje drveta u Manibo Team radionici.",
    category: "namestaj",
    coverImage: "/images/gallery/IMG-20250224-WA0033.jpg",
    images: ["/images/gallery/IMG-20250224-WA0033.jpg"],
    altTexts: ["Stolarski proizvod — galerija Manibo Team"],
    materials: ["Drvo"],
    featured: false,
  },
  {
    slug: "galerija-projekat-13",
    title: "Galerija — Projekat 13",
    excerpt: "Finalni proizvod iz naše radionice — preciznost i kvalitet.",
    description:
      "Poslednji projekat u našoj galeriji — ilustracija posvećenosti kvalitetu i profesionalnom pristupu u svakom segmentu proizvodnje.",
    category: "namestaj",
    coverImage: "/images/gallery/IMG-20250224-WA0034.jpg",
    images: ["/images/gallery/IMG-20250224-WA0034.jpg"],
    altTexts: ["Finalna proizvodnja drveta — Manibo Team galerija"],
    materials: ["Drvo", "Premium završna obrada"],
    featured: false,
  },
];

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return portfolioProjects.find((p) => p.slug === slug);
}

export function getRelatedProjects(
  project: PortfolioProject,
  limit = 3
): PortfolioProject[] {
  return portfolioProjects
    .filter((p) => p.slug !== project.slug && p.category === project.category)
    .slice(0, limit);
}

export function getFeaturedProjects(): PortfolioProject[] {
  return portfolioProjects.filter((p) => p.featured);
}

export function getProjectsByCategory(
  category: PortfolioCategory | "all"
): PortfolioProject[] {
  if (category === "all") return portfolioProjects;
  return portfolioProjects.filter((p) => p.category === category);
}

export const allCategories: (PortfolioCategory | "all")[] = [
  "all",
  "namestaj",
  "kuhinje",
  "enterijer",
  "vrata",
  "stepenice",
  "projekti-po-meri",
];
