"use client";

import { useEffect } from "react";
import { setBrowserStorage } from "../utils/storage";

/**
 * Sets browser localStorage in the storage module so safeLocalStorage works.
 * Only runs on the client after mount; never touches localStorage during SSR.
 */
export default function StorageInit() {
  useEffect(() => {
    if (typeof window !== "undefined" && window.localStorage && typeof window.localStorage.getItem === "function") {
      setBrowserStorage(window.localStorage);
    }
    return () => setBrowserStorage(null);
  }, []);
  return null;
}
