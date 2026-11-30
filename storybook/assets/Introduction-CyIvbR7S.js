import{u as r,j as s,M as t}from"./iframe-BmxXzLjA.js";import"./preload-helper-Dp1pzeXC.js";function e(o){const n={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...r(),...o.components};return s.jsxs(s.Fragment,{children:[s.jsx(t,{title:"Introduction"}),`
`,s.jsx(n.h1,{id:"json-forms",children:"JSON Forms"}),`
`,s.jsxs(n.p,{children:[s.jsx(n.code,{children:"@atomicjolt/jsonforms"})," renders ",s.jsx(n.a,{href:"https://jsonforms.io",rel:"nofollow",children:"JSON Forms"}),` with atomic-elements. Describe a
form as data, with a JSON Schema for the values and a UI schema for the layout, and it renders
atomic-elements inputs, labels and errors.`]}),`
`,s.jsx(n.pre,{children:s.jsx(n.code,{className:"language-sh",children:`npm install @atomicjolt/jsonforms @jsonforms/core @jsonforms/react @atomicjolt/atomic-elements
`})}),`
`,s.jsx(n.pre,{children:s.jsx(n.code,{className:"language-tsx",children:`import { JsonForms } from "@jsonforms/react";
import { useJsonForm } from "@atomicjolt/jsonforms";

const form = useJsonForm({ schema, uischema, data, onSubmit: save });

<JsonForms {...form.props} />;
<Button onPress={form.submit}>Save</Button>;
`})}),`
`,s.jsx(n.h2,{id:"in-this-section",children:"In this section"}),`
`,s.jsxs(n.p,{children:["Every story renders a real form. Edit its ",s.jsx(n.code,{children:"schema"}),", ",s.jsx(n.code,{children:"uischema"})," and ",s.jsx(n.code,{children:"data"}),` in the Controls panel to
try your own.`]}),`
`,s.jsxs(n.ul,{children:[`
`,s.jsxs(n.li,{children:[s.jsxs(n.strong,{children:[s.jsx(n.a,{href:"?path=/docs/json-forms-usejsonform--overview",children:"useJsonForm"}),":"]}),` the hook: submit, reset,
custom rules and server errors.`]}),`
`,s.jsxs(n.li,{children:[s.jsxs(n.strong,{children:[s.jsx(n.a,{href:"?path=/docs/json-forms-controls--overview",children:"Controls"}),":"]}),` which input each schema type and
option renders.`]}),`
`,s.jsxs(n.li,{children:[s.jsxs(n.strong,{children:[s.jsx(n.a,{href:"?path=/docs/json-forms-layouts--overview",children:"Layouts"}),":"]}),` vertical, horizontal, group, card and
label elements, and their options.`]}),`
`,s.jsxs(n.li,{children:[s.jsxs(n.strong,{children:[s.jsx(n.a,{href:"?path=/docs/json-forms-rules--overview",children:"Rules"}),":"]}),` showing, hiding and disabling elements
based on the data.`]}),`
`]}),`
`,s.jsx(n.h2,{id:"guides",children:"Guides"}),`
`,s.jsxs(n.p,{children:["Setup, ",s.jsx(n.code,{children:"useJsonForm"}),`, validation, every UI schema option, and custom renderers are covered on the
`,s.jsx(n.a,{href:"https://atomicjolt.github.io/atomic-libs/jsonforms",rel:"nofollow",children:"JSON Forms docs"}),"."]}),`
`,s.jsx(n.h2,{id:"links",children:"Links"}),`
`,s.jsxs(n.ul,{children:[`
`,s.jsx(n.li,{children:s.jsx(n.a,{href:"https://atomicjolt.github.io/atomic-libs/jsonforms",rel:"nofollow",children:"Docs"})}),`
`,s.jsx(n.li,{children:s.jsx(n.a,{href:"https://www.npmjs.com/package/@atomicjolt/jsonforms",rel:"nofollow",children:"npm"})}),`
`,s.jsx(n.li,{children:s.jsx(n.a,{href:"https://github.com/atomicjolt/atomic-libs/tree/main/packages/jsonforms",rel:"nofollow",children:"Source"})}),`
`,s.jsxs(n.li,{children:[s.jsx(n.a,{href:"https://jsonforms.io/docs",rel:"nofollow",children:"JSON Forms"}),": schemas, UI schemas and rules in depth"]}),`
`]})]})}function c(o={}){const{wrapper:n}={...r(),...o.components};return n?s.jsx(n,{...o,children:s.jsx(e,{...o})}):e(o)}export{c as default};
