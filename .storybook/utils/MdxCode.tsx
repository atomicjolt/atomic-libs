import React from "react";
import { CodeOrSourceMdx } from "@storybook/addon-docs/blocks";
import { styled } from "storybook/theming/emotion";

/** A whole inline code span that is a color: hsl(), hsla(), rgb(), rgba() or hex. */
const COLOR = /^(?:(?:hsla?|rgba?)\([^()]*\)|#[0-9a-f]{3,8})$/i;

const CHECKERBOARD =
  "conic-gradient(#ccc 25%, #fff 0 50%, #ccc 0 75%, #fff 0) 0 0 / 8px 8px";

const Swatch = styled.span(({ theme }) => ({
  display: "inline-block",
  width: "1em",
  height: "1em",
  marginRight: 6,
  verticalAlign: "-0.15em",
  borderRadius: 3,
  border: `1px solid ${theme.appBorderColor}`,
}));

/**
 * The `code` element of MDX docs pages: Storybook's default, plus a color
 * swatch before inline code that is a color value (e.g. `hsl(189, 94%, 43%)`
 * in the Design Tokens tables). The swatch is only drawn on the page; the
 * MDX source stays plain markdown, which is what AI agents read.
 */
export function MdxCode(props: React.ComponentProps<typeof CodeOrSourceMdx>) {
  const { className, children } = props;
  const text = typeof children === "string" ? children.trim() : null;

  if (!className && text && COLOR.test(text)) {
    return (
      <span style={{ whiteSpace: "nowrap" }}>
        <Swatch
          aria-hidden
          // The color layered over a checkerboard, so translucent colors read.
          style={{
            background: `linear-gradient(${text}, ${text}), ${CHECKERBOARD}`,
          }}
        />
        <CodeOrSourceMdx {...props} />
      </span>
    );
  }

  return <CodeOrSourceMdx {...props} />;
}
