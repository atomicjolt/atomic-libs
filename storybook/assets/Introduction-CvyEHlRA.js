import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Ct as t,at as n,et as r,ot as i,st as a}from"./iframe-ByPTNf3W.js";function o(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...a(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(r,{title:`Theming/Introduction`}),`
`,(0,c.jsx)(t.h1,{id:`theming`,children:`Theming`}),`
`,(0,c.jsxs)(t.p,{children:[`Every color, font, size and spacing value in Atomic Elements is a `,(0,c.jsx)(t.strong,{children:`token`}),`: a named value that
`,(0,c.jsx)(t.code,{children:`ElementsProvider`}),` writes to the page as a CSS custom property. `,(0,c.jsx)(t.code,{children:`accent-clr`}),` becomes
`,(0,c.jsx)(t.code,{children:`--accent-clr`}),`, `,(0,c.jsx)(t.code,{children:`space-3`}),` becomes `,(0,c.jsx)(t.code,{children:`--space-3`}),`, and so on. Components read these variables, so
changing a token restyles every component that uses it.`]}),`
`,(0,c.jsx)(t.p,{children:`You can change tokens in two ways:`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`In a theme`}),`, with `,(0,c.jsx)(t.code,{children:`createTheme`}),`. Use this for app-wide branding.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`In CSS`}),`, by setting the custom property. Use this for one-off overrides, or to restyle a
single area of the page.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`creating-a-theme`,children:`Creating a theme`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`createTheme`}),` takes:`]}),`
`,(0,c.jsxs)(t.table,{children:[(0,c.jsx)(t.thead,{children:(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.th,{children:`Option`}),(0,c.jsx)(t.th,{children:`Description`})]})}),(0,c.jsxs)(t.tbody,{children:[(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`base`})}),(0,c.jsxs)(t.td,{children:[`A theme to extend. Pass `,(0,c.jsx)(t.code,{children:`defaultTheme`}),` to keep every token you don't override.`]})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`variables`})}),(0,c.jsx)(t.td,{children:`Tokens shared by every color scheme: palette shades, spacing, fonts, sizes, component tokens.`})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:(0,c.jsx)(t.code,{children:`colorSchemes`})}),(0,c.jsxs)(t.td,{children:[`Per-scheme tokens, keyed by scheme name (`,(0,c.jsx)(t.code,{children:`light`}),`, `,(0,c.jsx)(t.code,{children:`dark`}),`, or your own). Semantic color tokens go here. See `,(0,c.jsx)(t.a,{href:`?path=/docs/elements-theming-color-schemes--overview`,children:`Color Schemes`}),`.`]})]})]})]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`import { createTheme, defaultTheme } from "@atomicjolt/atomic-elements";

export const theme = createTheme({
  base: defaultTheme,
  variables: {
    "font-family": '"Inter", sans-serif',
    radius: "8px",
  },
  colorSchemes: {
    light: {
      variables: { "background-clr": "hsl(40, 30%, 98%)" },
    },
    dark: {
      variables: { "background-clr": "hsl(220, 15%, 10%)" },
    },
  },
});
`})}),`
`,(0,c.jsxs)(t.p,{children:[`To change the brand color, swap the primary palette rather than setting `,(0,c.jsx)(t.code,{children:`accent-clr`}),` per scheme;
see `,(0,c.jsx)(t.a,{href:`#which-layer-to-override`,children:`Which layer to override`}),`.`]}),`
`,(0,c.jsxs)(t.blockquote,{children:[`
`,(0,c.jsx)(t.p,{children:(0,c.jsxs)(t.strong,{children:[`Always pass `,(0,c.jsx)(t.code,{children:`base: defaultTheme`})]})}),`
`,(0,c.jsxs)(t.p,{children:[`Without a `,(0,c.jsx)(t.code,{children:`base`}),`, the theme contains only the tokens you list and components lose the rest of
their styles.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`using-the-theme`,children:`Using the theme`}),`
`,(0,c.jsxs)(t.p,{children:[`Pass the theme to `,(0,c.jsx)(t.code,{children:`ElementsProvider`}),`:`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`import { ElementsProvider } from "@atomicjolt/atomic-elements";
import { theme } from "./theme";

function App() {
  return (
    <ElementsProvider theme={theme} applyDefaultStyles>
      {/* Your application */}
    </ElementsProvider>
  );
}
`})}),`
`,(0,c.jsx)(t.p,{children:`Create the theme once, at module level, rather than inside a component, so it isn't rebuilt on
every render.`}),`
`,(0,c.jsx)(t.h2,{id:`using-tokens-in-your-own-css`,children:`Using tokens in your own CSS`}),`
`,(0,c.jsx)(t.p,{children:`Every token is available as a CSS variable, so your own styles can follow the theme and the
active color scheme:`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-css`,children:`.course-card {
  background-color: var(--background-clr-raised);
  color: var(--text-clr);
  border: var(--border);
  border-radius: var(--radius);
  padding: var(--space-4);
  box-shadow: var(--shadow-md);
}
`})}),`
`,(0,c.jsxs)(t.p,{children:[`Components' `,(0,c.jsx)(t.a,{href:`?path=/docs/elements-foundations-style-props--overview`,children:`style props`}),` accept token names directly:
`,(0,c.jsx)(t.code,{children:`<View $bg="background-clr-subtle" $p="4" />`}),`.`]}),`
`,(0,c.jsxs)(t.p,{children:[`The library doesn't mind how your CSS reaches the page: a plain stylesheet, CSS modules,
styled-components or any other approach works. Give a component a `,(0,c.jsx)(t.code,{children:`className`}),` and style it like
any other element. Your rules win over the library's without extra specificity, because its styles
sit in a `,(0,c.jsx)(t.a,{href:`?path=/docs/elements-theming-css-layers--overview`,children:`CSS layer`}),`.`]}),`
`,(0,c.jsx)(t.p,{children:`Style props have one value at every screen size. For a layout that changes with the viewport, such
as a grid that goes from four columns to one, use media or container queries in your own CSS:`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-css`,children:`.stat-grid {
  display: grid;
  gap: var(--space-4);
  grid-template-columns: repeat(4, 1fr);
}

@media (max-width: 1024px) {
  .stat-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 640px) {
  .stat-grid { grid-template-columns: 1fr; }
}
`})}),`
`,(0,c.jsx)(t.h2,{id:`overriding-tokens-with-css`,children:`Overriding tokens with CSS`}),`
`,(0,c.jsxs)(t.p,{children:[`Because tokens are plain custom properties, you can set them in CSS instead of in a theme. Your
CSS wins over the theme's without any extra specificity, because the theme's variables are
written inside the library's `,(0,c.jsx)(t.a,{href:`?path=/docs/elements-theming-css-layers--overview`,children:`CSS layer`}),`:`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-css`,children:`/* Restyle every primary button in the admin area */
.admin-area {
  --accent-clr-fill: hsl(0, 0%, 20%);
  --accent-clr-fill-hover: hsl(0, 0%, 10%);
}
`})}),`
`,(0,c.jsxs)(t.p,{children:[`Setting a color token on `,(0,c.jsx)(t.code,{children:`:root`}),` in your own CSS also works, but it applies in every color scheme,
dark included. For per-scheme values, use `,(0,c.jsx)(t.code,{children:`colorSchemes`}),` in the theme, or scope the rule with
`,(0,c.jsx)(t.code,{children:`[data-color-scheme="dark"]`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`referencing-other-tokens`,children:`Referencing other tokens`}),`
`,(0,c.jsxs)(t.p,{children:[`A token value can refer to another token with `,(0,c.jsx)(t.code,{children:`{token-name}`}),`. It's written out as
`,(0,c.jsx)(t.code,{children:`var(--token-name)`}),`, so it follows the other token as it changes, including across color schemes:`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`const theme = createTheme({
  base: defaultTheme,
  variables: {
    // Buttons get rounder corners than the rest of the UI
    "btn-border-radius": "{space-3}",
    // With a fallback, used if the referenced token isn't defined
    "card-padding": "{space-5:24px}",
  },
});
`})}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`createTheme`}),` throws if a reference points to a token that doesn't exist and has no fallback.
The `,(0,c.jsx)(t.code,{children:`variableAlias("radius")`}),` helper builds the same `,(0,c.jsx)(t.code,{children:`{radius}`}),` string with type checking on the
name.`]}),`
`,(0,c.jsx)(t.h2,{id:`color-tokens`,children:`Color tokens`}),`
`,(0,c.jsxs)(t.p,{children:[`Tokens come in layers: the `,(0,c.jsx)(t.strong,{children:`palette`}),` (raw color scales), `,(0,c.jsx)(t.strong,{children:`foundations`}),` (borders, fonts, type
scale, spacing, sizes), `,(0,c.jsx)(t.strong,{children:`semantic colors`}),` (what a color is `,(0,c.jsx)(t.em,{children:`for`}),`, mapped per color scheme) and
`,(0,c.jsx)(t.strong,{children:`component tokens`}),` (one component's knobs). Each layer references only the ones before it, so
changing a token changes everything built on it. `,(0,c.jsx)(t.a,{href:`?path=/docs/elements-foundations-design-tokens--overview#how-the-layers-fit-together`,children:`Design Tokens`}),`
explains the layers and lists every token with its value.`]}),`
`,(0,c.jsx)(t.h3,{id:`which-layer-to-override`,children:`Which layer to override`}),`
`,(0,c.jsxs)(t.table,{children:[(0,c.jsx)(t.thead,{children:(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.th,{children:`Goal`}),(0,c.jsx)(t.th,{children:`Override`})]})}),(0,c.jsxs)(t.tbody,{children:[(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Rebrand the accent color in both light and dark`}),(0,c.jsxs)(t.td,{children:[`The `,(0,c.jsx)(t.code,{children:`primary100`}),`…`,(0,c.jsx)(t.code,{children:`primary900`}),` palette shades, in shared `,(0,c.jsx)(t.code,{children:`variables`}),`. Both schemes pick shades from this scale, so one change covers both.`]})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Change what a color is used for (e.g. a darker page background)`}),(0,c.jsxs)(t.td,{children:[`Semantic tokens, under each scheme in `,(0,c.jsx)(t.code,{children:`colorSchemes`}),`.`]})]}),(0,c.jsxs)(t.tr,{children:[(0,c.jsx)(t.td,{children:`Restyle one component`}),(0,c.jsxs)(t.td,{children:[`Its component tokens (e.g. `,(0,c.jsx)(t.code,{children:`btn-border-radius`}),`), in `,(0,c.jsx)(t.code,{children:`variables`}),` or in CSS.`]})]})]})]}),`
`,(0,c.jsxs)(t.p,{children:[`Semantic color tokens belong to a color scheme, so set them under `,(0,c.jsx)(t.code,{children:`colorSchemes.light`}),` (and
`,(0,c.jsx)(t.code,{children:`colorSchemes.dark`}),` if you support it). Setting one in shared `,(0,c.jsx)(t.code,{children:`variables`}),` has no effect. See
`,(0,c.jsx)(t.a,{href:`?path=/docs/elements-theming-color-schemes--overview#overriding-colors`,children:`Overriding colors`}),`.`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`// Rebrand: swap the primary scale. Light and dark follow automatically.
const theme = createTheme({
  base: defaultTheme,
  variables: {
    primary100: "hsl(262, 90%, 95%)",
    primary200: "hsl(262, 85%, 88%)",
    primary300: "hsl(262, 80%, 78%)",
    primary400: "hsl(262, 75%, 66%)",
    primary500: "hsl(262, 70%, 56%)",
    primary600: "hsl(262, 65%, 48%)",
    primary700: "hsl(262, 60%, 42%)",
    primary800: "hsl(262, 60%, 34%)",
    primary900: "hsl(262, 60%, 26%)",
  },
});
`})}),`
`,(0,c.jsxs)(t.p,{children:[`Check contrast after changing the palette: in the light scheme `,(0,c.jsx)(t.code,{children:`accent-clr`}),` is `,(0,c.jsx)(t.code,{children:`primary700`}),`
(text and links on a light background); in the dark scheme it is `,(0,c.jsx)(t.code,{children:`primary400`}),`.`]}),`
`,(0,c.jsx)(t.h3,{id:`using-semantic-colors`,children:`Using semantic colors`}),`
`,(0,c.jsxs)(t.p,{children:[`Use semantic colors for anything colored, so it follows the color scheme. Every one is listed on
`,(0,c.jsx)(t.a,{href:`?path=/docs/elements-foundations-design-tokens--overview#semantic-colors`,children:`Design Tokens`}),`, with its light and dark values. A few that are easy to mix
up:`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`accent-clr`}),` is for accent text, links and icons. `,(0,c.jsx)(t.code,{children:`accent-clr-fill`}),` is for solid backgrounds
behind `,(0,c.jsx)(t.code,{children:`text-clr-on-accent`}),` (primary buttons, selected items, checked controls). The same goes
for the status `,(0,c.jsx)(t.code,{children:`-clr`}),` and `,(0,c.jsx)(t.code,{children:`-clr-fill`}),` tokens.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`text-clr-on-accent`}),` is for text and icons on accent or solid status fills.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`text-clr-inverted`}),` is only for content on `,(0,c.jsx)(t.code,{children:`background-clr-inverted`}),` (tooltips).`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`Some older names are deprecated: they still work, and overriding them still reaches components,
but they will be removed in the next major version. `,(0,c.jsx)(t.a,{href:`?path=/docs/elements-foundations-design-tokens--overview#deprecated-colors`,children:`Design Tokens`}),` lists
each with its replacement.`]}),`
`,(0,c.jsx)(t.h2,{id:`customizing-foundations`,children:`Customizing foundations`}),`
`,(0,c.jsxs)(t.p,{children:[`Foundation tokens are shared by every color scheme, so set them in `,(0,c.jsx)(t.code,{children:`variables`}),`. Their default
values are on `,(0,c.jsx)(t.a,{href:`?path=/docs/elements-foundations-design-tokens--overview#foundations`,children:`Design Tokens`}),`.`]}),`
`,(0,c.jsx)(t.h3,{id:`spacing`,children:`Spacing`}),`
`,(0,c.jsxs)(t.p,{children:[`Spacing style props (`,(0,c.jsx)(t.code,{children:`$p`}),`, `,(0,c.jsx)(t.code,{children:`$gap`}),`, ...) and `,(0,c.jsx)(t.code,{children:`var(--space-N)`}),` read the `,(0,c.jsx)(t.code,{children:`space-0`}),`…`,(0,c.jsx)(t.code,{children:`space-9`}),` scale.
Steps 1 to 4 go up in 4px increments for tight UI spacing (inside controls, between related
items); steps 5 to 9 grow faster, for spacing between sections.`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`const theme = createTheme({
  base: defaultTheme,
  variables: {
    // A roomier layout: widen the larger steps
    "space-5": "32px",
    "space-6": "48px",
    "space-7": "64px",
    "space-8": "80px",
    "space-9": "96px",
  },
});
`})}),`
`,(0,c.jsxs)(t.p,{children:[`Most component padding is set by component tokens instead (for example `,(0,c.jsx)(t.code,{children:`btn-padding-horiz`}),`), so
changing the scale doesn't resize buttons or inputs.`]}),`
`,(0,c.jsx)(t.h3,{id:`type-scale`,children:`Type scale`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`$size`}),` on `,(0,c.jsx)(t.code,{children:`Text`}),` and `,(0,c.jsx)(t.code,{children:`Heading`}),` picks a step from 1 to 9 of the type scale, which sets the font
size, line height and letter spacing together. Each step is three tokens, `,(0,c.jsx)(t.code,{children:`font-size-N`}),`,
`,(0,c.jsx)(t.code,{children:`line-height-N`}),` and `,(0,c.jsx)(t.code,{children:`letter-spacing-N`}),`:`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`const theme = createTheme({
  base: defaultTheme,
  variables: {
    "font-size-1": "13px",
    "line-height-1": "18px",
    "letter-spacing-1": "0em",
    // ...
  },
});
`})}),`
`,(0,c.jsx)(t.h3,{id:`font-family-and-weights`,children:`Font family and weights`}),`
`,(0,c.jsxs)(t.p,{children:[`The default text font is `,(0,c.jsx)(t.a,{href:`https://fonts.google.com/specimen/Lato`,rel:`nofollow`,children:`Lato`}),`, and icons use
`,(0,c.jsx)(t.a,{href:`https://fonts.google.com/icons`,rel:`nofollow`,children:`Material Icons`}),`. Your app has to load both; see
`,(0,c.jsx)(t.a,{href:`?path=/docs/elements-installation--overview#2-load-the-fonts`,children:`Installation`}),`.`]}),`
`,(0,c.jsxs)(t.p,{children:[`The font family and the four weights `,(0,c.jsx)(t.code,{children:`$weight`}),` maps to are tokens. By default they use the
weights Lato has: light is 300, regular 400, and bold 700. Lato has no 500, so medium is also
400. If you switch to a font with a medium weight, set it too. Token values are strings:`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`const theme = createTheme({
  base: defaultTheme,
  variables: {
    "font-family": '"Inter", Arial, sans-serif',
    "font-weight-light": "300",
    "font-weight-regular": "400",
    "font-weight-medium": "500",
    "font-weight-bold": "700",
  },
});
`})}),`
`,(0,c.jsx)(t.h3,{id:`borders-and-sizes`,children:`Borders and sizes`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`radius`}),`, `,(0,c.jsx)(t.code,{children:`border-width`}),`, `,(0,c.jsx)(t.code,{children:`border`}),` (a composite of width, style and `,(0,c.jsx)(t.code,{children:`border-clr`}),`) and `,(0,c.jsx)(t.code,{children:`outline`}),`
set the library's borders and focus outlines. `,(0,c.jsx)(t.code,{children:`size-{sm,md,lg,full}-{x,y}`}),` are the widths and
heights behind components' `,(0,c.jsx)(t.code,{children:`size`}),` prop.`]})]})}function s(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),i(),n()})))()}l();export{s as default};