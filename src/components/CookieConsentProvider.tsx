"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  COOKIE_CONSENT_EVENT,
  type CookieConsent,
  parseConsent,
  readConsentRaw,
  writeConsent,
} from "@/lib/cookie-consent";

type CookieConsentContextValue = {
  consent: CookieConsent | null;
  ready: boolean;
  bannerOpen: boolean;
  openSettings: () => void;
  closeBanner: () => void;
  acceptAll: () => void;
  acceptNecessary: () => void;
};

const CookieConsentContext = createContext<CookieConsentContextValue | null>(null);

function subscribeConsent(onChange: () => void) {
  window.addEventListener(COOKIE_CONSENT_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(COOKIE_CONSENT_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function stamp(partial: Omit<CookieConsent, "timestamp">): CookieConsent {
  return { ...partial, timestamp: new Date().toISOString() };
}

export function CookieConsentProvider({ children }: { children: ReactNode }) {
  const raw = useSyncExternalStore(subscribeConsent, readConsentRaw, () => null);
  const consent = useMemo(() => parseConsent(raw), [raw]);
  const [bannerOpen, setBannerOpen] = useState(false);

  useEffect(() => {
    if (consent) return;
    const timer = window.setTimeout(() => setBannerOpen(true), 1500);
    return () => window.clearTimeout(timer);
  }, [consent]);

  const persist = useCallback((next: CookieConsent) => {
    writeConsent(next);
    setBannerOpen(false);
  }, []);

  const acceptAll = useCallback(() => {
    persist(
      stamp({
        necessary: true,
        analytics: true,
        preferences: true,
        marketing: true,
      }),
    );
  }, [persist]);

  const acceptNecessary = useCallback(() => {
    persist(
      stamp({
        necessary: true,
        analytics: false,
        preferences: false,
        marketing: false,
      }),
    );
  }, [persist]);

  const openSettings = useCallback(() => setBannerOpen(true), []);
  const closeBanner = useCallback(() => setBannerOpen(false), []);

  const value = useMemo(
    () => ({
      consent,
      ready: true,
      bannerOpen,
      openSettings,
      closeBanner,
      acceptAll,
      acceptNecessary,
    }),
    [consent, bannerOpen, openSettings, closeBanner, acceptAll, acceptNecessary],
  );

  return (
    <CookieConsentContext.Provider value={value}>{children}</CookieConsentContext.Provider>
  );
}

export function useCookieConsent() {
  const ctx = useContext(CookieConsentContext);
  if (!ctx) {
    throw new Error("useCookieConsent must be used within CookieConsentProvider");
  }
  return ctx;
}
