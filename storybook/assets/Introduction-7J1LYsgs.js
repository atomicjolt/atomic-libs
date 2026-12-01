import{u as o,j as e,M as i}from"./iframe-ec9B4GQv.js";import"./preload-helper-Dp1pzeXC.js";function t(s){const n={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...o(),...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(i,{title:"Introduction"}),`
`,e.jsx(n.h1,{id:"atomic-elements",children:"Atomic Elements"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"@atomicjolt/atomic-elements"}),` is Atomic Jolt's React component library, built on
`,e.jsx(n.a,{href:"https://react-spectrum.adobe.com/react-aria/",rel:"nofollow",children:"React Aria"}),` for accessibility. This section has a
page for every component.`]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-sh",children:`npm install @atomicjolt/atomic-elements
`})}),`
`,e.jsxs(n.p,{children:["Wrap your app once in ",e.jsx(n.code,{children:"ElementsProvider"}),"; it supplies the theme and base styles:"]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`import { ElementsProvider, Button } from "@atomicjolt/atomic-elements";

<ElementsProvider applyDefaultStyles>
  <Button onPress={() => alert("Hi")}>Say hi</Button>
</ElementsProvider>;
`})}),`
`,e.jsx(n.h2,{id:"reading-a-component-page",children:"Reading a component page"}),`
`,e.jsxs(n.p,{children:["Each component's ",e.jsx(n.strong,{children:"Overview"})," page has:"]}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"A live example"})," with every prop editable in the controls table."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Style props"})," (",e.jsx(n.code,{children:"$p"}),", ",e.jsx(n.code,{children:"$mt"}),", ",e.jsx(n.code,{children:"$gap"}),", ",e.jsx(n.code,{children:"$width"}),", …) the component accepts, in their own table."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"CSS variables"})," you can set to restyle it."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Stories"})," for its variants and states, each with ",e.jsx(n.strong,{children:"Show code"}),"."]}),`
`]}),`
`,e.jsxs(n.p,{children:["The ",e.jsx(n.strong,{children:"Color scheme"})," button in the toolbar switches every story between light and dark."]}),`
`,e.jsx(n.h2,{id:"sections",children:"Sections"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Layouts, Typography, Content:"})," page structure, text, cards, tabs, tables."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Inputs, Dropdowns, Fields, Chips:"}),` form controls. Inputs are all-in-one (label, message and
error props); Fields let you compose those parts yourself.`]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Buttons, Overlays:"})," actions, menus, popovers, tooltips and modals."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Feedback, Banners, Animations:"})," loading states, messages and progress."]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.strong,{children:"Format, Icons, Pagination, Drag & Drop:"}),` locale-aware formatting, Material icons, paging and
drop zones.`]}),`
`]}),`
`,e.jsx(n.h2,{id:"guides",children:"Guides"}),`
`,e.jsxs(n.p,{children:[`Installation, theming and color schemes, layout and style props, collections, localization,
accessibility and migrating between versions are covered on the
`,e.jsx(n.a,{href:"https://atomicjolt.github.io/atomic-libs/elements",rel:"nofollow",children:"Atomic Elements docs"}),"."]}),`
`,e.jsx(n.h2,{id:"links",children:"Links"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"https://atomicjolt.github.io/atomic-libs/elements",rel:"nofollow",children:"Docs"})}),`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"https://www.npmjs.com/package/@atomicjolt/atomic-elements",rel:"nofollow",children:"npm"})}),`
`,e.jsx(n.li,{children:e.jsx(n.a,{href:"https://github.com/atomicjolt/atomic-libs/tree/main/packages/atomic-elements",rel:"nofollow",children:"Source"})}),`
`]})]})}function c(s={}){const{wrapper:n}={...o(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(t,{...s})}):t(s)}export{c as default};
