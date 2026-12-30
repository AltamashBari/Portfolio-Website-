"use client";

import { Sun } from "@phosphor-icons/react";

/** Way back from night mode on pages without the desk lamp. Shown by CSS only while night is on. */
export function DaylightButton() {
  return (
    <button
      type="button"
      className="daylight-button print:hidden"
      onClick={() => {
        document.documentElement.classList.remove("night");
        window.dispatchEvent(new Event("nightchange"));
      }}
    >
      <Sun size={18} aria-hidden="true" />
      Daylight
    </button>
  );
}
