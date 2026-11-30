"use client";
import { useEffect } from "react";

// shortcut: only re-creates drawer/modal open-close; the original cart, quick-view and sliders JS is not ported.
export default function SiteScripts() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      const opener = t.closest<HTMLElement>("[data-portal]");
      if (opener) {
        const dialog = document.querySelector(opener.dataset.portal!)?.querySelector("dialog");
        if (dialog && !dialog.open) dialog.showModal();
        e.preventDefault();
        return;
      }
      if (t.closest(".portal-close-button, .portal-overlay")) t.closest("dialog")?.close();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
