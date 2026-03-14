/**
 * Safe localStorage access for Next.js (SSR-safe).
 * Storage is only set in the browser by StorageProvider; never touch window.localStorage
 * during SSR so we avoid "getItem is not a function" from broken polyfills.
 */

let browserStorage: Storage | null = null;

export function setBrowserStorage(storage: Storage | null): void {
  browserStorage = storage;
}

function getStorage(): Storage | null {
  return browserStorage;
}

export const safeLocalStorage = {
  getItem(key: string): string | null {
    try {
      const ls = getStorage();
      if (!ls) return null;
      return ls.getItem(key);
    } catch {
      return null;
    }
  },

  setItem(key: string, value: string): boolean {
    try {
      const ls = getStorage();
      if (!ls) return false;
      ls.setItem(key, value);
      return true;
    } catch {
      return false;
    }
  },

  removeItem(key: string): boolean {
    try {
      const ls = getStorage();
      if (!ls) return false;
      ls.removeItem(key);
      return true;
    } catch {
      return false;
    }
  },
};
