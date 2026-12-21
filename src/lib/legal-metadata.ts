import type { Metadata } from "next";
import { SITE } from "@/lib/site";

const socialImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "SOHO ★ | El Pub de Logroño",
};

export function legalMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  const fullTitle = `${title} | SOHO ★`;

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      type: "website",
      locale: SITE.locale,
      siteName: "SOHO ★",
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/twitter-image"],
    },
  };
}
