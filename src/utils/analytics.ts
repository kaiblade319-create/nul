/**
 * Lightweight analytics adapter slot.
 * Stays completely idle until VITE_ANALYTICS_MEASUREMENT_ID is configured in .env.
 */

const MEASUREMENT_ID = import.meta.env.VITE_ANALYTICS_MEASUREMENT_ID?.trim() || '';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function isAnalyticsEnabled(): boolean {
  return Boolean(MEASUREMENT_ID);
}

export function trackPageView(routePath: string, title: string): void {
  if (!MEASUREMENT_ID || typeof window === 'undefined') {
    return;
  }
  window.gtag?.('event', 'page_view', {
    page_path: routePath,
    page_title: title,
  });
}

export function trackEvent(eventName: string, params?: Record<string, string | number>): void {
  if (!MEASUREMENT_ID || typeof window === 'undefined') {
    return;
  }
  window.gtag?.('event', eventName, params);
}
