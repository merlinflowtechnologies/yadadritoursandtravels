import type { MetadataRoute } from "next";
import { siteInfo } from "@/data/siteData";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: `${siteInfo.fullBrand} – ${siteInfo.tagline}`,
    short_name: siteInfo.fullBrand,
    description:
      "Yadadri cab booking, Yadagirigutta temple tour packages, RGIA Hyderabad airport transfers, outstation Innova Crysta and Tempo Traveller rentals.",
    start_url: "/",
    display: "standalone",
    background_color: "#fcf8f0",
    theme_color: "#18233c",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "48x48",
        type: "image/x-icon",
      },
    ],
  };
}
