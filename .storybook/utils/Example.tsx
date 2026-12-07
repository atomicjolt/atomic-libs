import React from "react";
import { styled } from "storybook/theming/emotion";

/*
 * A live example on an MDX guide page: the rendered components, then the
 * code that makes them. Write the code as a fenced code block inside
 * `Example.Code`, so it stays plain text in the MDX source, which is what AI
 * agents read through the Storybook MCP server.
 *
 *   <Example>
 *     <Example.Rendered>
 *       <Button>Save</Button>
 *     </Example.Rendered>
 *     <Example.Code>
 *
 *     ```jsx
 *     <Button>Save</Button>
 *     ```
 *
 *     </Example.Code>
 *   </Example>
 */

interface ExampleProps {
  style?: React.CSSProperties;
  children: React.ReactNode;
}

export function Example({ style, children }: ExampleProps) {
  return <Frame style={style}>{children}</Frame>;
}

/**
 * The live components. `docs-story` gives them the toolbar's color scheme
 * (see ElementsDocsContainer) and `sb-unstyled` keeps the docs page's
 * typography off them, as in a story preview.
 */
Example.Rendered = function ExampleRendered({ style, children }: ExampleProps) {
  return (
    <Rendered className="docs-story sb-unstyled" style={style}>
      {children}
    </Rendered>
  );
};

Example.Code = function ExampleCode({ style, children }: ExampleProps) {
  return <Code style={style}>{children}</Code>;
};

const Frame = styled.div(({ theme }) => ({
  margin: "25px 0 40px",
  border: `1px solid ${theme.appBorderColor}`,
  borderRadius: theme.appBorderRadius,
  overflow: "hidden",
  boxShadow: "rgba(0, 0, 0, 0.10) 0 1px 3px 0",
}));

// The same padding as a story preview on a docs page.
const Rendered = styled.div({
  padding: "32px 22px",
  overflowX: "auto",
  background: "var(--background-clr)",
  color: "var(--text-clr)",
});

const Code = styled.div(({ theme }) => ({
  borderTop: `1px solid ${theme.appBorderColor}`,
  // MDX wraps the fenced code in a <pre>, and Storybook's code block inside
  // it (.docblock-source) brings its own frame and margins. The Example's
  // frame replaces them, so the code sits flush under the preview, as in a
  // story's "Show code" panel.
  "& > pre": { margin: 0, padding: 0 },
  "& .docblock-source": {
    margin: 0,
    border: "none",
    borderRadius: 0,
    boxShadow: "none",
  },
}));
