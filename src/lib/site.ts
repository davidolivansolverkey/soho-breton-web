export const SITE_URL = "https://www.sohobreton.es";

export const SITE = {
  name: "SOHO ★",
  legalName: "Inversiones Farime S.L.",
  taxId: "B26565622",
  locationName: "SOHO Bretón",
  description:
    "SOHO - El referente del tardeo en Logroño. Hits del momento + temazos del recuerdo. Bretón de los Herreros 28, Logroño. Música de los 80s, 90s y actual.",
  locale: "es_ES",
  address: {
    streetAddress: "Calle Bretón de los Herreros, 28",
    postalCode: "26001",
    addressLocality: "Logroño",
    addressRegion: "La Rioja",
    addressCountry: "ES",
  },
  legalAddress: {
    streetAddress: "Calle Bretón de los Herreros, 30, bajo",
    postalCode: "26001",
    addressLocality: "Logroño",
    addressRegion: "La Rioja",
    addressCountry: "ES",
  },
  telephone: "+34 661 520 982",
  telephoneDisplay: "661 520 982",
  sameAs: [
    "https://www.instagram.com/sohobreton/",
    "https://www.facebook.com/109372008179813",
  ],
} as const;

export function getSiteUrl() {
  return SITE_URL;
}

export function absoluteUrl(pathname: string) {
  const path = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return `${SITE_URL}${path === "/" ? "/" : path}`;
}

export const venueAddressLine = `${SITE.address.streetAddress}, ${SITE.address.postalCode} ${SITE.address.addressLocality}, ${SITE.address.addressRegion}`;

export const legalAddressLine = `${SITE.legalAddress.streetAddress}, ${SITE.legalAddress.postalCode} ${SITE.legalAddress.addressLocality} (${SITE.legalAddress.addressRegion})`;
