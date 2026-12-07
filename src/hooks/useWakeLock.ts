import { useEffect, useState } from 'react';

interface WakeLockSentinelLike {
  released: boolean;
  release: () => Promise<void>;
  addEventListener?: (type: string, listener: () => void) => void;
}

let activeConsumers = 0;
let sentinel: WakeLockSentinelLike | null = null;
const listeners = new Set<(held: boolean) => void>();

function notify(held: boolean) {
  listeners.forEach((fn) => fn(held));
}

async function acquireLock() {
  if (typeof navigator === 'undefined') return;
  const nav = navigator as unknown as {
    wakeLock?: { request: (type: 'screen') => Promise<WakeLockSentinelLike> };
  };
  if (!nav.wakeLock || sentinel) return;
  try {
    const acquired = await nav.wakeLock.request('screen');
    sentinel = acquired;
    notify(true);
    acquired.addEventListener?.('release', () => {
      if (sentinel === acquired) {
        sentinel = null;
        notify(false);
      }
    });
  } catch {
    // WakeLock unsupported or denied by battery saver; fail silently
    notify(false);
  }
}

async function releaseLock() {
  if (!sentinel) return;
  const current = sentinel;
  sentinel = null;
  notify(false);
  try {
    if (!current.released) {
      await current.release();
    }
  } catch {
    // Ignore release errors
  }
}

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && activeConsumers > 0 && !sentinel) {
      void acquireLock();
    }
  });
}

export function useWakeLock(active: boolean) {
  useEffect(() => {
    if (!active) return;
    activeConsumers += 1;
    if (activeConsumers === 1) {
      void acquireLock();
    }
    return () => {
      activeConsumers = Math.max(0, activeConsumers - 1);
      if (activeConsumers === 0) {
        void releaseLock();
      }
    };
  }, [active]);
}

export function useWakeLockStatus() {
  const [held, setHeld] = useState<boolean>(Boolean(sentinel));
  useEffect(() => {
    const fn = (next: boolean) => setHeld(next);
    listeners.add(fn);
    setHeld(Boolean(sentinel));
    return () => {
      listeners.delete(fn);
    };
  }, []);
  return { held, activeCount: activeConsumers };
}
