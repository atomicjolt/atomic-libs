import React from "react";
import { definePreview } from "@storybook/react-vite";
import {
  Title,
  Subtitle,
  Description,
  Primary,
  Stories,
} from "@storybook/addon-docs/blocks";

import { defaultTheme } from "../packages/atomic-elements/src/styles";
import { ElementsProvider } from "../packages/atomic-elements/src/components/ElementsProvider";
import { CssVariablesTable } from "./utils/CssVariablesTable";
import { MdxCode } from "./utils/MdxCode";
import { fixInferredArgTypes } from "./utils/argTypes.mjs";
import { MainControls, StylePropsControls } from "./utils/StylePropsControls";
import {
  DocsStoryColorScheme,
  ElementsDocsContainer,
  PublishDocsColorScheme,
} from "./utils/ElementsDocsContainer";
import addonLinks from "@storybook/addon-links";
import addonDocs from "@storybook/addon-docs";
import { enablePointerCaptureWorkaround } from "./utils/pointerCapture";

enablePointerCaptureWorkaround();

/**
 * Elements used to render MDX docs pages, merged over Storybook's defaults
 * (its DocsRenderer reads `parameters.docs.components`). Adds color swatches
 * to inline code that is a color value. Spread in from a variable because the
 * docs parameter types don't list `components`.
 */
const mdxComponents = { components: { code: MdxCode } };

export default definePreview({
  argTypesEnhancers: [fixInferredArgTypes],

  globalTypes: {
    colorScheme: {
      description: "Color scheme for all stories",
      toolbar: {
        title: "Color scheme",
        icon: "mirror",
        items: [
          { value: "light", title: "Light" },
          { value: "dark", title: "Dark" },
        ],
        dynamicTitle: true,
      },
    },
  },

  initialGlobals: {
    colorScheme: "light",
  },

  decorators: [
    (Story, context) => {
      const colorScheme = context.globals.colorScheme ?? "light";

      // Docs pages render many stories, so the root provider lives in the
      // docs container (see ElementsDocsContainer) and each story gets a
      // nested provider that inherits its color scheme.
      if (context.viewMode === "docs") {
        return (
          <>
            <PublishDocsColorScheme value={colorScheme} />
            <DocsStoryColorScheme>
              <ElementsProvider theme={defaultTheme}>
                <Story />
              </ElementsProvider>
            </DocsStoryColorScheme>
          </>
        );
      }

      return (
        <ElementsProvider
          theme={defaultTheme}
          applyDefaultStyles
          colorScheme={colorScheme}
        >
          {/* Story view: the canvas is the components' page, so give it their
              background, whatever Storybook's UI theme is. */}
          <style>
            {
              "body { background-color: var(--background-clr); color: var(--text-clr); }"
            }
          </style>
          <Story />
        </ElementsProvider>
      );
    },
  ],

  parameters: {
    jsx: {
      // Keep code snippets copyable: drop the spy handlers that `action`
      // argTypes inject (they print as `onPress={() => {}}`). Render-prop
      // functions such as `children` are kept.
      filterProps: (value: unknown, key: string) =>
        value !== undefined &&
        !(typeof value === "function" && /^on[A-Z]/.test(key)),
    },
    docs: {
      container: ElementsDocsContainer,
      ...mdxComponents,
      page: () => (
        <>
          <Title />
          <Subtitle />
          <Description />
          <Primary />
          <MainControls />
          <StylePropsControls />
          <CssVariablesTable />
          <Stories />
        </>
      ),
    },
  },

  tags: ["autodocs"],
  addons: [addonLinks(), addonDocs()],
});
