export const GA_MEASUREMENT_ID = "G-LHZ3WVPKE3";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function analyticsAllowed() {
  return typeof window !== "undefined" &&
    process.env.NODE_ENV === "production" &&
    (!process.env.NEXT_PUBLIC_VERCEL_ENV || process.env.NEXT_PUBLIC_VERCEL_ENV === "production") &&
    ["www.huglao.com", "huglao.com"].includes(window.location.hostname)
}

export function trackEvent(
  eventName: string,
  parameters: Record<string, string | number | boolean> = {},
) {
  if (!analyticsAllowed() || typeof window.gtag !== "function") return;
  window.gtag("event", eventName, parameters);
}

