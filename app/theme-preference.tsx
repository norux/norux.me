"use client";

import { useEffect } from "react";

export function ThemePreference() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-color-scheme: dark)");
    const applyPreference = () => {
      document.documentElement.dataset.theme = preference.matches ? "dark" : "light";
    };

    applyPreference();
    preference.addEventListener("change", applyPreference);

    return () => preference.removeEventListener("change", applyPreference);
  }, []);

  return null;
}
