// This project's settings for the e2e tests. Every other file in e2e/ (and
// playwright.config.ts) is the shared baseline from the crew plugin's
// templates, copied unchanged: change behaviour for this project here.

import type { Page, Project } from "@playwright/test";
import {
  DESKTOP,
  IPAD,
  IPAD_LANDSCAPE,
  PHONE,
  PHONE_LANDSCAPE,
} from "./devices";
import type { Popup, Server } from "./types";

/** Port of the local test server (wrangler pages dev on out/). */
export const PORT = 8796;

/**
 * Every device, light and dark: visitors are on iPhone and iPad (Safari, so
 * WebKit) and desktop (Chrome). Phones and iPads run every page in portrait
 * and on their side (iOS Safari can't lock the orientation); desktop is
 * landscape only. `npm run e2e` runs them all; `npm run e2e:mobile` the
 * phones alone.
 */
export const DEVICES: Project[] = [
  { name: "mobile", use: { ...PHONE } },
  { name: "mobile-landscape", use: { ...PHONE_LANDSCAPE } },
  {
    name: "mobile-landscape-dark",
    use: { ...PHONE_LANDSCAPE, colorScheme: "dark" },
  },
  { name: "mobile-dark", use: { ...PHONE, colorScheme: "dark" } },
  { name: "tablet", use: { ...IPAD } },
  { name: "tablet-dark", use: { ...IPAD, colorScheme: "dark" } },
  { name: "tablet-landscape", use: { ...IPAD_LANDSCAPE } },
  {
    name: "tablet-landscape-dark",
    use: { ...IPAD_LANDSCAPE, colorScheme: "dark" },
  },
  { name: "desktop", use: { ...DESKTOP } },
  { name: "desktop-dark", use: { ...DESKTOP, colorScheme: "dark" } },
];

/** A public site: no sign-in. */
export const SIGN_IN_AS: string | null = null;

/** Extra bindings for the test server: none (no API). */
export const BINDINGS: string[] = [];

/** None: e2e/server.ts's server on out/ (there's no database). */
export const SERVER: Server | null = null;

/** No route shows something else for a query. */
export const QUERIES: Record<string, Record<string, string>> = {};

/** No tabbed pages. */
export const TABS: Record<string, string[]> = {};

/** No screen's data changes between runs. */
export const DATA_SCREENS = new Set<string>([]);

/** No API calls fail on purpose. */
export const EXPECTED_FAILURES: Record<string, string> = {};

/** Nothing to set up before a screenshot. */
export const BEFORE_SCREENSHOT: ((page: Page) => Promise<void>) | null = null;

/** No popups. */
export const POPUPS: Popup[] = [];
