"use client";

import { useCookieConsent } from "@/components/CookieConsentProvider";
import { writeConsent, type CookieConsent } from "@/lib/cookie-consent";

type Variant = "instagram" | "spotify";

type Props = {
  variant: Variant;
  onAccept?: () => void;
};

const COPY: Record<
  Variant,
  { title: string; body: string; action: string; consent: Partial<CookieConsent> }
> = {
  instagram: {
    title: "Feed de Instagram",
    body: "El widget de EmbedSocial carga cookies de terceros y Google Analytics. No se inserta hasta que lo aceptes.",
    action: "Aceptar y cargar Instagram",
    consent: { analytics: true, marketing: true },
  },
  spotify: {
    title: "Lista de Spotify",
    body: "El reproductor de Spotify instala cookies de terceros (sp_t, sp_landing). No se inserta hasta que lo aceptes.",
    action: "Aceptar y cargar Spotify",
    consent: { marketing: true },
  },
};

export default function ThirdPartyPlaceholder({ variant, onAccept }: Props) {
  const { consent, openSettings } = useCookieConsent();
  const copy = COPY[variant];

  const handleAcceptAndLoad = () => {
    const next: CookieConsent = {
      necessary: true,
      analytics: Boolean(copy.consent.analytics) || Boolean(consent?.analytics),
      preferences: Boolean(consent?.preferences),
      marketing: Boolean(copy.consent.marketing) || Boolean(consent?.marketing),
      timestamp: new Date().toISOString(),
    };
    writeConsent(next);
    onAccept?.();
  };

  return (
    <div className={`third-party-placeholder third-party-placeholder--${variant}`}>
      <p className="third-party-placeholder-title">{copy.title}</p>
      <p className="third-party-placeholder-body">{copy.body}</p>
      <div className="third-party-placeholder-actions">
        <button type="button" className="retro-btn-pink" onClick={handleAcceptAndLoad}>
          {copy.action}
        </button>
        <button type="button" className="retro-btn-outline" onClick={openSettings}>
          Configurar cookies
        </button>
      </div>
    </div>
  );
}
