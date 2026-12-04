import { Schibsted_Grotesk, Host_Grotesk } from "next/font/google";

// Fonts for the new site's two remaining design directions (/design/a and /design/c). Both are
// free (Google Fonts, open licence) and deliberately NOT the Inter / Newsreader / Plex Mono set
// that so many generated sites use.

// A · Studio: one Swiss-style grotesk for everything.
export const lookA = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-look-a", display: "swap" });

// C · Night: one softer grotesk for everything.
export const lookC = Host_Grotesk({ subsets: ["latin"], variable: "--font-look-c", display: "swap" });
