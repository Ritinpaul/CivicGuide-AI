"use client";

import React from "react";

export default function LanguageSelector() {
  return (
    <select
      className="lang-select hidden sm:block"
      aria-label="Select language"
      defaultValue="en"
      onChange={(e) => {
        console.log("Language selected:", e.target.value);
      }}
    >
      <option value="en">🇺🇸 EN</option>
      <option value="es">🇪🇸 ES</option>
      <option value="fr">🇫🇷 FR</option>
      <option value="hi">🇮🇳 HI</option>
    </select>
  );
}
