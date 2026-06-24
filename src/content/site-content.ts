import type { FeatureCard, ProcessStep, Service, StatItem } from "@/types/content";

export const heroContent = {
  headline: "Majstorstvo u svakom detalju",
  subheadline:
    "Unikatni predmeti od drveta — prilagodljiv dizajn vašim potrebama, vrhunska izrada i konkurentne cene.",
  ctaPrimary: "Zatražite ponudu",
  ctaSecondary: "Pogledajte portfolio",
};

export const aboutContent = {
  label: "O nama",
  title: "Finalna proizvodnja drveta sa evropskim standardima",
  paragraphs: [
    "Manibo Team je firma specijalizovana za finalnu proizvodnju u oblasti prerade drveta. Naše sedište je u Novom Sadu, dok se proizvodnja odvija u Bačkom Jarku — samo 5 km od Novog Sada i autoputa Beograd – Novi Sad – Subotica.",
    "Proizvodnja se odvija na placu od oko 5.000 m² sa proizvodnim halama i kompletnom infrastrukturom. Sve mašine koje koristimo u procesu proizvodnje su profesionalne i kupljene od renomiranih proizvođača opreme za drvnu industriju.",
    "Poslednjih godina Manibo Team gotovo kompletnu proizvodnju plasira na inostranom tržištu. Uglavnom izvozimo u Švajcarsku, Francusku, Nemačku i Grčku, dok značajan deo izvoza ide i ka Austriji i Velikoj Britaniji.",
  ],
  philosophy:
    "Verujemo da svaki komad drveta zaslužuje pažnju, preciznost i poštovanje prema materijalu. Naš pristup spaja tradicionalno zanatsko znanje sa savremenom proizvodnom tehnologijom.",
  image: "/images/hero/workshop.jpg",
  imageAlt: "Radionica Manibo Team — prerada drveta i finalna proizvodnja",
};

export const featureCards: FeatureCard[] = [
  {
    icon: "Armchair",
    title: "Prilagođena stolarija",
    description:
      "Unikatni predmeti po meri — od ideje do finalne montaže, u skladu sa vašim prostorom i estetikom.",
  },
  {
    icon: "Home",
    title: "Enterijer po meri",
    description:
      "Kompletna unutrašnja stolarija za domove, poslovne prostore i premium projekte.",
  },
  {
    icon: "Globe",
    title: "Izvoz u Evropu",
    description:
      "Pouzdana isporuka na ključne evropske tržište — Švajcarsku, Nemačku, Francusku i druge zemlje.",
  },
  {
    icon: "Factory",
    title: "5.000 m² proizvodnje",
    description:
      "Moderna proizvodna hala sa kompletnom infrastrukturom i profesionalnom opremom.",
  },
];

