/// <reference types="vitest/config" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// This vite config is used for the storybook preview

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@components": path.resolve(
        import.meta.dirname,
        "packages/atomic-elements/src/components"
      ),
      "@hooks": path.resolve(
        import.meta.dirname,
        "packages/atomic-elements/src/hooks"
      ),
      "@styles": path.resolve(
        import.meta.dirname,
        "packages/atomic-elements/src/styles"
      ),
      "@utils": path.resolve(
        import.meta.dirname,
        "packages/atomic-elements/src/utils"
      ),
      "@sb": path.resolve(
        import.meta.dirname,
        "packages/atomic-elements/storybook"
      ),
    },
  },
});
