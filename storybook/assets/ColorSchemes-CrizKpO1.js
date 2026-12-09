import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Ct as t,Z as n,at as r,et as i,ot as a,st as o}from"./iframe-FIEQ12dw.js";import{n as s,r as c}from"./LightAndDark.stories-Dt9Xqn4l.js";function l(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...o(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(i,{title:`Theming/Color Schemes`}),`
`,(0,d.jsx)(t.h1,{id:`color-schemes`,children:`Color Schemes`}),`
`,(0,d.jsxs)(t.p,{children:[`Atomic Elements ships two color schemes, `,(0,d.jsx)(t.code,{children:`light`}),` and `,(0,d.jsx)(t.code,{children:`dark`}),`. A color scheme swaps the
`,(0,d.jsx)(t.a,{href:`?path=/docs/elements-foundations-design-tokens--overview#semantic-colors`,children:`semantic color tokens`}),` (surfaces, text, borders, accent and
status colors) while components stay the same.`]}),`
`,(0,d.jsxs)(t.p,{children:[`Apps render in `,(0,d.jsx)(t.code,{children:`light`}),` unless they choose otherwise, even when the user's operating system
is set to dark mode. Following the OS is opt-in.`]}),`
`,(0,d.jsx)(t.p,{children:`The same screen in both schemes:`}),`
`,(0,d.jsx)(n,{of:s}),`
`,(0,d.jsx)(t.h2,{id:`choosing-a-scheme`,children:`Choosing a scheme`}),`
`,(0,d.jsxs)(t.p,{children:[`Pass `,(0,d.jsx)(t.code,{children:`colorScheme`}),` to `,(0,d.jsx)(t.code,{children:`ElementsProvider`}),`. Use a scheme name, or `,(0,d.jsx)(t.code,{children:`"system"`}),` to follow the
operating system's light/dark setting (and update live when it changes).`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`import { ElementsProvider } from "@atomicjolt/atomic-elements";

function App() {
  return (
    <ElementsProvider colorScheme="dark">
      {/* ... */}
    </ElementsProvider>
  );
}
`})}),`
`,(0,d.jsxs)(t.p,{children:[`The provider sets `,(0,d.jsx)(t.code,{children:`data-color-scheme="<name>"`}),` on the `,(0,d.jsx)(t.code,{children:`<html>`}),` element, and the theme's CSS
variables switch to that scheme. Popovers, modals and tooltips follow automatically.`]}),`
`,(0,d.jsx)(t.h2,{id:`letting-users-switch`,children:`Letting users switch`}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`useColorScheme()`}),` reads the current scheme and changes it from anywhere inside the provider:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`import { Button, useColorScheme } from "@atomicjolt/atomic-elements";

