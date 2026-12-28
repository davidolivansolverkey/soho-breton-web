"use client";

import Link from "next/link";
import { useCookieConsent } from "@/components/CookieConsentProvider";

export default function CookieBanner() {
  const {
    consent,
    bannerOpen,
    openSettings,
    acceptAll,
    acceptNecessary,
  } = useCookieConsent();

  const showFloatingButton = Boolean(consent) && !bannerOpen;

  return (
    <>
      {showFloatingButton && (
        <button
          type="button"
          onClick={openSettings}
          className="fixed bottom-6 left-6 z-[99] w-14 h-14 rounded-full bg-[#1a1a1a] border-2 border-white/20 shadow-xl shadow-black/40 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:border-[#ff0080] hover:shadow-[#ff0080]/30 group"
          aria-label="Configuración de cookies"
        >
          <span className="text-2xl group-hover:scale-110 transition-transform" aria-hidden="true">🍪</span>
        </button>
      )}

      {bannerOpen && (
        <div className="fixed bottom-0 left-0 right-0 z-[100] translate-y-0 opacity-100">
          <div
            className="relative bg-[#0a0a0a] border-t-2 border-white/10"
            role="dialog"
            aria-labelledby="cookie-banner-title"
            aria-describedby="cookie-banner-desc"
          >
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#ff0080]/30 to-transparent" />

            <div className="section-container">
              <div style={{ paddingTop: "28px", paddingBottom: "28px" }}>
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-12 h-12 rounded-xl bg-[#1a1a1a] border-2 border-white/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl" aria-hidden="true">🍪</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h2
                        id="cookie-banner-title"
                        className="text-white font-bold text-base md:text-lg mb-1"
                        style={{ fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.05em" }}
                      >
                        Utilizamos Cookies
                      </h2>
                      <p id="cookie-banner-desc" className="text-gray-400 text-sm leading-relaxed">
                        Usamos cookies propias y de terceros (Instagram/EmbedSocial y Spotify)
                        para mejorar tu experiencia. Hasta que aceptes, no cargamos esos
                        contenidos ni analítica.{" "}
                        <Link
                          href="/politica-cookies"
                          className="text-[#ff0080] hover:text-white underline underline-offset-2 transition-colors"
                        >
                          Más información
                        </Link>
                        {consent ? (
                          <span className="block mt-1">
                            Preferencia actual:{" "}
                            {consent.analytics || consent.marketing
                              ? "cookies opcionales aceptadas"
                              : "solo necesarias"}
                            .
                          </span>
                        ) : null}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-row items-center gap-3 lg:flex-shrink-0">
                    <button type="button" onClick={acceptNecessary} className="retro-btn-outline">
                      Solo necesarias
                    </button>
                    <button type="button" onClick={acceptAll} className="retro-btn-pink">
                      Aceptar todas
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
