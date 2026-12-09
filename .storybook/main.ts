import { defineMain } from "@storybook/react-vite/node";
import remarkGfm from "remark-gfm";
import { fileURLToPath } from "node:url";
import { mergeConfig } from "vite";
import { dirname } from "node:path";

export default defineMain({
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
          // CSF Factories stories import the preview as `#.storybook/preview`.
          // Node resolves `#` imports from the nearest package.json, which
          // for stories under packages/* is the package's, not the root's.
          {
            find: /^#\.storybook\/preview$/,
            replacement: fileURLToPath(
              new URL("./preview.tsx", import.meta.url)
            ),
          },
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
              new URL(
                "../packages/atomic-elements/src/index.ts",
                import.meta.url
              )
            ),
          },
        ],
      },
    });
  },

  addons: [
    getAbsolutePath("@storybook/addon-links"),
    {
      name: getAbsolutePath("@storybook/addon-docs"),
      options: {
        // GitHub-flavored markdown (tables, strikethrough, task lists) in
        // MDX pages. MDX 3 leaves it out by default.
        mdxPluginOptions: {
          mdxCompileOptions: { remarkPlugins: [remarkGfm] },
        },
      },
    },
  ],

  staticDirs: ["../public"],

  framework: {
    name: getAbsolutePath("@storybook/react-vite"),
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

  // The component manifest (what the Storybook MCP server shows agents) gets
  // its props from a separate docgen pass, which the options above don't
  // reach. This provider runs after React's and cleans up those props:
  // icon-name unions are shown as their type name, and deprecated props are
  // left out. See docgen/cleanDocgen.mjs.
  experimental_docgenProvider: async (existing = []) => [
    ...existing,
    {
      moduleSpecifier: fileURLToPath(
        new URL("./docgen/cleanDocgen.mjs", import.meta.url)
      ),
      options: {
        rootDir: fileURLToPath(new URL("..", import.meta.url)),
        iconTypes: [
          {
            name: "MaterialIcons",
            file: fileURLToPath(
              new URL(
                "../packages/atomic-elements/src/types/icons/materialIcons.ts",
                import.meta.url
              )
            ),
          },
          {
            name: "MaterialSymbols",
            file: fileURLToPath(
              new URL(
                "../packages/atomic-elements/src/types/icons/materialSymbols.ts",
                import.meta.url
              )
            ),
          },
        ],
      },
    },
  ],

  docs: {
    defaultName: "Overview",
  },
  storySorts: [
    {
      // Also sort by entry name, so a nested order can place an entry (e.g.
      // an attached MDX Overview). Names without an order keep file order.
      includeNames: true,
      order: [
        "Welcome",
        "Elements",
        [
          "Introduction",
          "Installation",
          "Foundations",
          // Style Props' Overview is an attached MDX page, indexed after its
          // stories; list it first, like autodocs pages.
          [
            "Design Tokens",
            "Style Props",
            ["Overview", "*"],
            "Icons",
            ["Icon Gallery", "Icon Names"],
          ],
          "Theming",
          [
            "Introduction",
            "Color Schemes",
            "Variants",
            "CSS Layers",
            "Theme Playground",
          ],
          "Guides",
          [
            "Choosing Components",
            "Fields",
            "Collections",
            "Links and Routing",
            "Accessibility",
            "Localization",
          ],
          "Layout",
          ["View", "Flex", "Grid", "Group", "ScrollArea", "Divider"],
          "Typography",
          ["Text", "Heading", "Strong", "Em", "Link"],
          "Content",
          [
            "Card",
            "List",
            "Table",
            ["Table", "Skeleton"],
            "Disclosure",
            "Chips",
            "Icons",
          ],
          "Navigation",
          ["Navbar", "Tabs", "Pagination"],
          "Actions",
          ["Button", "IconButton", "ButtonGroup", "FileTrigger", "Menus"],
          "Inputs",
          [
            "Text",
            ["TextInput", "TextAreaInput", "NumberInput", "SearchInput"],
            "Selection",
            [
              "CheckBox",
              "RadioGroup",
              "ToggleSwitch",
              "Select",
              "CustomSelect",
              "ComboBox",
              "MultiSelect",
              "ListBox",
            ],
            "Date & Time",
            "Files",
          ],
          "Fields",
          ["Field", "TextField", "*", "Parts"],
          "Overlays",
          ["Popover", "OverlayTrigger", "ToolTip", "Modals"],
          "Feedback",
          ["Loading", "Messages", "Animations", "ErrorBoundary"],
          "Formatting",
        ],
        "JSON Forms",
        ["Introduction", "useJsonForm", "Controls", "Layouts", "Rules"],
        "Forms",
        [
          "Introduction",
          "Validation",
          "Composed Fields",
          "All Inputs",
          "Defaults And Reset",
          "Server Errors",
        ],
      ],
    },
  ],
});

/**
 * This function is used to resolve the absolute path of a package.
 * It is needed in projects that are set up within a monorepo.
 */
function getAbsolutePath(value: string): any {
  return dirname(fileURLToPath(import.meta.resolve(`${value}/package.json`)));
}
