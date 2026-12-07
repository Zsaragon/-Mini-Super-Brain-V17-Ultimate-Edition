import { useEffect, useRef } from 'react';
import { App as CapApp } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';

export function useAndroidBackButton(onBack: () => boolean) {
  const handlerRef = useRef(onBack);
  handlerRef.current = onBack;

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    let removed = false;
    let listenerHandle: { remove: () => Promise<void> } | null = null;

    CapApp.addListener('backButton', () => {
      const handled = handlerRef.current();
      if (!handled) {
        void CapApp.exitApp();
      }
    })
      .then((handle) => {
        if (removed) {
          void handle.remove();
        } else {
          listenerHandle = handle;
        }
      })
      .catch(() => {
        // Native plugin unavailable; ignore cleanly
      });

    return () => {
      removed = true;
      if (listenerHandle) {
        void listenerHandle.remove();
      }
    };
  }, []);
}
