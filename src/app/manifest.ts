import type { MetadataRoute } from "next";
import { SITE } from "@/lib/constants";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE.name} — Finalna proizvodnja drveta`,
    short_name: SITE.name,
    description:
      "Unikatni predmeti od drveta — prilagodljiv dizajn i izvoz u Evropu.",
    start_url: "/",
    display: "standalone",
    background_color: "#F9F7F2",
    theme_color: "#A67C52",
    lang: "sr",
    icons: [
      {
        src: "/images/brand/logo-m.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/images/brand/logo-m.png",
        sizes: "192x192",
        type: "image/png",
      },
    ],
  };
}
