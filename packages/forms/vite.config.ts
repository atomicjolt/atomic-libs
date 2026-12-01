/// <reference types="vitest/config" />
// The demo app (`npm run dev`) and tests. The package itself is built with
// tsc (`npm run build`).
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: ["./vitest.setup.ts"],
    include: ["lib/**/*.spec.{ts,tsx}"],
  },
});