export const services: Service[] = [
  {
    id: "namestaj",
    title: "Nameštaj po meri",
    description:
      "Izrada unikatnog nameštaja prilagođenog vašim potrebama — od klasičnih do savremenih rešenja, sa pažnjom posvećenom svakom detalju.",
    icon: "Armchair",
    image: "/images/gallery/IMG-20250224-WA0025.jpg",
    highlights: [
      "Individualni dizajn",
      "Premium materijali",
      "Precizna izrada",
    ],
  },
  {
    id: "kuhinje",
    title: "Kuhinje",
    description:
      "Funkcionalne i estetski besprekorne kuhinje — od planiranja do finalne montaže, sa fokusom na kvalitet i trajnost.",
    icon: "ChefHat",
    image: "/images/gallery/IMG-20250224-WA0026.jpg",
    highlights: ["Ergonomija", "Savremeni dizajn", "Dug vek trajanja"],
  },
  {
    id: "enterijer",
    title: "Unutrašnja stolarija",
    description:
      "Obloge, plafoni, police, ugradni elementi i kompletna enterijerska stolarija za domove i poslovne prostore.",
    icon: "LayoutGrid",
    image: "/images/gallery/IMG-20250224-WA0027.jpg",
    highlights: [
      "Kompletna rešenja",
      "Precizna ugradnja",
      "Harmoničan enterijer",
    ],
  },
  {
    id: "vrata",
    title: "Vrata i prozorski okviri",
    description:
      "Unutrašnja i spoljašnja vrata, kao i prozorski okviri — izrađeni sa pažnjom prema estetici i funkcionalnosti.",
    icon: "DoorOpen",
    image: "/images/gallery/IMG-20250224-WA0028.jpg",
    highlights: ["Visok kvalitet", "Precizne dimenzije", "Trajna konstrukcija"],
  },
  {
    id: "stepenice",
    title: "Stepeništa",
    description:
      "Drvena stepeništa koja spajaju sigurnost, eleganciju i majstorstvo — prilagođena arhitekturi vašeg prostora.",
    icon: "TrendingUp",
    image: "/images/gallery/IMG-20250224-WA0029.jpg",
    highlights: [
      "Sigurna konstrukcija",
      "Elegantan dizajn",
      "Profesionalna montaža",
    ],
  },
  {
    id: "projekti-po-meri",
    title: "Projekti po meri",
    description:
      "Bilo da se radi o specifičnom arhitektonskom zahtevu ili kompleksnom enterijerskom projektu — realizujemo vašu viziju.",
    icon: "PenTool",
    image: "/images/gallery/IMG-20250224-WA0030.jpg",
    highlights: [
      "Fleksibilnost",
      "Međunarodna isporuka",
      "Kompletna podrška",
    ],
  },
];

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: "Konsultacija",
    description:
      "Upoznajemo vaše potrebe, prostor i viziju. Definišemo obim projekta, rokove i budžet.",
  },
  {
    step: 2,
    title: "Dizajn",
    description:
      "Razvijamo rešenje prilagođeno vašim zahtevima — materijali, dimenzije, završna obrada i detalji.",
  },
  {
    step: 3,
    title: "Proizvodnja",
    description:
      "Precizna izrada u našoj proizvodnoj hali od 5.000 m², sa profesionalnom opremom i kontrolom kvaliteta.",
  },
  {
    step: 4,
    title: "Montaža",
    description:
      "Profesionalna ugradnja na lokaciji — u Srbiji ili na međunarodnim projektima.",
  },
  {
    step: 5,
    title: "Isporuka",
    description:
      "Sigurna isporuka i finalna provera — vaš projekat spreman za korišćenje.",
  },
];

export const stats: StatItem[] = [
  { value: "5.000", suffix: "m²", label: "Proizvodni kapacitet" },
  { value: "6", label: "Evropskih tržišta izvoza" },
  { value: "211", label: "Fotografija u galeriji" },
  { value: "100", suffix: "%", label: "Posvećenost kvalitetu" },
];

export const portfolioBanner = {
  title: "Stolarija po meri, prilagođena vašim potrebama",
  description:
    "Pregledajte našu galeriju realizovanih projekata — od unikatnog nameštaja do kompleksnih enterijerskih rešenja za evropska tržišta.",
  cta: "Pogledajte portfolio",
};

export const trustSection = {
  label: "Pouzdan partner",
  title: "Prepoznati na evropskim tržištima",
  description:
    "Manibo Team već godinama isporučuje finalnu proizvodnju drveta na najzahtevnija evropska tržišta. Naši klijenti cene preciznost, pouzdanost i konstantan kvalitet.",
  highlights: [
    "Izvoz u Švajcarsku, Nemačku, Francusku i Grčku",
    "Iskustvo sa zahtevnim međunarodnim projektima",
    "Profesionalna oprema renomiranih proizvođača",
    "Kompletna infrastruktura na 5.000 m²",
  ],
};

export const contactContent = {
  label: "Kontakt",
  title: "Razgovarajmo o vašem projektu",
  description:
    "Pošaljite nam upit sa osnovnim informacijama o projektu. Odgovorićemo u najkraćem mogućem roku sa predlogom sledećih koraka.",
  form: {
    name: "Ime i prezime",
    email: "Email adresa",
    phone: "Telefon",
    message: "Opišite vaš projekat",
    submit: "Pošaljite upit",
    success: "Hvala! Vaša poruka je poslata. Kontaktiraćemo vas uskoro.",
  },
};

export const footerContent = {
  tagline: "Finalna proizvodnja drveta — Novi Sad & Bački Jarak",
  copyright: "Manibo Team. Sva prava zadržana.",
};
