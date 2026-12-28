export const COOKIE_CONSENT_KEY = "cookieConsent";
export const COOKIE_CONSENT_EVENT = "soho-cookie-consent";

export type CookieConsent = {
  necessary: true;
  analytics: boolean;
  preferences: boolean;
  marketing: boolean;
  timestamp: string;
};

export const NECESSARY_CONSENT: Omit<CookieConsent, "timestamp"> = {
  necessary: true,
  analytics: false,
  preferences: false,
  marketing: false,
};

export function readConsentRaw(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(COOKIE_CONSENT_KEY);
}

export function parseConsent(raw: string | null): CookieConsent | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<CookieConsent>;
    if (typeof parsed.analytics !== "boolean" || typeof parsed.marketing !== "boolean") {
      return null;
    }
    return {
      necessary: true,
      analytics: parsed.analytics,
      preferences: Boolean(parsed.preferences),
      marketing: parsed.marketing,
      timestamp: typeof parsed.timestamp === "string" ? parsed.timestamp : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function readConsent(): CookieConsent | null {
  return parseConsent(readConsentRaw());
}

export function writeConsent(consent: CookieConsent) {
  localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(consent));
  window.dispatchEvent(new CustomEvent(COOKIE_CONSENT_EVENT, { detail: consent }));
}

export function hasAnalyticsConsent(consent: CookieConsent | null) {
  return Boolean(consent?.analytics);
}

/** EmbedSocial inyecta GA: exige analíticas o cookies de terceros. */
export function hasEmbedSocialConsent(consent: CookieConsent | null) {
  return Boolean(consent?.analytics || consent?.marketing);
}

/** Spotify instala cookies de terceros (sp_t, sp_landing). */
export function hasSpotifyConsent(consent: CookieConsent | null) {
  return Boolean(consent?.marketing);
}
