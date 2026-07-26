/**
 * ==========================================================================
 * CENTRALIZED ASSET CONFIGURATION
 * ==========================================================================
 * Single source of truth for every brand asset used across the site.
 *
 * HOW TO REPLACE AN ASSET LATER:
 *   1. Drop the new file into /public (e.g. /public/logos/my-logo.webp).
 *   2. Change the value below to the local path, e.g. "/logos/my-logo.webp".
 * No component code needs to change. All assets are referenced through this
 * file, so swapping a URL here updates it everywhere.
 *
 * Assets currently point at the ClicknHub media library. For a fully
 * self-contained production build, download these into /public and switch the
 * values to local paths (recommended for performance and independence).
 * ==========================================================================
 */

export const assets = {
  // --- Brand ---------------------------------------------------------------
  logo: {
    /** Primary wordmark used in the header and footer. */
    full: "https://clicknhub.com/wp-content/uploads/2024/11/logo-dark.webp",
    /** Alt text applied wherever the logo appears. */
    alt: "ClicknHub",
  },

  // --- Hero ----------------------------------------------------------------
  hero: {
    video:
      "https://clicknhub.com/wp-content/uploads/2025/03/ClicknHub-Intro-video-with-music.mp4",
    /**
     * Poster shown before the video loads and on reduced-data mobile.
     * Add /public/images/hero-poster.jpg (a still frame of the video) and set
     * the path here. Left empty by default so there is no 404 before it exists.
     */
    poster: "",
  },

  // --- Founder / Team ------------------------------------------------------
  founder: {
    image: "https://clicknhub.com/wp-content/uploads/2026/07/James-Akpo.webp",
    alt: "James Akpo, Founder and CEO of ClicknHub",
  },

  team: {
    james: "https://clicknhub.com/wp-content/uploads/2026/07/James-Akpo.webp",
    ibrahim: "https://clicknhub.com/wp-content/uploads/2026/07/Ibrahim-Malik.webp",
    aimal: "https://clicknhub.com/wp-content/uploads/2026/07/Aimal-Aemi.webp",
    gd: "https://clicknhub.com/wp-content/uploads/2026/07/GD-Attipoe.webp",
    adnan: "https://clicknhub.com/wp-content/uploads/2026/07/Adnan-Arshad.webp",
    noor: "https://clicknhub.com/wp-content/uploads/2026/07/Noor-Fatimah.webp",
    sikander: "https://clicknhub.com/wp-content/uploads/2026/07/Sikander-Jamil.webp",
  },

  // --- Client logos --------------------------------------------------------
  clients: {
    zealEnvironmental:
      "https://clicknhub.com/wp-content/uploads/2026/07/ZEAL-Enviromental-technologies-Logo.webp",
    luxeLoc: "https://clicknhub.com/wp-content/uploads/2026/07/logo-dark.webp",
    tecoll: "https://clicknhub.com/wp-content/uploads/2026/07/Tecoll.webp",
    isenseHub: "https://clicknhub.com/wp-content/uploads/2024/11/3-1.png",
    zealFamily:
      "https://clicknhub.com/wp-content/uploads/2025/06/zeal-family-services.webp",
    gdSupply: "https://clicknhub.com/wp-content/uploads/2024/11/4-1.png",
    penPublishers: "https://clicknhub.com/wp-content/uploads/2024/11/1.png",
    sifaPrime: "https://clicknhub.com/wp-content/uploads/2025/06/Sifa-Prime-1536x383.webp",
    teephlow: "https://clicknhub.com/wp-content/uploads/2025/06/teephlow-services-1.webp",
  },

  // --- Icons / Misc --------------------------------------------------------
  whatsapp: "https://clicknhub.com/wp-content/uploads/2026/07/WhatsApp.svg",

  // --- Open Graph fallback -------------------------------------------------
  ogDefault: "/og/default.jpg",
} as const;

export type Assets = typeof assets;
