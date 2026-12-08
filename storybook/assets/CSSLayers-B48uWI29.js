import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Ct as t,at as n,et as r,ot as i,st as a}from"./iframe-ByPTNf3W.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...a(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(r,{title:`Theming/CSS Layers`}),`
`,(0,c.jsx)(t.h1,{id:`css-layers`,children:`CSS Layers`}),`
`,(0,c.jsxs)(t.p,{children:[`Atomic Elements puts all of its styles, including the theme's CSS variables, in a
`,(0,c.jsxs)(t.a,{href:`https://developer.mozilla.org/en-US/docs/Web/CSS/@layer`,rel:`nofollow`,children:[`CSS `,(0,c.jsx)(t.code,{children:`@layer`})]}),` named `,(0,c.jsx)(t.code,{children:`elements`}),`. This
gives you explicit control over how library styles interact with your own CSS, and means your own
unlayered CSS always wins.`]}),`
`,(0,c.jsx)(t.h2,{id:`why-use-css-layers`,children:`Why use CSS layers?`}),`
`,(0,c.jsxs)(t.p,{children:[`Without layers, overriding library styles requires matching or beating their specificity — which often means
adding extra selectors, using `,(0,c.jsx)(t.code,{children:`!important`}),`, or relying on source order. CSS layers solve this cleanly:
styles in a lower-priority layer are always overridden by styles outside any layer, regardless of specificity.`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-css`,children:`/* What the library ships (simplified): a fairly specific selector, inside the layer */
@layer elements {
  .sc-a1b2c3.aje-btn--primary {
    --btn-bg-clr: var(--accent-clr-fill);
  }
}

/* Your CSS, for <Button className="my-button">: a single class, outside any layer.
   It wins, despite lower specificity. */
.my-button {
  --btn-bg-clr: darkslateblue;
}
`})}),`
`,(0,c.jsx)(t.h2,{id:`default-behavior`,children:`Default behavior`}),`
`,(0,c.jsxs)(t.p,{children:[`Layering is on by default. `,(0,c.jsx)(t.code,{children:`ElementsProvider`}),` wraps every style rule it injects in
`,(0,c.jsx)(t.code,{children:`@layer elements`}),`, with no configuration needed:`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`import { ElementsProvider } from "@atomicjolt/atomic-elements";

const App = () => (
  <ElementsProvider>
    <YourApp />
  </ElementsProvider>
);
`})}),`
`,(0,c.jsx)(t.h2,{id:`customizing-the-layer-name`,children:`Customizing the layer name`}),`
`,(0,c.jsxs)(t.p,{children:[`Use the `,(0,c.jsx)(t.code,{children:`layerName`}),` prop to change the layer name. This is useful when you need to coordinate
layer ordering with other style sources:`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`<ElementsProvider layerName="ui">
  <YourApp />
</ElementsProvider>
`})}),`
`,(0,c.jsx)(t.h2,{id:`controlling-layer-order`,children:`Controlling layer order`}),`
`,(0,c.jsx)(t.p,{children:`Declare your layer stack at the top of your global CSS to lock in the cascade order:`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-css`,children:`/* Establish layer order — last layer wins */
@layer reset, elements, overrides;
`})}),`
`,(0,c.jsxs)(t.p,{children:[`With this in place, any styles you write outside a layer (or inside `,(0,c.jsx)(t.code,{children:`@layer overrides`}),`) will
always take precedence over `,(0,c.jsx)(t.code,{children:`@layer elements`}),`, making it straightforward to customize
component styles without fighting specificity.`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-css`,children:`@layer reset, elements, overrides;

@layer overrides {
  /* These always win over @layer elements, no !important needed */
  .aje-btn--primary {
    --btn-bg-clr: indigo;
    --btn-hover-bg-clr: darkslateblue;
  }
}
`})}),`
`,(0,c.jsx)(t.h2,{id:`overriding-with-plain-css`,children:`Overriding with plain CSS`}),`
`,(0,c.jsxs)(t.p,{children:[`Styles written outside any `,(0,c.jsx)(t.code,{children:`@layer`}),` have higher priority than any layered style by default.
This means you can override component styles with ordinary CSS rules, even ones with lower specificity:`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-css`,children:`/* No @layer declaration needed — unlayered styles always win */
.my-button {
  --btn-bg-clr: green;
}
`})}),`
`,(0,c.jsx)(t.h2,{id:`browser-support`,children:`Browser support`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`@layer`}),` is supported in all modern browsers (Chrome 99+, Firefox 97+, Safari 15.4+).
In older browsers the whole `,(0,c.jsx)(t.code,{children:`@layer`}),` block is skipped as an unknown at-rule, so components would
render unstyled.
If you need to support older browsers, turn layering off by passing `,(0,c.jsx)(t.code,{children:`null`}),` or an empty string as
`,(0,c.jsx)(t.code,{children:`layerName`}),`:`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`<ElementsProvider layerName={null}>
  <YourApp />
</ElementsProvider>
`})}),`
`,(0,c.jsxs)(t.p,{children:[`With layering off, component styles compete on specificity again, so overrides need selectors
more specific than the library's (see `,(0,c.jsx)(t.a,{href:`?path=/docs/elements-theming-variants--overview#changing-a-built-in-variant`,children:`Variants`}),`).`]}),`
`,(0,c.jsx)(t.h2,{id:`upgrading-from-before-370`,children:`Upgrading from before 3.7.0`}),`
`,(0,c.jsxs)(t.p,{children:[`Before `,(0,c.jsx)(t.code,{children:`3.7.0`}),`, component styles were unlayered. Turning layers on can change the outcome of app
CSS that used to lose to component styles, such as a broad `,(0,c.jsx)(t.code,{children:`a { color: inherit; }`}),` reset now
overriding a link-styled `,(0,c.jsx)(t.code,{children:`Button`}),`. See `,(0,c.jsx)(t.a,{href:`https://atomicjolt.github.io/atomic-libs/elements/Migrating#styling-with-css-layers`,rel:`nofollow`,children:`Migrating`}),`.`]})]})}function s(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),i(),n()})))()}l();export{s as default};