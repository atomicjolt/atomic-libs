// Library build (`npm run build:vite`). Tests use vitest.config.ts, which
// Vitest picks over this file.
//
// Matches the Rollup build (rollup.config.js): ESM with one file per source
// module, a single CommonJS bundle, every bare import left external, and
// source maps that point at the shipped `src/`. Type declarations come from
// vite-plugin-dts (the TypeScript compiler), and type errors fail the build.
// Output goes to `dist-vite/` for now so the two builds can be compared side
// by side.
import { isAbsolute, resolve } from "node:path";
import { defineConfig } from "vite";
import dts from "vite-plugin-dts";

const root = import.meta.dirname;
const outDir = "dist-vite";

// Aliases from tsconfig.json `paths`. They look like scoped npm packages, so
// `external` has to recognise them, or they'd be left as bare imports.
const alias = {
  "@components": resolve(root, "src/components"),
  "@hooks": resolve(root, "src/hooks"),
  "@styles": resolve(root, "src/styles"),
  "@utils": resolve(root, "src/utils"),
};
const isAlias = (id: string) =>
  Object.keys(alias).some((name) => id === name || id.startsWith(`${name}/`));

// Everything that isn't a relative path, an absolute path or an alias is a
// dependency (react, react-aria, styled-components, …) and stays external,
// like the Rollup build's `external: [/node_modules/]`.
const isExternal = (id: string) =>
  !id.startsWith(".") && !isAbsolute(id) && !id.startsWith("\0") && !isAlias(id);

export default defineConfig({
  resolve: { alias },
  plugins: [
    dts({
      tsconfigPath: "./tsconfig.build.json",
      entryRoot: "src",
      outDir: `${outDir}/types`,
      // Rewrite the path aliases (`@components/...`) to relative imports.
      pathsToAliases: true,
      // The plugin only logs type errors; fail the build on them, as the
      // Rollup TypeScript plugin did.
      afterDiagnostic(diagnostics) {
        if (diagnostics.length) {
          throw new Error(`Type errors: ${diagnostics.length} (see above).`);
        }
      },
    }),
  ],
  oxc: {
    jsx: { runtime: "automatic" },
  },
  build: {
    outDir,
    emptyOutDir: true,
    copyPublicDir: false,
    target: "es2021",
    minify: false,
    sourcemap: true,
    lib: {
      entry: resolve(root, "src/index.ts"),
    },
    rolldownOptions: {
      external: isExternal,
      output: [
        {
          format: "es",
          dir: `${outDir}/esm`,
          preserveModules: true,
          preserveModulesRoot: "src",
          entryFileNames: "[name].js",
        },
        {
          format: "cjs",
          dir: `${outDir}/cjs`,
          // .cjs: the package is "type": "module", so Node would load a
          // CommonJS .js file as ESM.
          entryFileNames: "index.cjs",
          exports: "named",
        },
      ],
    },
  },
});
