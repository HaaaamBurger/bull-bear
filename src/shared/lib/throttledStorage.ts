import type { StateStorage } from 'zustand/middleware';

export function createThrottledStorage(storage: Storage, intervalMs: number): StateStorage {
  const pending = new Map<string, string>();
  let timer: ReturnType<typeof setTimeout> | null = null;

  const flush = () => {
    pending.forEach((value, key) => storage.setItem(key, value));
    pending.clear();
    timer = null;
  };

  if (typeof window !== 'undefined') window.addEventListener('beforeunload', flush);

  return {
    getItem: (key) => storage.getItem(key),
    setItem: (key, value) => {
      pending.set(key, value);
      timer ??= setTimeout(flush, intervalMs);
    },
    removeItem: (key) => {
      pending.delete(key);
      storage.removeItem(key);
    },
  };
}
