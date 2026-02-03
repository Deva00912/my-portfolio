import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],

  // Ensure PDF files are treated as assets
  assetsInclude: [
    "**/*.JPG",
    "**/*.jpg",
    "**/*.jpeg",
    "**/*.PNG",
    "**/*.png",
    "**/*.gif",
    "**/*.svg",
    "**/*.webp",
    "**/*.PDF",
    "**/*.pdf",
  ],

  build: {
    rollupOptions: {
      output: {
        // Handle asset filenames
        assetFileNames: (assetInfo) => {
          const ext = assetInfo.name.split(".").pop().toLowerCase();

          if (["jpg", "jpeg", "png", "gif", "webp", "svg"].includes(ext)) {
            return `assets/images/[name]-[hash][extname]`;
          }
          if (["pdf"].includes(ext)) {
            return `assets/documents/[name]-[hash][extname]`;
          }
          return `assets/[name]-[hash][extname]`;
        },
      },
    },
  },
});
