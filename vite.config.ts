import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 3000,
    rollupOptions: {
      output: {
        manualChunks(id) {
          // React core
          if (id.includes("node_modules/react/") || id.includes("node_modules/react-dom/")) {
            return "vendor-react";
          }
          // Three.js + stdlib (keep together — they cross-reference)
          if (id.includes("node_modules/three") || id.includes("node_modules/three-stdlib")) {
            return "vendor-three";
          }
          // Rapier WASM physics — isolated so it can be async-loaded
          if (id.includes("@react-three/rapier") || id.includes("@dimforge/rapier3d")) {
            return "vendor-rapier";
          }
          // R3F + postprocessing (without rapier)
          if (
            id.includes("@react-three/fiber") ||
            id.includes("@react-three/drei") ||
            id.includes("@react-three/postprocessing")
          ) {
            return "vendor-r3f";
          }
          // GSAP + ScrollTrigger
          if (id.includes("node_modules/gsap")) {
            return "vendor-gsap";
          }
          // Lenis smooth scroll
          if (id.includes("node_modules/lenis")) {
            return "vendor-lenis";
          }
          // Small UI libs
          if (
            id.includes("node_modules/react-fast-marquee") ||
            id.includes("node_modules/react-icons") ||
            id.includes("node_modules/split-type")
          ) {
            return "vendor-ui";
          }
        },
      },
    },
  },
  optimizeDeps: {
    include: ["three", "gsap"],
  },
});
