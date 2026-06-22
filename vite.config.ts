// @lovable.dev/vite-tanstack-config already includes:
// - TanStack Start
// - React
// - TailwindCSS
// - tsconfig paths
// - Nitro
// - VITE_* env injection
// - React/TanStack dedupe
// - Component tagger
// - Error logging plugins

import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    server: {
      entry: "server",
    },
  },

  vite: {
    build: {
      sourcemap: false,
    },
  },

  nitro: {
    preset: "netlify",
  },
});