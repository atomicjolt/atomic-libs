import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,r as n}from"./iframe-ByPTNf3W.js";import{a as r,i,n as a,r as o,t as s}from"./JsonFormsStory-Cmi-bh46.js";var c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{t(),i(),c=n.meta({title:`Controls`,component:a,argTypes:r,parameters:{docs:{page:s,description:{component:"Each control is picked from the field's JSON Schema type and format, and its `uischema.options`. Edit `schema`, `uischema` and `data` in the Controls panel to try other setups. Every option is in the [Options reference](https://atomicjolt.github.io/atomic-libs/jsonforms/OptionsReference); guides are in the [jsonforms docs](https://atomicjolt.github.io/atomic-libs/jsonforms/)."}}}}),l=(e,t,n)=>({schema:{type:`object`,properties:{field:e}},uischema:o(`field`,t?{options:t}:{}),...n!==void 0&&{data:{field:n}}}),u=e=>({docs:{description:{story:e}}}),d=c.story({args:l({type:`string`,title:`Name`,description:`As it appears on your ID`}),parameters:u('`type: "string"` renders a TextInput. The schema `description` shows under the input.')}),f=c.story({args:l({type:`string`,title:`Bio`},{multi:!0}),parameters:u("`options.multi: true` renders a TextAreaInput.")}),p=c.story({args:l({type:`number`,title:`Price`,minimum:0}),parameters:u('`type: "number"` renders a NumberInput. `minimum` / `maximum` / `multipleOf` set its limits and step.')}),m=c.story({args:l({type:`integer`,title:`Quantity`,minimum:1}),parameters:u('`type: "integer"` renders a NumberInput with no decimals.')}),h=c.story({args:l({type:`boolean`,title:`I agree to the terms`}),parameters:u('`type: "boolean"` renders a CheckBox.')}),g=c.story({args:l({type:`boolean`,title:`Email notifications`},{toggle:!0}),parameters:u("`options.toggle: true` renders a ToggleSwitch.")}),_=c.story({args:l({type:`string`,title:`Color`,enum:[`Red`,`Green`,`Blue`]}),parameters:u("An `enum` renders a CustomSelect.")}),v=c.story({args:l({title:`Plan`,oneOf:[{const:null,title:`None`},{const:`basic`,title:`Basic`},{const:`pro`,title:`Professional`}]},void 0,`pro`),parameters:u("A `oneOf` of `const`s shows each option's `title` and stores its `const`. Any value works, including `null`.")}),y=c.story({args:l({type:`string`,title:`Size`,enum:[`Small`,`Medium`,`Large`]},{format:`radio`}),parameters:u('`options.format: "radio"` renders an `enum` or `oneOf` as a RadioGroup.')}),b=c.story({args:l({type:`string`,title:`Country`,enum:[`Canada`,`Mexico`,`United Kingdom`,`United States`]},{autocomplete:!0}),parameters:u("`options.autocomplete: true` renders an `enum` or `oneOf` as a filterable ComboBox.")}),x=c.story({args:l({type:`string`,title:`Issuer`},{suggest:[`https://canvas.instructure.com`,`https://schoology.schoology.com`]}),parameters:u("`options.suggest` on a plain `string` renders a ComboBox that offers the listed values but stores whatever is typed. Unlike `autocomplete`, the value doesn't have to be in the list.")}),S=c.story({args:l({type:`array`,title:`Topics`,uniqueItems:!0,items:{type:`string`,enum:[`News`,`Sports`,`Travel`]}}),parameters:u("An array with `uniqueItems: true` whose items are an `enum` (or `oneOf` of `const`s) renders a MultiSelect.")}),C=c.story({args:l({type:`string`,format:`date`,title:`Due date`},void 0,`2026-11-25`),parameters:u('`format: "date"` renders a DatePicker and stores `YYYY-MM-DD`.')}),w=c.story({args:l({type:`string`,format:`time`,title:`Start time`},void 0,`09:30:00`),parameters:u('`format: "time"` renders a TimeInput and stores `HH:mm:ss`.')}),T=c.story({args:l({type:`string`,format:`date-time`,title:`Meeting`},void 0,`2026-11-25T16:30:00.000Z`),parameters:u('`format: "date-time"` renders a DatePicker to the minute, in local time, and stores an ISO instant (UTC).')}),E=c.story({args:{schema:{type:`object`,properties:{name:{type:`string`,title:`Name`},role:{type:`string`,title:`Role`,enum:[`Teacher`,`Student`]},zip:{type:`string`,title:`Zip code`},due:{type:`string`,format:`date`,title:`Due`}}},uischema:{type:`VerticalLayout`,elements:[o(`name`),o(`role`),o(`zip`,{options:{trim:!0}}),o(`due`,{options:{props:{size:`large`}}})]}},parameters:u('Every control fills its layout by default (`size: "full"`). `options.trim: true` gives a compact `"medium"` width (Zip code), and `options.props.size` sets any size for one field (Due is `"large"`).')}),D=c.story({args:{schema:{type:`object`,properties:{name:{type:`string`,title:`Name`},role:{type:`string`,title:`Role`,enum:[`Teacher`,`Student`]},active:{type:`boolean`,title:`Active`}}},uischema:{type:`VerticalLayout`,elements:[o(`name`),o(`role`),o(`active`)]},data:{name:`Ada Lovelace`,role:`Teacher`,active:!0},readonly:!0},parameters:u("A read-only form (or a `DISABLE` rule) renders inputs read-only, so values stay readable and selectable.")}),O=c.story({args:{schema:{type:`object`,required:[`email`],properties:{email:{type:`string`,title:`Email`,format:`email`},age:{type:`integer`,title:`Age`,minimum:18}}},uischema:{type:`VerticalLayout`,elements:[o(`email`),o(`age`)]},data:{age:12}},parameters:u(`Validation errors show under each field, using the default error translator.`)}),k=[`Text`,`TextArea`,`Number`,`Integer`,`CheckBox`,`Toggle`,`Select`,`SelectWithTitles`,`Radio`,`ComboBox`,`Suggest`,`MultiSelect`,`Date`,`Time`,`DateTime`,`Width`,`ReadOnly`,`Invalid`],d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  args: field({
    type: "string",
    title: "Name",
    description: "As it appears on your ID",
  }),
  parameters: describe(
    '\`type: "string"\` renders a TextInput. The schema \`description\` shows under the input.'
  ),
})`,...d.input.parameters?.docs?.source}}},f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  args: field({ type: "string", title: "Bio" }, { multi: true }),
  parameters: describe("\`options.multi: true\` renders a TextAreaInput."),
})`,...f.input.parameters?.docs?.source}}},p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:'meta.story({\n  args: field({ type: "number", title: "Price", minimum: 0 }),\n  parameters: describe(\n    \'`type: "number"` renders a NumberInput. `minimum` / `maximum` / `multipleOf` set its limits and step.\'\n  ),\n})',...p.input.parameters?.docs?.source}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  args: field({ type: "integer", title: "Quantity", minimum: 1 }),
  parameters: describe(
    '\`type: "integer"\` renders a NumberInput with no decimals.'
  ),
})`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  args: field({ type: "boolean", title: "I agree to the terms" }),
  parameters: describe('\`type: "boolean"\` renders a CheckBox.'),
})`,...h.input.parameters?.docs?.source}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  args: field(
    { type: "boolean", title: "Email notifications" },
    { toggle: true }
  ),
  parameters: describe("\`options.toggle: true\` renders a ToggleSwitch."),
})`,...g.input.parameters?.docs?.source}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  args: field({
    type: "string",
    title: "Color",
    enum: ["Red", "Green", "Blue"],
  }),
  parameters: describe("An \`enum\` renders a CustomSelect."),
})`,..._.input.parameters?.docs?.source}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  args: field(
    {
      title: "Plan",
      oneOf: [
        { const: null, title: "None" },
        { const: "basic", title: "Basic" },
        { const: "pro", title: "Professional" },
      ],
    },
    undefined,
    "pro"
  ),
  parameters: describe(
    "A \`oneOf\` of \`const\`s shows each option's \`title\` and stores its \`const\`. Any value works, including \`null\`."
  ),
})`,...v.input.parameters?.docs?.source}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  args: field(
    { type: "string", title: "Size", enum: ["Small", "Medium", "Large"] },
    { format: "radio" }
  ),
  parameters: describe(
    '\`options.format: "radio"\` renders an \`enum\` or \`oneOf\` as a RadioGroup.'
  ),
})`,...y.input.parameters?.docs?.source}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  args: field(
    {
      type: "string",
      title: "Country",
      enum: ["Canada", "Mexico", "United Kingdom", "United States"],
    },
    { autocomplete: true }
  ),
  parameters: describe(
    "\`options.autocomplete: true\` renders an \`enum\` or \`oneOf\` as a filterable ComboBox."
  ),
})`,...b.input.parameters?.docs?.source}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  args: field(
    { type: "string", title: "Issuer" },
    {
      suggest: [
        "https://canvas.instructure.com",
        "https://schoology.schoology.com",
      ],
    }
  ),
  parameters: describe(
    "\`options.suggest\` on a plain \`string\` renders a ComboBox that offers the listed values but " +
      "stores whatever is typed. Unlike \`autocomplete\`, the value doesn't have to be in the list."
  ),
})`,...x.input.parameters?.docs?.source}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  args: field({
    type: "array",
    title: "Topics",
    uniqueItems: true,
    items: { type: "string", enum: ["News", "Sports", "Travel"] },
  }),
  parameters: describe(
    "An array with \`uniqueItems: true\` whose items are an \`enum\` (or \`oneOf\` of \`const\`s) renders a MultiSelect."
  ),
})`,...S.input.parameters?.docs?.source}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  args: field(
    { type: "string", format: "date", title: "Due date" },
    undefined,
    "2026-11-25"
  ),
  parameters: describe(
    '\`format: "date"\` renders a DatePicker and stores \`YYYY-MM-DD\`.'
  ),
})`,...C.input.parameters?.docs?.source}}},w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({
  args: field(
    { type: "string", format: "time", title: "Start time" },
    undefined,
    "09:30:00"
  ),
  parameters: describe(
    '\`format: "time"\` renders a TimeInput and stores \`HH:mm:ss\`.'
  ),
})`,...w.input.parameters?.docs?.source}}},T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
  args: field(
    { type: "string", format: "date-time", title: "Meeting" },
    undefined,
    "2026-11-25T16:30:00.000Z"
  ),
  parameters: describe(
    '\`format: "date-time"\` renders a DatePicker to the minute, in local time, and stores an ISO instant (UTC).'
  ),
})`,...T.input.parameters?.docs?.source}}},E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    schema: {
      type: "object",
      properties: {
        name: { type: "string", title: "Name" },
        role: { type: "string", title: "Role", enum: ["Teacher", "Student"] },
        zip: { type: "string", title: "Zip code" },
        due: { type: "string", format: "date", title: "Due" },
      },
    },
    uischema: {
      type: "VerticalLayout",
      elements: [
        control("name"),
        control("role"),
        control("zip", { options: { trim: true } }),
        control("due", { options: { props: { size: "large" } } }),
      ],
    } as never,
  },
  parameters: describe(
    'Every control fills its layout by default (\`size: "full"\`). \`options.trim: true\` gives a ' +
      'compact \`"medium"\` width (Zip code), and \`options.props.size\` sets any size for one field ' +
      '(Due is \`"large"\`).'
  ),
})`,...E.input.parameters?.docs?.source}}},D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    schema: {
      type: "object",
      properties: {
        name: { type: "string", title: "Name" },
        role: { type: "string", title: "Role", enum: ["Teacher", "Student"] },
        active: { type: "boolean", title: "Active" },
      },
    },
    uischema: {
      type: "VerticalLayout",
      elements: [control("name"), control("role"), control("active")],
    } as never,
    data: { name: "Ada Lovelace", role: "Teacher", active: true },
    readonly: true,
  },
  parameters: describe(
    "A read-only form (or a \`DISABLE\` rule) renders inputs read-only, so values stay readable and selectable."
  ),
})`,...D.input.parameters?.docs?.source}}},O.input.parameters={...O.input.parameters,docs:{...O.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    schema: {
      type: "object",
      required: ["email"],
      properties: {
        email: { type: "string", title: "Email", format: "email" },
        age: { type: "integer", title: "Age", minimum: 18 },
      },
    },
    uischema: {
      type: "VerticalLayout",
      elements: [control("email"), control("age")],
    } as never,
    data: { age: 12 },
  },
  parameters: describe(
    "Validation errors show under each field, using the default error translator."
  ),
})`,...O.input.parameters?.docs?.source}}}})))()}A();export{h as CheckBox,b as ComboBox,C as Date,T as DateTime,m as Integer,O as Invalid,S as MultiSelect,p as Number,y as Radio,D as ReadOnly,_ as Select,v as SelectWithTitles,x as Suggest,d as Text,f as TextArea,w as Time,g as Toggle,E as Width,k as __namedExportsOrder};