import{u as o,j as e,M as i}from"./iframe-ec9B4GQv.js";import"./preload-helper-Dp1pzeXC.js";function r(n){const s={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...o(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(i,{title:"Introduction"}),`
`,e.jsx(s.h1,{id:"forms",children:"Forms"}),`
`,e.jsxs(s.p,{children:[e.jsx(s.code,{children:"@atomicjolt/forms"}),` connects atomic-elements inputs to
`,e.jsx(s.a,{href:"https://react-hook-form.com",rel:"nofollow",children:"react-hook-form"}),". Write the form in JSX: ",e.jsx(s.code,{children:"Form"}),` manages values and
validation, and each `,e.jsx(s.code,{children:"Form.*"})," input registers itself and shows its own errors."]}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-sh",children:`npm install @atomicjolt/forms react-hook-form @atomicjolt/atomic-elements
`})}),`
`,e.jsx(s.pre,{children:e.jsx(s.code,{className:"language-tsx",children:`import { Form } from "@atomicjolt/forms";

<Form onSubmit={save}>
  <Form.TextInput name="name" label="Name" isRequired="Name is required" />
  <Form.SubmitButton>Save</Form.SubmitButton>
</Form>;
`})}),`
`,e.jsx(s.h2,{id:"in-this-section",children:"In this section"}),`
`,e.jsx(s.p,{children:"Each story shows the values the form submits next to it."}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsxs(s.strong,{children:[e.jsx(s.a,{href:"?path=/docs/forms-validation--overview",children:"Validation"}),":"]}),` required fields, rules, cross-field
checks, and when errors appear (`,e.jsx(s.code,{children:"mode"}),")."]}),`
`,e.jsxs(s.li,{children:[e.jsxs(s.strong,{children:[e.jsx(s.a,{href:"?path=/docs/forms-composed-fields--overview",children:"Composed Fields"}),":"]}),` all-in-one inputs vs
fields you arrange yourself.`]}),`
`,e.jsxs(s.li,{children:[e.jsxs(s.strong,{children:[e.jsx(s.a,{href:"?path=/docs/forms-all-inputs--overview",children:"All Inputs"}),":"]})," every ",e.jsx(s.code,{children:"Form.*"}),` input and what it
stores.`]}),`
`,e.jsxs(s.li,{children:[e.jsxs(s.strong,{children:[e.jsx(s.a,{href:"?path=/docs/forms-defaults-and-reset--overview",children:"Defaults And Reset"}),":"]}),` default values,
`,e.jsx(s.code,{children:"useForm"})," and ",e.jsx(s.code,{children:"FormProvider"}),"."]}),`
`,e.jsxs(s.li,{children:[e.jsxs(s.strong,{children:[e.jsx(s.a,{href:"?path=/docs/forms-server-errors--overview",children:"Server Errors"}),":"]})," putting API errors on fields."]}),`
`]}),`
`,e.jsxs(s.p,{children:["For each input's own props, see its page under ",e.jsx(s.strong,{children:"Elements"}),": ",e.jsx(s.code,{children:"Form.TextInput"})," wraps ",e.jsx(s.code,{children:"TextInput"}),`,
and so on.`]}),`
`,e.jsx(s.h2,{id:"guides",children:"Guides"}),`
`,e.jsxs(s.p,{children:[`Usage, every component, and validation are covered on the
`,e.jsx(s.a,{href:"https://atomicjolt.github.io/atomic-libs/forms",rel:"nofollow",children:"Forms docs"}),"."]}),`
`,e.jsx(s.h2,{id:"links",children:"Links"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsx(s.li,{children:e.jsx(s.a,{href:"https://atomicjolt.github.io/atomic-libs/forms",rel:"nofollow",children:"Docs"})}),`
`,e.jsx(s.li,{children:e.jsx(s.a,{href:"https://www.npmjs.com/package/@atomicjolt/forms",rel:"nofollow",children:"npm"})}),`
`,e.jsx(s.li,{children:e.jsx(s.a,{href:"https://github.com/atomicjolt/atomic-libs/tree/main/packages/forms",rel:"nofollow",children:"Source"})}),`
`]})]})}function c(n={}){const{wrapper:s}={...o(),...n.components};return s?e.jsx(s,{...n,children:e.jsx(r,{...n})}):r(n)}export{c as default};
