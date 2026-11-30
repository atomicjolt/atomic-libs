import { fileURLToPath } from "node:url";
import { mergeConfig } from "vite";
import type { StorybookConfig } from "@storybook/react-vite";

const config: StorybookConfig = {
  // Each package gets its own section in the sidebar.
  stories: [
    // The landing page: what's in this Storybook and where the guides are.
    "./Welcome.mdx",
    {
      directory: "../packages/atomic-elements",
      files: "**/*.stories.@(js|jsx|ts|tsx)",
      titlePrefix: "Elements",
    },
    {
      // Only src/: atomic-elements/docs holds Docusaurus pages.
      directory: "../packages/atomic-elements/src",
      files: "**/*.mdx",
      titlePrefix: "Elements",
    },
    {
      directory: "../packages/jsonforms/src/stories",
      files: "**/*.@(mdx|stories.@(js|jsx|ts|tsx))",
      titlePrefix: "JSON Forms",
    },
    {
      directory: "../packages/forms/lib/stories",
      files: "**/*.@(mdx|stories.@(js|jsx|ts|tsx))",
      titlePrefix: "Forms",
    },
  ],

  async viteFinal(config) {
    return mergeConfig(config, {
      resolve: {
        alias: [
          // Forms stories show copyable examples that import from the
          // package by name; resolve that to its source.
          {
            find: /^@atomicjolt\/forms$/,
            replacement: fileURLToPath(
              new URL("../packages/forms/lib/index.ts", import.meta.url)
            ),
          },
          // Other packages import the built `@atomicjolt/atomic-elements`.
          // Point them at its source, so Storybook has one copy of the
          // library (one ElementsProvider/theme context) and picks up
          // changes without a rebuild.
          {
            find: /^@atomicjolt\/atomic-elements$/,
            replacement: fileURLToPath(
              new URL("../packages/atomic-elements/src/index.ts", import.meta.url)
            ),
          },
        ],
      },
    });
  },

  addons: ["@storybook/addon-links", "@storybook/addon-docs"],

  staticDirs: ["../public"],

  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
  core: {
    disableTelemetry: true,
  },

  typescript: {
    check: false,
    reactDocgen: "react-docgen-typescript",
    reactDocgenTypescriptOptions: {
      // Type-check components with the package's tsconfig, so docgen can
      // resolve its path aliases (@components, @hooks, @styles). Without
      // them, props imported through an alias resolve to nothing: Button,
      // IconButton and ButtonGroup had no props at all.
      tsconfigPath: fileURLToPath(
        new URL("../packages/atomic-elements/tsconfig.json", import.meta.url)
      ),
      // Only document the library's components. Storybook's own config
      // files (.storybook/, the story helpers) are outside that tsconfig,
      // so docgen would skip them anyway, with a warning for each.
      include: ["**/packages/atomic-elements/src/**/*.tsx"],
      // Report `boolean | undefined` as `boolean`, so optional props get a
      // matching control instead of a JSON object editor.
      shouldRemoveUndefinedFromOptional: true,
      shouldExtractLiteralValuesFromEnum: true,
      // Setting propFilter replaces Storybook's default filter.
      propFilter: (prop) => {
        // Leave deprecated props out of the docs. They stay in the types,
        // where the @deprecated tag points people at the replacement.
        if ((prop as { tags?: Record<string, string> }).tags?.deprecated) {
          return false;
        }
        // Storybook's default rule: skip props inherited from node_modules
        // types (HTML attributes etc.).
        return prop.parent ? !/node_modules/.test(prop.parent.fileName) : true;
      },
    },
  },

  docs: {
    defaultName: "Overview",
  },
};

export default config;
