import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Ct as t,at as n,et as r,ot as i,st as a}from"./iframe-DFuxj9dz.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(r,{title:`Introduction`}),`
`,(0,c.jsx)(t.h1,{id:`json-forms`,children:`JSON Forms`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`@atomicjolt/jsonforms`}),` renders `,(0,c.jsx)(t.a,{href:`https://jsonforms.io`,rel:`nofollow`,children:`JSON Forms`}),` with atomic-elements. Describe a
form as data, with a JSON Schema for the values and a UI schema for the layout, and it renders
atomic-elements inputs, labels and errors.`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-sh`,children:`npm install @atomicjolt/jsonforms @jsonforms/core @jsonforms/react @atomicjolt/atomic-elements
`})}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`import { JsonForms } from "@jsonforms/react";
import { useAtomicForm } from "@atomicjolt/jsonforms";

const form = useAtomicForm({ schema, uischema, data, onSubmit: save });

<JsonForms {...form.props} />;
<Button onPress={form.submit}>Save</Button>;
`})}),`
`,(0,c.jsx)(t.h2,{id:`in-this-section`,children:`In this section`}),`
`,(0,c.jsxs)(t.p,{children:[`Every story renders a real form. Edit its `,(0,c.jsx)(t.code,{children:`schema`}),`, `,(0,c.jsx)(t.code,{children:`uischema`}),` and `,(0,c.jsx)(t.code,{children:`data`}),` in the Controls panel to
try your own.`]}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.a,{href:`?path=/docs/json-forms-useatomicform--overview`,children:`useAtomicForm`}),`:`]}),` the hook: submit, reset,
custom rules and server errors.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.a,{href:`?path=/docs/json-forms-controls--overview`,children:`Controls`}),`:`]}),` which input each schema type and
option renders.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.a,{href:`?path=/docs/json-forms-layouts--overview`,children:`Layouts`}),`:`]}),` vertical, horizontal, group, card and
label elements, and their options.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsxs)(t.strong,{children:[(0,c.jsx)(t.a,{href:`?path=/docs/json-forms-rules--overview`,children:`Rules`}),`:`]}),` showing, hiding and disabling elements
based on the data.`]}),`
`]}),`
`,(0,c.jsx)(t.h2,{id:`guides`,children:`Guides`}),`
`,(0,c.jsxs)(t.p,{children:[`Setup, `,(0,c.jsx)(t.code,{children:`useAtomicForm`}),`, validation, every UI schema option, and custom renderers are covered on the
`,(0,c.jsx)(t.a,{href:`https://atomicjolt.github.io/atomic-libs/jsonforms`,rel:`nofollow`,children:`JSON Forms docs`}),`.`]}),`
`,(0,c.jsx)(t.h2,{id:`links`,children:`Links`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsx)(t.li,{children:(0,c.jsx)(t.a,{href:`https://atomicjolt.github.io/atomic-libs/jsonforms`,rel:`nofollow`,children:`Docs`})}),`
`,(0,c.jsx)(t.li,{children:(0,c.jsx)(t.a,{href:`https://www.npmjs.com/package/@atomicjolt/jsonforms`,rel:`nofollow`,children:`npm`})}),`
`,(0,c.jsx)(t.li,{children:(0,c.jsx)(t.a,{href:`https://github.com/atomicjolt/atomic-libs/tree/main/packages/jsonforms`,rel:`nofollow`,children:`Source`})}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.a,{href:`https://jsonforms.io/docs`,rel:`nofollow`,children:`JSON Forms`}),`: schemas, UI schemas and rules in depth`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),i(),n()})))()}l();export{s as default};