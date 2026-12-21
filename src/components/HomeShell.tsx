"use client";

import { useEffect, useState } from "react";
import LoadingScreen from "@/components/LoadingScreen";

export default function HomeShell({ children }: { children: React.ReactNode }) {
  const [showLoader, setShowLoader] = useState(true);
  const [interactive, setInteractive] = useState(false);

  useEffect(() => {
    const ready = setTimeout(() => setInteractive(true), 0);
    const timer = setTimeout(() => {
      setShowLoader(false);
    }, 2000);
    return () => {
      clearTimeout(ready);
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (!showLoader) return;

    const html = document.documentElement;
    const previousHtmlOverflow = html.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;
    html.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    return () => {
      html.style.overflow = previousHtmlOverflow;
      document.body.style.overflow = previousBodyOverflow;
    };
  }, [showLoader]);

  const blockFocus = interactive && showLoader;

  return (
    <>
      <noscript>
        <style>{`.loading-screen{display:none!important}`}</style>
      </noscript>
      {showLoader ? <LoadingScreen /> : null}
      <div inert={blockFocus || undefined} aria-hidden={blockFocus || undefined}>
        {children}
      </div>
    </>
  );
}
