import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{a as t,i as n,n as r,r as i,t as a}from"./JsonFormsStory-DOfuxypr.js";var o,s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D;function O(){return(O=e((()=>{n(),o={title:`Controls`,component:r,argTypes:t,parameters:{docs:{page:a,description:{component:"Each control is picked from the field's JSON Schema type and format, and its `uischema.options`. Edit `schema`, `uischema` and `data` in the Controls panel to try other setups. Every option is in the [Options reference](https://atomicjolt.github.io/atomic-libs/jsonforms/OptionsReference); guides are in the [jsonforms docs](https://atomicjolt.github.io/atomic-libs/jsonforms/)."}}}},s=(e,t,n)=>({schema:{type:`object`,properties:{field:e}},uischema:i(`field`,t?{options:t}:{}),...n!==void 0&&{data:{field:n}}}),c=e=>({docs:{description:{story:e}}}),l={args:s({type:`string`,title:`Name`,description:`As it appears on your ID`}),parameters:c('`type: "string"` renders a TextInput. The schema `description` shows under the input.')},u={args:s({type:`string`,title:`Bio`},{multi:!0}),parameters:c("`options.multi: true` renders a TextAreaInput.")},d={args:s({type:`number`,title:`Price`,minimum:0}),parameters:c('`type: "number"` renders a NumberInput. `minimum` / `maximum` / `multipleOf` set its limits and step.')},f={args:s({type:`integer`,title:`Quantity`,minimum:1}),parameters:c('`type: "integer"` renders a NumberInput with no decimals.')},p={args:s({type:`boolean`,title:`I agree to the terms`}),parameters:c('`type: "boolean"` renders a CheckBox.')},m={args:s({type:`boolean`,title:`Email notifications`},{toggle:!0}),parameters:c("`options.toggle: true` renders a ToggleSwitch.")},h={args:s({type:`string`,title:`Color`,enum:[`Red`,`Green`,`Blue`]}),parameters:c("An `enum` renders a CustomSelect.")},g={args:s({title:`Plan`,oneOf:[{const:null,title:`None`},{const:`basic`,title:`Basic`},{const:`pro`,title:`Professional`}]},void 0,`pro`),parameters:c("A `oneOf` of `const`s shows each option's `title` and stores its `const`. Any value works, including `null`.")},_={args:s({type:`string`,title:`Size`,enum:[`Small`,`Medium`,`Large`]},{format:`radio`}),parameters:c('`options.format: "radio"` renders an `enum` or `oneOf` as a RadioGroup.')},v={args:s({type:`string`,title:`Country`,enum:[`Canada`,`Mexico`,`United Kingdom`,`United States`]},{autocomplete:!0}),parameters:c("`options.autocomplete: true` renders an `enum` or `oneOf` as a filterable ComboBox.")},y={args:s({type:`string`,title:`Issuer`},{suggest:[`https://canvas.instructure.com`,`https://schoology.schoology.com`]}),parameters:c("`options.suggest` on a plain `string` renders a ComboBox that offers the listed values but stores whatever is typed. Unlike `autocomplete`, the value doesn't have to be in the list.")},b={args:s({type:`array`,title:`Topics`,uniqueItems:!0,items:{type:`string`,enum:[`News`,`Sports`,`Travel`]}}),parameters:c("An array with `uniqueItems: true` whose items are an `enum` (or `oneOf` of `const`s) renders a MultiSelect.")},x={args:s({type:`string`,format:`date`,title:`Due date`},void 0,`2026-11-25`),parameters:c('`format: "date"` renders a DatePicker and stores `YYYY-MM-DD`.')},S={args:s({type:`string`,format:`time`,title:`Start time`},void 0,`09:30:00`),parameters:c('`format: "time"` renders a TimeInput and stores `HH:mm:ss`.')},C={args:s({type:`string`,format:`date-time`,title:`Meeting`},void 0,`2026-11-25T16:30:00.000Z`),parameters:c('`format: "date-time"` renders a DatePicker to the minute, in local time, and stores an ISO instant (UTC).')},w={args:{schema:{type:`object`,properties:{name:{type:`string`,title:`Name`},role:{type:`string`,title:`Role`,enum:[`Teacher`,`Student`]},zip:{type:`string`,title:`Zip code`},due:{type:`string`,format:`date`,title:`Due`}}},uischema:{type:`VerticalLayout`,elements:[i(`name`),i(`role`),i(`zip`,{options:{trim:!0}}),i(`due`,{options:{props:{size:`large`}}})]}},parameters:c('Every control fills its layout by default (`size: "full"`). `options.trim: true` gives a compact `"medium"` width (Zip code), and `options.props.size` sets any size for one field (Due is `"large"`).')},T={args:{schema:{type:`object`,properties:{name:{type:`string`,title:`Name`},role:{type:`string`,title:`Role`,enum:[`Teacher`,`Student`]},active:{type:`boolean`,title:`Active`}}},uischema:{type:`VerticalLayout`,elements:[i(`name`),i(`role`),i(`active`)]},data:{name:`Ada Lovelace`,role:`Teacher`,active:!0},readonly:!0},parameters:c("A read-only form (or a `DISABLE` rule) renders inputs read-only, so values stay readable and selectable.")},E={args:{schema:{type:`object`,required:[`email`],properties:{email:{type:`string`,title:`Email`,format:`email`},age:{type:`integer`,title:`Age`,minimum:18}}},uischema:{type:`VerticalLayout`,elements:[i(`email`),i(`age`)]},data:{age:12}},parameters:c(`Validation errors show under each field, using the default error translator.`)},D=[`Text`,`TextArea`,`Number`,`Integer`,`CheckBox`,`Toggle`,`Select`,`SelectWithTitles`,`Radio`,`ComboBox`,`Suggest`,`MultiSelect`,`Date`,`Time`,`DateTime`,`Width`,`ReadOnly`,`Invalid`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: field({
    type: "string",
    title: "Name",
    description: "As it appears on your ID"
  }),
  parameters: describe("\`type: \\"string\\"\` renders a TextInput. The schema \`description\` shows under the input.")
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: field({
    type: "string",
    title: "Bio"
  }, {
    multi: true
  }),
  parameters: describe("\`options.multi: true\` renders a TextAreaInput.")
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:'{\n  args: field({\n    type: "number",\n    title: "Price",\n    minimum: 0\n  }),\n  parameters: describe("`type: \\"number\\"` renders a NumberInput. `minimum` / `maximum` / `multipleOf` set its limits and step.")\n}',...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: field({
    type: "integer",
    title: "Quantity",
    minimum: 1
  }),
  parameters: describe("\`type: \\"integer\\"\` renders a NumberInput with no decimals.")
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: field({
    type: "boolean",
    title: "I agree to the terms"
  }),
  parameters: describe("\`type: \\"boolean\\"\` renders a CheckBox.")
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: field({
    type: "boolean",
    title: "Email notifications"
  }, {
    toggle: true
  }),
  parameters: describe("\`options.toggle: true\` renders a ToggleSwitch.")
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: field({
    type: "string",
    title: "Color",
    enum: ["Red", "Green", "Blue"]
  }),
  parameters: describe("An \`enum\` renders a CustomSelect.")
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: field({
    title: "Plan",
    oneOf: [{
      const: null,
      title: "None"
    }, {
      const: "basic",
      title: "Basic"
    }, {
      const: "pro",
      title: "Professional"
    }]
  }, undefined, "pro"),
  parameters: describe("A \`oneOf\` of \`const\`s shows each option's \`title\` and stores its \`const\`. Any value works, including \`null\`.")
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: field({
    type: "string",
    title: "Size",
    enum: ["Small", "Medium", "Large"]
  }, {
    format: "radio"
  }),
  parameters: describe("\`options.format: \\"radio\\"\` renders an \`enum\` or \`oneOf\` as a RadioGroup.")
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: field({
    type: "string",
    title: "Country",
    enum: ["Canada", "Mexico", "United Kingdom", "United States"]
  }, {
    autocomplete: true
  }),
  parameters: describe("\`options.autocomplete: true\` renders an \`enum\` or \`oneOf\` as a filterable ComboBox.")
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: field({
    type: "string",
    title: "Issuer"
  }, {
    suggest: ["https://canvas.instructure.com", "https://schoology.schoology.com"]
  }),
  parameters: describe("\`options.suggest\` on a plain \`string\` renders a ComboBox that offers the listed values but " + "stores whatever is typed. Unlike \`autocomplete\`, the value doesn't have to be in the list.")
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: field({
    type: "array",
    title: "Topics",
    uniqueItems: true,
    items: {
      type: "string",
      enum: ["News", "Sports", "Travel"]
    }
  }),
  parameters: describe("An array with \`uniqueItems: true\` whose items are an \`enum\` (or \`oneOf\` of \`const\`s) renders a MultiSelect.")
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: field({
    type: "string",
    format: "date",
    title: "Due date"
  }, undefined, "2026-11-25"),
  parameters: describe("\`format: \\"date\\"\` renders a DatePicker and stores \`YYYY-MM-DD\`.")
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: field({
    type: "string",
    format: "time",
    title: "Start time"
  }, undefined, "09:30:00"),
  parameters: describe("\`format: \\"time\\"\` renders a TimeInput and stores \`HH:mm:ss\`.")
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: field({
    type: "string",
    format: "date-time",
    title: "Meeting"
  }, undefined, "2026-11-25T16:30:00.000Z"),
  parameters: describe("\`format: \\"date-time\\"\` renders a DatePicker to the minute, in local time, and stores an ISO instant (UTC).")
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    schema: {
      type: "object",
      properties: {
        name: {
          type: "string",
          title: "Name"
        },
        role: {
          type: "string",
          title: "Role",
          enum: ["Teacher", "Student"]
        },
        zip: {
          type: "string",
          title: "Zip code"
        },
        due: {
          type: "string",
          format: "date",
          title: "Due"
        }
      }
    },
    uischema: {
      type: "VerticalLayout",
      elements: [control("name"), control("role"), control("zip", {
        options: {
          trim: true
        }
      }), control("due", {
        options: {
          props: {
            size: "large"
          }
        }
      })]
    } as never
  },
  parameters: describe("Every control fills its layout by default (\`size: \\"full\\"\`). \`options.trim: true\` gives a " + "compact \`\\"medium\\"\` width (Zip code), and \`options.props.size\` sets any size for one field " + "(Due is \`\\"large\\"\`).")
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    schema: {
      type: "object",
      properties: {
        name: {
          type: "string",
          title: "Name"
        },
        role: {
          type: "string",
          title: "Role",
          enum: ["Teacher", "Student"]
        },
        active: {
          type: "boolean",
          title: "Active"
        }
      }
    },
    uischema: {
      type: "VerticalLayout",
      elements: [control("name"), control("role"), control("active")]
    } as never,
    data: {
      name: "Ada Lovelace",
      role: "Teacher",
      active: true
    },
    readonly: true
  },
  parameters: describe("A read-only form (or a \`DISABLE\` rule) renders inputs read-only, so values stay readable and selectable.")
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    schema: {
      type: "object",
      required: ["email"],
      properties: {
        email: {
          type: "string",
          title: "Email",
          format: "email"
        },
        age: {
          type: "integer",
          title: "Age",
          minimum: 18
        }
      }
    },
    uischema: {
      type: "VerticalLayout",
      elements: [control("email"), control("age")]
    } as never,
    data: {
      age: 12
    }
  },
  parameters: describe("Validation errors show under each field, using the default error translator.")
}`,...E.parameters?.docs?.source}}}})))()}O();export{p as CheckBox,v as ComboBox,x as Date,C as DateTime,f as Integer,E as Invalid,b as MultiSelect,d as Number,_ as Radio,T as ReadOnly,h as Select,g as SelectWithTitles,y as Suggest,l as Text,u as TextArea,S as Time,m as Toggle,w as Width,D as __namedExportsOrder,o as default};