function ColorSchemeToggle() {
  const { resolvedColorScheme, setColorScheme } = useColorScheme();
  const next = resolvedColorScheme === "dark" ? "light" : "dark";

  return (
    <Button onPress={() => setColorScheme(next)}>
      Switch to {next} mode
    </Button>
  );
}
`})}),`
`,(0,d.jsxs)(t.table,{children:[(0,d.jsx)(t.thead,{children:(0,d.jsxs)(t.tr,{children:[(0,d.jsx)(t.th,{children:`Field`}),(0,d.jsx)(t.th,{children:`Meaning`})]})}),(0,d.jsxs)(t.tbody,{children:[(0,d.jsxs)(t.tr,{children:[(0,d.jsx)(t.td,{children:(0,d.jsx)(t.code,{children:`colorScheme`})}),(0,d.jsxs)(t.td,{children:[`What was requested: a scheme name or `,(0,d.jsx)(t.code,{children:`"system"`})]})]}),(0,d.jsxs)(t.tr,{children:[(0,d.jsx)(t.td,{children:(0,d.jsx)(t.code,{children:`resolvedColorScheme`})}),(0,d.jsxs)(t.td,{children:[`The scheme actually shown (`,(0,d.jsx)(t.code,{children:`"system"`}),` resolves to `,(0,d.jsx)(t.code,{children:`light`}),` or `,(0,d.jsx)(t.code,{children:`dark`}),`)`]})]}),(0,d.jsxs)(t.tr,{children:[(0,d.jsx)(t.td,{children:(0,d.jsx)(t.code,{children:`setColorScheme(name)`})}),(0,d.jsx)(t.td,{children:`Request a different scheme`})]}),(0,d.jsxs)(t.tr,{children:[(0,d.jsx)(t.td,{children:(0,d.jsx)(t.code,{children:`colorSchemes`})}),(0,d.jsx)(t.td,{children:`The scheme names the theme defines`})]})]})]}),`
`,(0,d.jsx)(t.h2,{id:`remembering-the-choice`,children:`Remembering the choice`}),`
`,(0,d.jsx)(t.p,{children:`Atomic Elements doesn't store the user's choice; your app decides where it lives (local
storage, your server, a per-user LTI setting). There are two ways to wire it up:`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.strong,{children:`The app owns the value:`}),` pass `,(0,d.jsx)(t.code,{children:`colorScheme`}),` and `,(0,d.jsx)(t.code,{children:`onColorSchemeChange`}),`. `,(0,d.jsx)(t.code,{children:`setColorScheme`}),`
calls `,(0,d.jsx)(t.code,{children:`onColorSchemeChange`}),`; save the value and pass it back in.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`const [scheme, setScheme] = useState(() => loadPreference() ?? "light");

<ElementsProvider
  colorScheme={scheme}
  onColorSchemeChange={(next) => {
    setScheme(next);
    savePreference(next);
  }}
>
  <App />
</ElementsProvider>
`})}),`
`]}),`
`,(0,d.jsxs)(t.li,{children:[`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.strong,{children:`The provider owns the value:`}),` pass `,(0,d.jsx)(t.code,{children:`defaultColorScheme`}),` as the starting value. The
provider tracks changes itself and still calls `,(0,d.jsx)(t.code,{children:`onColorSchemeChange`}),` so you can save them.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-tsx`,children:`<ElementsProvider
  defaultColorScheme={localStorage.getItem("color-scheme") ?? "system"}
  onColorSchemeChange={(next) => localStorage.setItem("color-scheme", next)}
>
  <App />
</ElementsProvider>
`})}),`
`]}),`
`]}),`
`,(0,d.jsxs)(t.p,{children:[`An unknown scheme name logs a warning and falls back to `,(0,d.jsx)(t.code,{children:`light`}),`, so a stale saved value can't
break the page.`]}),`
`,(0,d.jsx)(t.h2,{id:`the-page-background`,children:`The page background`}),`
`,(0,d.jsx)(t.p,{children:`Components get their colors from the theme, but the page around them is styled by your app.`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`
`,(0,d.jsxs)(t.p,{children:[`With `,(0,d.jsx)(t.code,{children:`applyDefaultStyles`}),`, the provider sets the `,(0,d.jsx)(t.code,{children:`<body>`}),` background and text color for
every scheme except `,(0,d.jsx)(t.code,{children:`light`}),`, so dark pages get a dark background. Light pages look exactly
as they did before color schemes existed.`]}),`
`]}),`
`,(0,d.jsxs)(t.li,{children:[`
`,(0,d.jsxs)(t.p,{children:[`Without `,(0,d.jsx)(t.code,{children:`applyDefaultStyles`}),`, add this to your own styles:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-css`,children:`body {
  background-color: var(--background-clr);
  color: var(--text-clr);
}
`})}),`
`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`server-rendered-pages`,children:`Server-rendered pages`}),`
`,(0,d.jsx)(t.p,{children:`To avoid a flash of the light scheme before JavaScript runs, render the attribute into your
HTML when you already know the user's choice:`}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-html`,children:`<html data-color-scheme="dark">
`})}),`
`,(0,d.jsx)(t.h2,{id:`one-provider-per-page`,children:`One provider per page`}),`
`,(0,d.jsxs)(t.p,{children:[`The color scheme belongs to the whole page, so mount a single `,(0,d.jsx)(t.code,{children:`ElementsProvider`}),` at the root
of your app. Nested providers follow the outer one and ignore their own color scheme props.
If two providers are mounted side by side, a warning is logged and they share the page's
scheme.`]}),`
`,(0,d.jsx)(t.h2,{id:`custom-schemes`,children:`Custom schemes`}),`
`,(0,d.jsxs)(t.p,{children:[`Themes define schemes with `,(0,d.jsx)(t.code,{children:`colorSchemes`}),`. Each scheme lists only the tokens it overrides,
and needs a `,(0,d.jsx)(t.code,{children:`mode`}),` (`,(0,d.jsx)(t.code,{children:`"light"`}),` or `,(0,d.jsx)(t.code,{children:`"dark"`}),`) unless it's named `,(0,d.jsx)(t.code,{children:`light`}),` or `,(0,d.jsx)(t.code,{children:`dark`}),`. The mode sets
the CSS `,(0,d.jsx)(t.code,{children:`color-scheme`}),` property so native controls and scrollbars match, and tells
`,(0,d.jsx)(t.code,{children:`"system"`}),` which scheme to pick.`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-ts`,children:`import { createTheme, defaultTheme } from "@atomicjolt/atomic-elements";

const theme = createTheme({
  base: defaultTheme,
  colorSchemes: {
    dim: {
      mode: "dark",
      variables: {
        "background-clr": "hsl(220, 15%, 20%)",
        "text-clr": "hsl(220, 15%, 90%)",
      },
    },
  },
});
`})}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`light`}),` always exists and is the base: it applies when no scheme is selected, and every other
scheme layers its overrides on top of it.`]}),`
`,(0,d.jsx)(t.h3,{id:`overriding-colors`,children:`Overriding colors`}),`
`,(0,d.jsxs)(t.p,{children:[`Color tokens are defined per scheme, and scheme values win over a theme's shared `,(0,d.jsx)(t.code,{children:`variables`}),`.
So to change a color, set it under each scheme you want it in. Setting `,(0,d.jsx)(t.code,{children:`accent-clr`}),` in shared
`,(0,d.jsx)(t.code,{children:`variables`}),` has no effect, because the `,(0,d.jsx)(t.code,{children:`light`}),` and `,(0,d.jsx)(t.code,{children:`dark`}),` schemes both define it. Shared
`,(0,d.jsx)(t.code,{children:`variables`}),` are for tokens no scheme sets, such as spacing, fonts, sizes and component tokens.`]}),`
`,(0,d.jsxs)(t.p,{children:[`To change the brand color everywhere, don't override `,(0,d.jsx)(t.code,{children:`accent-clr`}),` per scheme: swap the primary
palette instead, and both schemes follow (see
`,(0,d.jsx)(t.a,{href:`?path=/docs/elements-theming-introduction--overview#which-layer-to-override`,children:`Which layer to override`}),`).
Override semantic colors per scheme for one-off changes, giving each scheme its own value: dark
mode needs lighter text colors, and the library's dark scheme sets its own fills:`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-ts`,children:`const theme = createTheme({
  base: defaultTheme,
  colorSchemes: {
    light: {
      variables: { "accent-clr": "hsl(262, 60%, 45%)", "accent-clr-fill": "hsl(262, 60%, 45%)" },
    },
    dark: {
      variables: { "accent-clr": "hsl(262, 80%, 75%)", "accent-clr-fill": "hsl(262, 60%, 45%)" },
    },
  },
});
`})}),`
`,(0,d.jsxs)(t.p,{children:[(0,d.jsx)(t.code,{children:`accent-clr`}),` is for accent text, links and icons; `,(0,d.jsx)(t.code,{children:`accent-clr-fill`}),` is for solid backgrounds
behind white text, such as primary buttons and selected items.`]})]})}function u(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;function f(){return(f=e((()=>{d=t(),a(),r(),c()})))()}f();export{u as default};