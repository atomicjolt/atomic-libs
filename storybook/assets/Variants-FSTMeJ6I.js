import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Ct as t,at as n,et as r,ot as i,st as a}from"./iframe-FIEQ12dw.js";import{n as o,t as s}from"./Button.component-y9hDaYas.js";import{n as c,t as l}from"./TextInput.component--VZw8rAK.js";import{n as u,t as d}from"./Example-KKMR6tQo.js";function f(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...e.components};return d||m(`Example`,!1),d.Code||m(`Example.Code`,!0),d.Rendered||m(`Example.Rendered`,!0),(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(r,{title:`Theming/Variants`}),`
`,(0,h.jsx)(t.h1,{id:`variants`,children:`Variants`}),`
`,(0,h.jsxs)(t.p,{children:[`Many components take a `,(0,h.jsx)(t.code,{children:`variant`}),` prop that picks a preset style or layout. There are two kinds:`]}),`
`,(0,h.jsxs)(t.ul,{children:[`
`,(0,h.jsxs)(t.li,{children:[(0,h.jsx)(t.strong,{children:`Visual variants`}),` change only the CSS. They're implemented with CSS custom properties, so you
can restyle them or add your own without touching the library.`]}),`
`,(0,h.jsxs)(t.li,{children:[(0,h.jsx)(t.strong,{children:`Structural variants`}),` change the component's markup, such as a floating label. They're built
into the component and can't be added from outside.`]}),`
`]}),`
`,(0,h.jsx)(t.h2,{id:`visual-variants`,children:`Visual variants`}),`
`,(0,h.jsxs)(t.p,{children:[(0,h.jsx)(t.code,{children:`Button`}),` (and `,(0,h.jsx)(t.code,{children:`IconButton`}),`) has these built-in visual variants:`]}),`
`,(0,h.jsxs)(d,{children:[(0,h.jsxs)(d.Rendered,{style:{display:`flex`,gap:`10px`,flexWrap:`wrap`},children:[(0,h.jsx)(s,{variant:`primary`,children:`primary`}),(0,h.jsx)(s,{variant:`secondary`,children:`secondary`}),(0,h.jsx)(s,{variant:`success`,children:`success`}),(0,h.jsx)(s,{variant:`error`,children:`error`}),(0,h.jsx)(s,{variant:`border`,children:`border`}),(0,h.jsx)(s,{variant:`link`,children:`link`}),(0,h.jsx)(s,{variant:`ghost`,children:`ghost`}),(0,h.jsx)(s,{variant:`content`,children:`content`}),(0,h.jsx)(s,{variant:`inverted`,children:`inverted`})]}),(0,h.jsx)(d.Code,{children:(0,h.jsx)(t.pre,{children:(0,h.jsx)(t.code,{className:`language-tsx`,children:`<Button variant="primary">primary</Button>
<Button variant="secondary">secondary</Button>
<Button variant="success">success</Button>
<Button variant="error">error</Button>
<Button variant="border">border</Button>
<Button variant="link">link</Button>
<Button variant="ghost">ghost</Button>
<Button variant="content">content</Button>
<Button variant="inverted">inverted</Button>
`})})})]}),`
`,(0,h.jsxs)(t.p,{children:[(0,h.jsx)(t.code,{children:`primary`}),` is the default. A variant adds a class to the component's root element,
`,(0,h.jsx)(t.code,{children:`aje-<component>--<variant>`}),` (for buttons, `,(0,h.jsx)(t.code,{children:`aje-btn--primary`}),`), and that class sets the
component's tokens:`]}),`
`,(0,h.jsx)(t.pre,{children:(0,h.jsx)(t.code,{className:`language-css`,children:`/* The library's primary variant, simplified */
.aje-btn--primary {
  --btn-text-clr: var(--text-clr-on-accent);
  --btn-bg-clr: var(--accent-clr-fill);
  --btn-hover-text-clr: var(--btn-text-clr);
  --btn-hover-bg-clr: var(--accent-clr-fill-hover);
}
`})}),`
`,(0,h.jsxs)(t.p,{children:[`Each component's tokens are listed under `,(0,h.jsx)(t.strong,{children:`CSS variables`}),` on its
page (for example `,(0,h.jsx)(t.a,{href:`?path=/docs/elements-actions-button--overview`,children:`Button`}),`).`]}),`
`,(0,h.jsx)(t.h3,{id:`adding-a-visual-variant`,children:`Adding a visual variant`}),`
`,(0,h.jsxs)(t.p,{children:[(0,h.jsx)(t.code,{children:`variant`}),` accepts any string, so a new variant is just CSS for a new class:`]}),`
`,(0,h.jsx)(t.pre,{children:(0,h.jsx)(t.code,{className:`language-css`,children:`.aje-btn--purple {
  --btn-bg-clr: purple;
  --btn-text-clr: white;
  --btn-hover-bg-clr: rgb(179, 13, 179);
  --btn-hover-text-clr: white;
}
`})}),`
`,(0,h.jsxs)(d,{children:[(0,h.jsx)(d.Rendered,{style:{"--btn-bg-clr":`purple`,"--btn-text-clr":`white`,"--btn-hover-bg-clr":`rgb(179, 13, 179)`,"--btn-hover-text-clr":`white`},children:(0,h.jsx)(s,{variant:`purple`,children:`purple!`})}),(0,h.jsx)(d.Code,{children:(0,h.jsx)(t.pre,{children:(0,h.jsx)(t.code,{className:`language-tsx`,children:`<Button variant="purple">purple!</Button>
`})})})]}),`
`,(0,h.jsxs)(t.p,{children:[`Use tokens rather than fixed colors where you can (`,(0,h.jsx)(t.code,{children:`var(--success-clr-fill)`}),` rather than `,(0,h.jsx)(t.code,{children:`green`}),`),
so the variant follows the theme and works in the dark `,(0,h.jsx)(t.a,{href:`?path=/docs/elements-theming-color-schemes--overview`,children:`color scheme`}),`.`]}),`
`,(0,h.jsx)(t.h3,{id:`changing-a-built-in-variant`,children:`Changing a built-in variant`}),`
`,(0,h.jsxs)(t.p,{children:[`Override the same class. Component styles live in a `,(0,h.jsx)(t.a,{href:`?path=/docs/elements-theming-css-layers--overview`,children:`CSS layer`}),`, so a plain rule
in your own stylesheet wins without any extra specificity:`]}),`
`,(0,h.jsx)(t.pre,{children:(0,h.jsx)(t.code,{className:`language-css`,children:`.aje-btn--primary {
  --btn-bg-clr: hsl(220, 70%, 40%);
  --btn-hover-bg-clr: hsl(220, 70%, 32%);
}
`})}),`
`,(0,h.jsxs)(t.p,{children:[`To change it everywhere, prefer changing the tokens the variant reads instead (here
`,(0,h.jsx)(t.code,{children:`accent-clr-fill`}),` and `,(0,h.jsx)(t.code,{children:`accent-clr-fill-hover`}),`) in your `,(0,h.jsx)(t.a,{href:`?path=/docs/elements-theming-introduction--overview`,children:`theme`}),`; that also
updates every other component that uses them.`]}),`
`,(0,h.jsxs)(t.blockquote,{children:[`
`,(0,h.jsx)(t.p,{children:(0,h.jsx)(t.strong,{children:`Note`})}),`
`,(0,h.jsxs)(t.p,{children:[`If you turned layering off with `,(0,h.jsx)(t.code,{children:`layerName={null}`}),`, the library's selectors are more specific than
a single class, and you'll need a more specific selector (for example `,(0,h.jsx)(t.code,{children:`.my-app .aje-btn--primary`}),`)
to override them.`]}),`
`]}),`
`,(0,h.jsx)(t.h2,{id:`structural-variants`,children:`Structural variants`}),`
`,(0,h.jsxs)(t.p,{children:[`Structural variants change the markup. For example, the input components have a `,(0,h.jsx)(t.code,{children:`floating`}),`
variant, where the label sits inside the input and moves up when it has a value:`]}),`
`,(0,h.jsxs)(d,{children:[(0,h.jsxs)(d.Rendered,{children:[(0,h.jsx)(l,{variant:`default`,label:`Default variant`,size:`full`}),(0,h.jsx)(`br`,{}),(0,h.jsx)(l,{variant:`floating`,label:`Floating variant`,size:`full`})]}),(0,h.jsx)(d.Code,{children:(0,h.jsx)(t.pre,{children:(0,h.jsx)(t.code,{className:`language-tsx`,children:`<TextInput variant="default" label="Default variant" />
<TextInput variant="floating" label="Floating variant" />
`})})})]}),`
`,(0,h.jsxs)(t.p,{children:[`These components support `,(0,h.jsx)(t.code,{children:`variant="floating"`}),`:`]}),`
`,(0,h.jsxs)(t.ul,{children:[`
`,(0,h.jsx)(t.li,{children:(0,h.jsx)(t.code,{children:`TextInput`})}),`
`,(0,h.jsx)(t.li,{children:(0,h.jsx)(t.code,{children:`NumberInput`})}),`
`,(0,h.jsx)(t.li,{children:(0,h.jsx)(t.code,{children:`CustomSelect`})}),`
`,(0,h.jsx)(t.li,{children:(0,h.jsx)(t.code,{children:`ComboBox`})}),`
`,(0,h.jsx)(t.li,{children:(0,h.jsx)(t.code,{children:`MultiSelect`})}),`
`]}),`
`,(0,h.jsxs)(t.p,{children:[`For a layout that no variant provides, build the field yourself with the
`,(0,h.jsx)(t.a,{href:`?path=/docs/elements-guides-fields--overview#props-or-composition`,children:`composition API`}),`.`]})]})}function p(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,h.jsx)(t,{...e,children:(0,h.jsx)(f,{...e})}):f(e)}function m(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var h;function g(){return(g=e((()=>{h=t(),i(),n(),o(),c(),u()})))()}g();export{p as default};