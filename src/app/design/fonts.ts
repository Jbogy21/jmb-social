import { Schibsted_Grotesk, Bodoni_Moda, Hanken_Grotesk, Host_Grotesk } from "next/font/google";

// Fonts for the three design directions being compared on /design/a, /design/b and /design/c.
// All free (Google Fonts, open licence) and deliberately NOT the Inter / Newsreader / Plex Mono
// set that so many generated sites use. Only the preview pages load them.

// A · Studio: one Swiss-style grotesk for everything.
export const lookA = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-look-a", display: "swap" });

// B · Paper: a fashion-magazine serif for headlines and a plain grotesk for reading.
export const lookBDisplay = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-look-b-display",
  display: "swap",
  axes: ["opsz"],
});
export const lookBBody = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-look-b-body", display: "swap" });

// C · Night: one softer grotesk for everything.
export const lookC = Host_Grotesk({ subsets: ["latin"], variable: "--font-look-c", display: "swap" });
