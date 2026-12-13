"use client";

import { useEffect } from "react";

export function PwaRegister() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // PWA opsional: situs tetap jalan penuh tanpa service worker.
      });
    }
  }, []);

  return null;
}
