"use client";

import { useEffect, useState } from "react";
import LoadingScreen from "@/components/LoadingScreen";

export default function HomeShell({ children }: { children: React.ReactNode }) {
  const [showLoader, setShowLoader] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLoader(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <noscript>
        <style>{`.loading-screen{display:none!important}`}</style>
      </noscript>
      {showLoader ? <LoadingScreen /> : null}
      {children}
    </>
  );
}
