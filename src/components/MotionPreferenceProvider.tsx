"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

const STORAGE_KEY = "soho-motion-paused";
const MOTION_EVENT = "soho-motion-preference";

type MotionPreferenceContextValue = {
  motionPaused: boolean;
  toggleMotion: () => void;
  setMotionPaused: (paused: boolean) => void;
};

const MotionPreferenceContext = createContext<MotionPreferenceContextValue | null>(null);

function applyPausedClass(paused: boolean) {
  document.documentElement.classList.toggle("motion-paused", paused);
}

function readMotionPaused() {
  const stored = localStorage.getItem(STORAGE_KEY);
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return stored === "true" || (stored !== "false" && prefersReduced);
}

function subscribeMotion(onChange: () => void) {
  window.addEventListener(MOTION_EVENT, onChange);
  window.addEventListener("storage", onChange);
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onChange);
  return () => {
    window.removeEventListener(MOTION_EVENT, onChange);
    window.removeEventListener("storage", onChange);
    mq.removeEventListener("change", onChange);
  };
}

function emitMotionChange() {
  window.dispatchEvent(new Event(MOTION_EVENT));
}

export function MotionPreferenceProvider({ children }: { children: ReactNode }) {
  const motionPaused = useSyncExternalStore(subscribeMotion, readMotionPaused, () => false);

  useEffect(() => {
    applyPausedClass(motionPaused);
  }, [motionPaused]);

  const setMotionPaused = useCallback((paused: boolean) => {
    localStorage.setItem(STORAGE_KEY, String(paused));
    applyPausedClass(paused);
    emitMotionChange();
  }, []);

  const toggleMotion = useCallback(() => {
    const next = !readMotionPaused();
    localStorage.setItem(STORAGE_KEY, String(next));
    applyPausedClass(next);
    emitMotionChange();
  }, []);

  const value = useMemo(
    () => ({ motionPaused, toggleMotion, setMotionPaused }),
    [motionPaused, toggleMotion, setMotionPaused],
  );

  return (
    <MotionPreferenceContext.Provider value={value}>{children}</MotionPreferenceContext.Provider>
  );
}

export function useMotionPreference() {
  const ctx = useContext(MotionPreferenceContext);
  if (!ctx) {
    throw new Error("useMotionPreference must be used within MotionPreferenceProvider");
  }
  return ctx;
}
