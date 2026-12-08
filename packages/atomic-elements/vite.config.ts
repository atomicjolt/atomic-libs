// Library build (`npm run build`). Tests use vitest.config.ts, which Vitest
// picks over this file.
//
// ESM with one file per source module (dist/esm), a single CommonJS bundle
// (dist/cjs/index.cjs), every bare import left external, and source maps that
// point at the shipped `src/`. Type declarations come from vite-plugin-dts
// (the TypeScript compiler), and type errors fail the build.
import { existsSync, rmSync } from "node:fs";
import { dirname, isAbsolute, join, relative, resolve } from "node:path";
import { defineConfig, type Plugin } from "vite";
import dts from "vite-plugin-dts";

const root = import.meta.dirname;
const outDir = "dist";
const src = resolve(root, "src");

// Declarations are written twice: dist/esm/types for `import`, and
// dist/cjs/types for `require`. Under dist/cjs, package.json says
// "type": "commonjs" (see cjsPackageJson), so TypeScript reads that copy as
// CommonJS instead of ESM.
const typesDirs = [`${outDir}/esm/types`, `${outDir}/cjs/types`];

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
  !id.startsWith(".") &&
  !isAbsolute(id) &&
  !id.startsWith("\0") &&
  !isAlias(id);

// Relative imports in the declarations need explicit extensions: the package is
// "type": "module", so TypeScript under `moduleResolution: node16` / `nodenext`
// reads them as ESM and can't resolve `./components` (it would silently export
// nothing). tsc never adds them. Each import is resolved against the source
// file it came from, since not every declaration has been written yet.
function addDeclarationExtensions(filePath: string, content: string) {
  const typesDir = typesDirs
    .map((dir) => resolve(root, dir))
    .find((dir) => filePath.startsWith(`${dir}/`));
  if (!typesDir) throw new Error(`Unexpected declaration path: ${filePath}`);
  const sourceDir = join(src, dirname(relative(typesDir, filePath)));
  const isSource = (path: string) => [".ts", ".tsx"].some((ext) => existsSync(path + ext));

  const specifier = /(\b(?:from|import)\s*\(?\s*)(["'])(\.{1,2}(?:\/[^"']*)?)\2/g;
  return content.replace(specifier, (match, prefix, quote, spec: string) => {
    if (/\.(c|m)?js$/.test(spec)) return match;
    const base = resolve(sourceDir, spec);
    if (isSource(base)) return `${prefix}${quote}${spec}.js${quote}`;
    if (isSource(join(base, "index"))) {
      return `${prefix}${quote}${spec.replace(/\/$/, "")}/index.js${quote}`;
    }
    throw new Error(`Can't resolve "${spec}" in ${relative(root, filePath)}`);
  });
}

// Clears all of dist before building. Vite's emptyOutDir only empties the
// directories it writes to (dist/esm, dist/cjs), so anything else left in dist
// by an older build would otherwise be published. Vite runs one pass per
// output (ESM, then CJS) and buildStart fires for each, so clear only once.
let distCleared = false;
const cleanDist: Plugin = {
  name: "clean-dist",
  apply: "build",
  buildStart() {
    if (distCleared) return;
    distCleared = true;
    rmSync(resolve(root, outDir), { recursive: true, force: true });
  },
};

// Writes dist/cjs/package.json, which makes Node and TypeScript treat
// everything under dist/cjs as CommonJS.
const cjsPackageJson: Plugin = {
  name: "cjs-package-json",
  generateBundle(options) {
    if (options.format !== "cjs") return;
    this.emitFile({
      type: "asset",
      fileName: "package.json",
      source: `${JSON.stringify({ type: "commonjs" }, null, 2)}\n`,
    });
  },
};

export default defineConfig({
  resolve: { alias },
  plugins: [
    cleanDist,
    dts({
      tsconfigPath: "./tsconfig.build.json",
      entryRoot: "src",
      outDirs: typesDirs,
      // Rewrite the path aliases (`@components/...`) to relative imports.
      pathsToAliases: true,
      // The plugin only logs type errors; fail the build on them, as the
      // Rollup TypeScript plugin did.
      afterDiagnostic(diagnostics) {
        if (diagnostics.length) {
          throw new Error(`Type errors: ${diagnostics.length} (see above).`);
        }
      },
      beforeWriteFile: (filePath, content) => ({
        content: addDeclarationExtensions(filePath, content),
      }),
    }),
    cjsPackageJson,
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
