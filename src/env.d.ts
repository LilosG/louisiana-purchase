/// <reference path="../.astro/types.d.ts" />

// Louisiana Purchase — Typed Environment Variables
// Reservation, ordering and gift card links are NOT env vars: they live in
// src/content/venueSettings/settings.json (editable in Keystatic) so every
// button on the site reads one source. No hardcoded external URLs in components.

interface ImportMetaEnv {
  // ─── Analytics & Tracking ─────────────────────────────────────────
  readonly PUBLIC_GA_MEASUREMENT_ID:    string;   // Google Analytics 4 Measurement ID

  // ─── Business Configuration ────────────────────────────────────────
  readonly PUBLIC_SITE_URL:             string;   // Canonical production URL (https://...)
  readonly PUBLIC_VENUE_PHONE:          string;   // Formatted phone number
  readonly PUBLIC_VENUE_EMAIL:          string;   // Contact email address
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
