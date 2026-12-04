// The visitor's analytics cookie choice, shared by the banner, the Cookies page and Analytics.
//
// - "accepted" is remembered on this device, so the banner does not come back.
// - "rejected" is never saved. It is held in memory only while the visitor moves
//   around the site, so the banner asks again on every new visit or page reload.
export type CookieChoice = 'accepted' | 'rejected';

const KEY = 'hwi-cookie-choice';
const EVENT = 'hwi-cookie-change';
let memory: CookieChoice | null = null;

export function getCookieChoice(): CookieChoice | null {
  try {
    const saved = window.localStorage.getItem(KEY);
    if (saved === 'accepted') return 'accepted';
    // Older versions of the site saved "rejected". Clear it.
    if (saved) window.localStorage.removeItem(KEY);
    window.sessionStorage.removeItem(KEY);
  } catch {
    // Storage can be blocked. Fall back to the in-memory choice.
  }
  return memory;
}

export function setCookieChoice(choice: CookieChoice) {
  memory = choice;
  try {
    if (choice === 'accepted') {
      window.localStorage.setItem(KEY, 'accepted');
      window.sessionStorage.removeItem(KEY);
    } else {
      window.localStorage.removeItem(KEY);
      window.sessionStorage.removeItem(KEY);
    }
  } catch {
    // See above.
  }
  window.dispatchEvent(new Event(EVENT));
}

export function onCookieChoiceChange(listener: () => void) {
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
}
