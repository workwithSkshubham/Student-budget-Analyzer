'use client';

import { useSyncExternalStore } from 'react';

/**
 * A localStorage-backed value that is safe to hydrate: the server and the first
 * client render both see `initial`, then React swaps in the saved value.
 */
export function createPersisted<T>(key: string, initial: T) {
  let cache: { value: T } | null = null;
  const listeners = new Set<() => void>();

  const read = (): T => {
    if (cache) return cache.value;
    let value = initial;
    try {
      const saved = localStorage.getItem(key);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(initial)) {
          if (Array.isArray(parsed)) value = parsed as T;
        } else if (parsed && typeof parsed === 'object') {
          value = { ...initial, ...parsed };
        }
      }
    } catch {
      // unreadable storage: keep the defaults
    }
    cache = { value };
    return value;
  };

  const emit = () => listeners.forEach((l) => l());

  const subscribe = (listener: () => void) => {
    listeners.add(listener);
    // keep other open tabs in step
    const onStorage = (e: StorageEvent) => {
      if (e.key === key || e.key === null) {
        cache = null;
        listener();
      }
    };
    window.addEventListener('storage', onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener('storage', onStorage);
    };
  };

  const set = (update: (prev: T) => T) => {
    const value = update(read());
    cache = { value };
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // storage full or blocked: the in-memory value still updates
    }
    emit();
  };

  const useValue = () => useSyncExternalStore(subscribe, read, () => initial);

  return { useValue, set };
}
