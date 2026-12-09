import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Ct as t,at as n,et as r,ot as i,st as a}from"./iframe-FIEQ12dw.js";function o(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...a(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(r,{title:`Installation`}),`
`,(0,c.jsx)(t.h1,{id:`installation`,children:`Installation`}),`
`,(0,c.jsx)(t.p,{children:`This page takes you from an empty React app to a rendered component.`}),`
`,(0,c.jsx)(t.h2,{id:`1-install-the-package`,children:`1. Install the package`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-bash`,children:`npm install @atomicjolt/atomic-elements
`})}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-bash`,children:`yarn add @atomicjolt/atomic-elements
`})}),`
`,(0,c.jsxs)(t.p,{children:[`The only peer dependencies are `,(0,c.jsx)(t.code,{children:`react`}),` and `,(0,c.jsx)(t.code,{children:`react-dom`}),` (18 or 19). styled-components, React Aria
and React Stately are regular dependencies and are installed for you.`]}),`
`,(0,c.jsxs)(t.blockquote,{children:[`
`,(0,c.jsxs)(t.p,{children:[`Install `,(0,c.jsx)(t.code,{children:`@atomicjolt/atomic-elements@3.8.0`}),` or later. Earlier 3.x releases had loosely pinned
React Aria dependencies that can break `,(0,c.jsx)(t.code,{children:`Table`}),`. See `,(0,c.jsx)(t.a,{href:`https://atomicjolt.github.io/atomic-libs/elements/Migrating#peer-dependency-versions-react-aria--react-stately`,rel:`nofollow`,children:`Migrating`}),`.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`2-load-the-fonts`,children:`2. Load the fonts`}),`
`,(0,c.jsx)(t.p,{children:`The components expect these fonts on the page. The library does not load them for you.`}),`
`,(0,c.jsxs)(t.table,{children:[(0,c.jsx)(t.thead,{children:(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.th,{children:`Font`}),(0,c.jsx)(t.th,{children:`Needed for`})]})}),(0,c.jsxs)(t.tbody,{children:[(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.a,{href:`https://fonts.google.com/specimen/Lato`,rel:`nofollow`,children:`Lato`})}),(0,c.jsxs)(t.td,{children:[`All text (the default `,(0,c.jsx)(t.code,{children:`font-family`}),` token)`]})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.a,{href:`https://fonts.google.com/icons?icon.set=Material+Icons`,rel:`nofollow`,children:`Material Icons`})}),(0,c.jsxs)(t.td,{children:[(0,c.jsx)(t.a,{href:`?path=/docs/elements-content-icons-materialicon--overview`,children:(0,c.jsx)(t.code,{children:`MaterialIcon`})}),`, `,(0,c.jsx)(t.code,{children:`IconButton`}),`, and every component that draws an icon (selects, date pickers, banners, ...)`]})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.a,{href:`https://fonts.google.com/icons`,rel:`nofollow`,children:`Material Symbols`})}),(0,c.jsxs)(t.td,{children:[`Only the `,(0,c.jsx)(t.a,{href:`?path=/docs/elements-content-icons-materialsymbol--overview`,children:(0,c.jsx)(t.code,{children:`MaterialSymbol`})}),` component`]})]})]})]}),`
`,(0,c.jsxs)(t.p,{children:[`Loading them from Google Fonts in your HTML `,(0,c.jsx)(t.code,{children:`<head>`}),`:`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-html`,children:`<!-- Lato: light (300), regular (400) and bold (700), the weights the
     theme's font-weight tokens use. -->
<link
  href="https://fonts.googleapis.com/css2?family=Lato:wght@300;400;700&display=swap"
  rel="stylesheet"
/>

<!-- Material Icons (filled). Required. -->
<link
  href="https://fonts.googleapis.com/icon?family=Material+Icons"
  rel="stylesheet"
/>

<!-- Optional: only if you use <MaterialIcon iconVariant="outlined" | "round" | "sharp" | "two-tone" /> -->
<link
  href="https://fonts.googleapis.com/icon?family=Material+Icons+Outlined|Material+Icons+Round|Material+Icons+Sharp|Material+Icons+Two+Tone"
  rel="stylesheet"
/>

<!-- Optional: only if you use <MaterialSymbol /> (its default variant is "outlined") -->
<link
  href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined"
  rel="stylesheet"
/>
`})}),`
`,(0,c.jsxs)(t.p,{children:[`To use a different text font, load it instead and change the `,(0,c.jsx)(t.code,{children:`font-family`}),` token in your
`,(0,c.jsx)(t.a,{href:`?path=/docs/elements-theming-introduction--overview`,children:`theme`}),`.`]}),`
`,(0,c.jsxs)(t.h2,{id:`3-wrap-your-app-in-elementsprovider`,children:[`3. Wrap your app in `,(0,c.jsx)(t.code,{children:`ElementsProvider`})]}),`
`,(0,c.jsxs)(t.p,{children:[`Render one `,(0,c.jsx)(t.code,{children:`ElementsProvider`}),` at the root of your app. It writes the theme's CSS variables to the
page, places component styles in a `,(0,c.jsx)(t.a,{href:`?path=/docs/elements-theming-css-layers--overview`,children:`CSS layer`}),`, and manages
the `,(0,c.jsx)(t.a,{href:`?path=/docs/elements-theming-color-schemes--overview`,children:`color scheme`}),`. Components rendered outside it have no theme
variables, so they lose their colors, sizes and spacing.`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`import { createRoot } from "react-dom/client";
import { ElementsProvider } from "@atomicjolt/atomic-elements";
import { App } from "./App";

createRoot(document.getElementById("root")!).render(
  <ElementsProvider applyDefaultStyles>
    <App />
  </ElementsProvider>
);
`})}),`
`,(0,c.jsxs)(t.h3,{id:`elementsprovider-props`,children:[(0,c.jsx)(t.code,{children:`ElementsProvider`}),` props`]}),`
`,(0,c.jsxs)(t.table,{children:[(0,c.jsx)(t.thead,{children:(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.th,{children:`Prop`}),(0,c.jsx)(t.th,{children:`Default`}),(0,c.jsx)(t.th,{children:`Description`})]})}),(0,c.jsxs)(t.tbody,{children:[(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`theme`})}),(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`defaultTheme`})}),(0,c.jsxs)(t.td,{children:[`A theme from `,(0,c.jsx)(t.a,{href:`?path=/docs/elements-theming-introduction--overview`,children:(0,c.jsx)(t.code,{children:`createTheme`})}),`.`]})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`applyDefaultStyles`})}),(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`false`})}),(0,c.jsx)(t.td,{children:`Adds a small set of global styles. See below.`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`layerName`})}),(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`"elements"`})}),(0,c.jsxs)(t.td,{children:[`Name of the CSS `,(0,c.jsx)(t.code,{children:`@layer`}),` that holds component styles. `,(0,c.jsx)(t.code,{children:`null`}),` turns layering off. See `,(0,c.jsx)(t.a,{href:`?path=/docs/elements-theming-css-layers--overview`,children:`CSS Layers`}),`.`]})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`colorScheme`})}),(0,c.jsx)(t.td,{}),(0,c.jsxs)(t.td,{children:[`Controlled color scheme: `,(0,c.jsx)(t.code,{children:`"light"`}),`, `,(0,c.jsx)(t.code,{children:`"dark"`}),`, another scheme in your theme, or `,(0,c.jsx)(t.code,{children:`"system"`}),`.`]})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`defaultColorScheme`})}),(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`"light"`})}),(0,c.jsxs)(t.td,{children:[`Starting color scheme when `,(0,c.jsx)(t.code,{children:`colorScheme`}),` isn't set.`]})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`onColorSchemeChange`})}),(0,c.jsx)(t.td,{}),(0,c.jsxs)(t.td,{children:[`Called when `,(0,c.jsx)(t.code,{children:`useColorScheme().setColorScheme`}),` changes the scheme.`]})]})]})]}),`
`,(0,c.jsxs)(t.p,{children:[`The color scheme props are covered in `,(0,c.jsx)(t.a,{href:`?path=/docs/elements-theming-color-schemes--overview`,children:`Color Schemes`}),`.`]}),`
`,(0,c.jsxs)(t.blockquote,{children:[`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`One provider per page`})}),`
`,(0,c.jsxs)(t.p,{children:[`The color scheme is set on `,(0,c.jsx)(t.code,{children:`<html>`}),`, so mount a single `,(0,c.jsx)(t.code,{children:`ElementsProvider`}),` at the root. Nested
providers ignore their color scheme props, and side-by-side providers log a warning.`]}),`
`]}),`
`,(0,c.jsxs)(t.h3,{id:`what-applydefaultstyles-does`,children:[`What `,(0,c.jsx)(t.code,{children:`applyDefaultStyles`}),` does`]}),`
`,(0,c.jsx)(t.p,{children:`It adds these global rules:`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`html { font-size: 10px }`}),`, so `,(0,c.jsx)(t.code,{children:`1rem`}),` is 10px.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`font-family: var(--font-family)`}),` and font smoothing on `,(0,c.jsx)(t.code,{children:`html`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`box-sizing: border-box`}),` on every element.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Hides the focus outline for mouse focus (`,(0,c.jsx)(t.code,{children:`:focus:not(:focus-visible)`}),`), keeping it for keyboard focus.`]}),`
`,(0,c.jsxs)(t.li,{children:[`In a dark (or any non-`,(0,c.jsx)(t.code,{children:`light`}),`) color scheme, sets the `,(0,c.jsx)(t.code,{children:`<body>`}),` background and text color from the theme.`]}),`
`]}),`
`,(0,c.jsxs)(t.blockquote,{children:[`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.strong,{children:`Component sizes assume a 10px root font size`})}),`
`,(0,c.jsxs)(t.p,{children:[`Component styles use `,(0,c.jsx)(t.code,{children:`rem`}),` units written for `,(0,c.jsx)(t.code,{children:`1rem = 10px`}),` (for example, button text is
`,(0,c.jsx)(t.code,{children:`1.6rem`}),`, or 16px). If you don't use `,(0,c.jsx)(t.code,{children:`applyDefaultStyles`}),`, set the root size yourself or
components will render about 60% larger:`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-css`,children:`html {
  font-size: 10px; /* or 62.5% */
}
`})}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`If your app already has a CSS reset and sets the root font size, you can leave
`,(0,c.jsx)(t.code,{children:`applyDefaultStyles`}),` off and add only what you need.`]}),`
`,(0,c.jsx)(t.h2,{id:`4-render-a-component`,children:`4. Render a component`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`import { useState } from "react";
import { Button, Flex, Text, TextInput } from "@atomicjolt/atomic-elements";

export function App() {
  const [name, setName] = useState("");

  return (
    <Flex $direction="column" $gap="3" $p="4" $maxWidth="400px">
      <TextInput
        label="Your name"
        message="As it appears in your LMS profile"
        value={name}
        onChange={setName}
        size="full"
      />
      <Button onPress={() => alert(\`Hello, \${name || "stranger"}\`)}>
        Say hello
      </Button>
      <Text $color="text-clr-secondary">You typed: {name}</Text>
    </Flex>
  );
}
`})}),`
`,(0,c.jsx)(t.p,{children:`A few conventions to know up front:`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Events follow React Aria.`}),` Buttons use `,(0,c.jsx)(t.code,{children:`onPress`}),`, not `,(0,c.jsx)(t.code,{children:`onClick`}),`. Inputs call `,(0,c.jsx)(t.code,{children:`onChange`}),` with
the `,(0,c.jsx)(t.strong,{children:`value`}),`, not a DOM event.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Boolean states use `,(0,c.jsx)(t.code,{children:`is*`}),` names:`]}),` `,(0,c.jsx)(t.code,{children:`isDisabled`}),`, `,(0,c.jsx)(t.code,{children:`isRequired`}),`, `,(0,c.jsx)(t.code,{children:`isInvalid`}),`, `,(0,c.jsx)(t.code,{children:`isReadOnly`}),`, `,(0,c.jsx)(t.code,{children:`isLoading`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[`Props starting with `,(0,c.jsx)(t.code,{children:`$`}),` are style props`]}),` (`,(0,c.jsx)(t.code,{children:`$gap`}),`, `,(0,c.jsx)(t.code,{children:`$p`}),`, `,(0,c.jsx)(t.code,{children:`$color`}),`). They map to CSS and accept
theme tokens. See `,(0,c.jsx)(t.a,{href:`?path=/docs/elements-foundations-style-props--overview`,children:`Style props`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Errors show only when the field is invalid.`}),` `,(0,c.jsx)(t.code,{children:`error="..."`}),` is displayed when `,(0,c.jsx)(t.code,{children:`isInvalid`}),` is true.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`optional-connect-your-ai-agent-to-storybook`,children:`Optional: connect your AI agent to Storybook`}),`
`,(0,c.jsxs)(t.p,{children:[`The component reference is also available as a
`,(0,c.jsx)(t.a,{href:`https://storybook.js.org/docs/ai/mcp/overview`,rel:`nofollow`,children:`Storybook MCP server`}),`. Add it to your AI coding agent
(Claude Code, Cursor, Copilot, etc.) and the agent can look up the components, their props and usage
examples while it writes code, instead of guessing them. It reads the Storybook published from `,(0,c.jsx)(t.code,{children:`main`}),`, so
it's always up to date.`]}),`
`,(0,c.jsx)(t.p,{children:`Run this in your app's project:`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-bash`,children:`npx mcp-add --name atomic-storybook --type http --url "https://atomic-storybook-mcp.atomicjolt-dev.workers.dev/mcp" --scope project
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://www.npmjs.com/package/mcp-add`,rel:`nofollow`,children:(0,c.jsx)(t.code,{children:`mcp-add`})}),` asks which agents to configure. To skip the
question, name them with `,(0,c.jsx)(t.code,{children:`--clients`}),`, e.g. `,(0,c.jsx)(t.code,{children:`--clients "claude code"`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`--scope project`}),` adds the server to this project's agent config, so everyone on the project gets it.
Use `,(0,c.jsx)(t.code,{children:`--scope global`}),` to add it for yourself in every project instead.`]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:`The server is public, so there's no login. Start a new agent session after adding it, then ask the agent
to list the Storybook documentation to check it works.`}),`
`,(0,c.jsx)(t.h2,{id:`next-steps`,children:`Next steps`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:`Browse the components in the components in this Storybook.`}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`?path=/docs/elements-theming-introduction--overview`,children:`Customize the theme`}),` or add a `,(0,c.jsx)(t.a,{href:`?path=/docs/elements-theming-color-schemes--overview`,children:`dark mode toggle`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Building forms? Read the `,(0,c.jsx)(t.a,{href:`?path=/docs/elements-guides-fields--overview`,children:`Fields guide`}),`.`]}),`
`,(0,c.jsxs)(t.li,{children:[`Writing tests? See the `,(0,c.jsx)(t.a,{href:`https://atomicjolt.github.io/atomic-libs/elements/Migrating#testing`,rel:`nofollow`,children:`jsdom shims`}),` that overlay components need.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),i(),n()})))()}l();export{s as default};