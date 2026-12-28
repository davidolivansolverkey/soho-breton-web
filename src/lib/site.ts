export const SITE_URL = "https://www.sohobreton.es";

/**
 * Dirección del local (portada, pie, mapa, JSON-LD): nº 28.
 * Domicilio social LSSI (aviso legal / políticas): nº 30, bajo.
 * Infoempresa (CIF B26565622) lista el domicilio registral en el 30, bajo.
 * No unificamos los dos números: son usos distintos. Pendiente de confirmar
 * con el cliente si el local y el domicilio social coinciden.
 *
 * Email de contacto y datos registrales (tomo/folio/hoja) NO constan en el
 * repositorio: no se inventan. Ver descripción de la PR.
 */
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

/** No consta en el repositorio: no se inventa. Pendiente de confirmar con el cliente. */
export const SITE_EMAIL: string | null = null;
/** Tomo/folio/hoja no constan en el repo. Pendiente de confirmar con el cliente. */
export const REGISTRO_MERCANTIL: string | null = null;

export const SPOTIFY_PLAYLIST_ID = "7BL8iZJsAJeaa3agSJl381";
export const SPOTIFY_EMBED_URL = `https://open.spotify.com/embed/playlist/${SPOTIFY_PLAYLIST_ID}?utm_source=generator&theme=0`;
export const SPOTIFY_OPEN_URL = `https://open.spotify.com/playlist/${SPOTIFY_PLAYLIST_ID}`;

export const HOME_TITLE = "SOHO ★ | Bar de copas y tardeo en el centro de Logroño";
export const HOME_TITLE_SHORT = "SOHO ★ | Bar de copas y tardeo en Logroño";

export function getSiteUrl() {
  return SITE_URL;
}

export function absoluteUrl(pathname: string) {
  const path = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return `${SITE_URL}${path === "/" ? "/" : path}`;
}

export const venueAddressLine = `${SITE.address.streetAddress}, ${SITE.address.postalCode} ${SITE.address.addressLocality}, ${SITE.address.addressRegion}`;

export const legalAddressLine = `${SITE.legalAddress.streetAddress}, ${SITE.legalAddress.postalCode} ${SITE.legalAddress.addressLocality} (${SITE.legalAddress.addressRegion})`;
