// Sends a custom event to Google Analytics. It does nothing unless Google Analytics has
// loaded, which only happens after the visitor accepts analytics cookies.
type Params = Record<string, string | number | boolean>;

export function trackEvent(name: string, params: Params = {}) {
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  if (typeof w.gtag === 'function') w.gtag('event', name, params);
}
