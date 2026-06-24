export const SITE = {
  name: "Manibo Team",
  url: "https://maniboteam.com",
  locale: "sr-RS",
  language: "sr",
} as const;

export const CONTACT = {
  phones: ["+381 (063) 587 555", "+381 (021) 848 246"],
  email: "office@maniboteam.com",
  office: {
    city: "Novi Sad",
    postalCode: "21000",
    country: "Srbija",
    street: "Železnička kolonija 17",
    full: "Novi Sad, 21000, Srbija, Železnička kolonija 17",
  },
  production: {
    location: "Bački Jarak",
    street: "Mladena Stojanovića bb",
    full: "Pogon za proizvodnju – Bački Jarak, Mladena Stojanovića bb",
    note: "5 km od Novog Sada i autoputa Beograd – Novi Sad – Subotica",
  },
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d37627.08846386797!2d19.817494!3d45.250521!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x475b106ae76912d5%3A0x94cc1d6db72b61f6!2sManibo%20Team!5e1!3m2!1sen!2srs!4v1742559858341!5m2!1sen!2srs",
} as const;

export const EXPORT_MARKETS = [
  "Švajcarska",
  "Francuska",
  "Nemačka",
  "Grčka",
  "Austrija",
  "Velika Britanija",
] as const;

export const NAV_LINKS = [
  { href: "/#o-nama", label: "O nama" },
  { href: "/#usluge", label: "Usluge" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/#proces", label: "Proces" },
  { href: "/#kontakt", label: "Kontakt" },
] as const;
