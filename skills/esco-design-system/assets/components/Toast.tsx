"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

export type ShowToastFn = (message: string, durationMs?: number) => void;

const ToastContext = createContext<ShowToastFn | null>(null);

export interface ToastProviderProps {
  children: ReactNode;
  defaultDurationMs?: number;
}

/**
 * Canonical Esco Toast Provider + single persistent polite live region.
 * - Mount once in your root shell.
 * - Uses one persistent role="status" aria-live="polite" aria-atomic="true" container
 *   so screen readers announce every message reliably.
 * - Never steals focus and never contains buttons/links (toasts leave after 2200ms).
 */
export function ToastProvider({ children, defaultDurationMs = 2200 }: ToastProviderProps) {
  const [message, setMessage] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback<ShowToastFn>(
    (nextMessage, durationMs = defaultDurationMs) => {
      if (timerRef.current) clearTimeout(timerRef.current);
      setMessage(nextMessage);
      timerRef.current = setTimeout(() => {
        setMessage(null);
        timerRef.current = null;
      }, durationMs);
    },
    [defaultDurationMs]
  );

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      <div
        className="esco-toast-region"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {message && <div className="esco-toast">{message}</div>}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ShowToastFn {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast must be used within a <ToastProvider>.");
  }
  return ctx;
}

export interface InlineBannerProps {
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}

/**
 * Quiet inline banner for a persistent fact about the current page (not a toast or notification).
 */
export function InlineBanner({ icon, children, className }: InlineBannerProps) {
  return (
    <div className={["banner", className ?? ""].filter(Boolean).join(" ")}>
      {icon}
      <div>{children}</div>
    </div>
  );
}

