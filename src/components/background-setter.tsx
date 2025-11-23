"use client";

import { useEffect } from "react";

export default function BackgroundSetter({
  file,
  overlay = "rgba(0 0 0 / 0.35)",
}: {
  file?: string;
  overlay?: string;
}) {
  useEffect(() => {
    let cancelled = false;

    async function applyBackground() {
      try {
        if (file) {
          document.documentElement.style.setProperty("--bg-image", `url("${file}")`);
        } else {
          // Try importing the image from `src/images/bg1.gif` so bundler provides a usable URL.
          try {
            const mod = await import("../images/bg1.gif");
            // module might export default (string) or an object with `src`.
            const url = (mod as any)?.default?.src || (mod as any)?.default || (mod as any)?.src || (mod as any);
            if (!cancelled && url) {
              document.documentElement.style.setProperty("--bg-image", `url("${url}")`);
            }
          } catch (e) {
            // fallback to a public path if import fails
            if (!cancelled) document.documentElement.style.setProperty("--bg-image", `url("/AnasAbdin_.gif")`);
          }
        }

        if (!cancelled) document.documentElement.style.setProperty("--bg-overlay", overlay);
      } catch (e) {
        // ignore
      }
    }

    applyBackground();

    return () => {
      cancelled = true;
    };
  }, [file, overlay]);

  return null;
}
