import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,r as n}from"./iframe-ByPTNf3W.js";import{a as r,i,n as a,o,r as s,t as c}from"./JsonFormsStory-Cmi-bh46.js";var l,u,d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{t(),i(),l=n.meta({title:`Rules`,component:a,argTypes:r,args:{validationMode:`NoValidation`},parameters:{docs:{page:c,description:{component:"A `rule` on any UI schema element shows, hides, enables or disables it based on the form data. The condition is a JSON Schema checked against the value at `scope`. Watch for empty fields: they pass most schemas, so use `failWhenUndefined: true` when an empty field shouldn't match. Rules don't affect validation; see [Validation](https://atomicjolt.github.io/atomic-libs/jsonforms/Validation)."}}}}),u=e=>e,d=e=>({docs:{description:{story:e}}}),f=l.story({args:{schema:{type:`object`,properties:{hasPet:{type:`boolean`,title:`I have a pet`},petName:{type:`string`,title:`Pet's name`}}},uischema:u({type:`VerticalLayout`,elements:[s(`hasPet`),s(`petName`,o(`SHOW`,`hasPet`,{const:!0}))]})},parameters:d("`SHOW` with a `const` condition: hidden until the box is checked.")}),p=l.story({args:{schema:{type:`object`,properties:{method:{type:`string`,title:`Contact me by`,enum:[`Email`,`Phone`]},email:{type:`string`,title:`Email`},phone:{type:`string`,title:`Phone`}}},uischema:u({type:`VerticalLayout`,elements:[s(`method`,{options:{format:`radio`}}),s(`email`,o(`SHOW`,`method`,{const:`Email`})),s(`phone`,o(`SHOW`,`method`,{const:`Phone`}))]})},parameters:d("One `SHOW` rule per field on the same choice.")}),m=l.story({args:{schema:{type:`object`,properties:{customDomain:{type:`boolean`,title:`Use a custom domain`},domain:{type:`string`,title:`Domain`}}},data:{domain:`example.atomicjolt.com`},uischema:u({type:`VerticalLayout`,elements:[s(`customDomain`,{options:{toggle:!0}}),s(`domain`,o(`ENABLE`,`customDomain`,{const:!0}))]})},parameters:d("`ENABLE` / `DISABLE` keep the field visible; disabled fields render read-only.")}),h=l.story({args:{schema:{type:`object`,properties:{amount:{type:`number`,title:`Amount`},approver:{type:`string`,title:`Approver`}}},uischema:u({type:`VerticalLayout`,elements:[s(`amount`),{type:`Group`,label:`Manager approval`,options:{headingLevel:`h3`,headingSize:`4`},...o(`SHOW`,`amount`,{minimum:1e3}),elements:[s(`approver`)]}]})},parameters:d("Rules work on layouts too. Any schema keyword can be a condition, here `minimum`.")}),g=l.story({args:{schema:{type:`object`,properties:{allergy:{type:`string`,title:`Allergies`,enum:[`None`,`Peanuts`,`Dairy`,`Other`]},severity:{type:`string`,title:`Severity`,enum:[`Mild`,`Moderate`,`Severe`]}}},uischema:u({type:`VerticalLayout`,elements:[s(`allergy`),s(`severity`,{options:{format:`radio`},...o(`SHOW`,`allergy`,{not:{const:`None`}},{failWhenUndefined:!0})})]})},parameters:d("An empty field matches `not`. `failWhenUndefined: true` keeps the follow-up hidden until a real answer is picked.")}),_=l.story({args:{schema:{type:`object`,properties:{product:{type:`string`,title:`Product`,enum:[`E-book`,`Paperback`,`Hardcover`]},pickup:{type:`boolean`,title:`Pick up in store`},address:{type:`string`,title:`Shipping address`}}},uischema:u({type:`VerticalLayout`,elements:[s(`product`),s(`pickup`,o(`SHOW`,`product`,{enum:[`Paperback`,`Hardcover`]},{failWhenUndefined:!0})),s(`address`,{rule:{effect:`SHOW`,condition:{type:`AND`,conditions:[{type:`OR`,conditions:[{scope:`#/properties/product`,schema:{const:`Paperback`}},{scope:`#/properties/product`,schema:{const:`Hardcover`}}]},{scope:`#/properties/pickup`,schema:{not:{const:!0}}}]}}})]})},parameters:d("`AND` / `OR` conditions combine others: physical orders not picked up in store need an address.")}),v=l.story({args:{schema:{type:`object`,properties:{topics:{type:`array`,title:`Topics`,uniqueItems:!0,items:{type:`string`,enum:[`News`,`Sports`,`Other`]}},otherTopic:{type:`string`,title:`Other topic`}}},uischema:u({type:`VerticalLayout`,elements:[s(`topics`),s(`otherTopic`,o(`SHOW`,`topics`,{contains:{const:`Other`}},{failWhenUndefined:!0}))]})},parameters:d("`contains` checks a multi-select. Without `failWhenUndefined`, an empty field would match.")}),y=l.story({args:{schema:{type:`object`,properties:{email:{type:`string`,title:`Email`}}},uischema:u({type:`VerticalLayout`,elements:[s(`email`),{type:`Label`,text:`Use your school email (ending in .edu).`,options:{color:`text-clr-secondary`},rule:{effect:`SHOW`,condition:{scope:`#/properties/email`,validate:({data:e})=>typeof e==`string`&&e.includes(`@`)&&!e.endsWith(`.edu`)}}}]})},argTypes:{uischema:{control:!1}},parameters:d("A condition can be a function (`validate`) instead of a schema. It only works in UI schemas built in code.")}),b=l.story({args:{schema:{type:`object`,properties:{employed:{type:`boolean`,title:`Currently employed`},employer:{type:`string`,title:`Employer`}},if:{properties:{employed:{const:!0}},required:[`employed`]},then:{required:[`employer`]}},uischema:u({type:`VerticalLayout`,elements:[s(`employed`),s(`employer`,o(`SHOW`,`employed`,{const:!0}))]}),validationMode:`ValidateAndShow`},parameters:d("Rules don't affect validation: a hidden, top-level `required` field still blocks the form. Use `if` / `then` so the requirement matches the rule.")}),x=[`ShowWhenChecked`,`SwitchOnChoice`,`EnableField`,`RuleOnALayout`,`FailWhenUndefined`,`AndOr`,`ArrayContains`,`ValidateFunction`,`RulesAndValidation`],f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    schema: {
      type: "object",
      properties: {
        hasPet: { type: "boolean", title: "I have a pet" },
        petName: { type: "string", title: "Pet's name" },
      },
    },
    uischema: ui({
      type: "VerticalLayout",
      elements: [
        control("hasPet"),
        control("petName", when("SHOW", "hasPet", { const: true })),
      ],
    }),
  },
  parameters: describe(
    "\`SHOW\` with a \`const\` condition: hidden until the box is checked."
  ),
})`,...f.input.parameters?.docs?.source}}},p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    schema: {
      type: "object",
      properties: {
        method: {
          type: "string",
          title: "Contact me by",
          enum: ["Email", "Phone"],
        },
        email: { type: "string", title: "Email" },
        phone: { type: "string", title: "Phone" },
      },
    },
    uischema: ui({
      type: "VerticalLayout",
      elements: [
        control("method", { options: { format: "radio" } }),
        control("email", when("SHOW", "method", { const: "Email" })),
        control("phone", when("SHOW", "method", { const: "Phone" })),
      ],
    }),
  },
  parameters: describe("One \`SHOW\` rule per field on the same choice."),
})`,...p.input.parameters?.docs?.source}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    schema: {
      type: "object",
      properties: {
        customDomain: { type: "boolean", title: "Use a custom domain" },
        domain: { type: "string", title: "Domain" },
      },
    },
    data: { domain: "example.atomicjolt.com" },
    uischema: ui({
      type: "VerticalLayout",
      elements: [
        control("customDomain", { options: { toggle: true } }),
        control("domain", when("ENABLE", "customDomain", { const: true })),
      ],
    }),
  },
  parameters: describe(
    "\`ENABLE\` / \`DISABLE\` keep the field visible; disabled fields render read-only."
  ),
})`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    schema: {
      type: "object",
      properties: {
        amount: { type: "number", title: "Amount" },
        approver: { type: "string", title: "Approver" },
      },
    },
    uischema: ui({
      type: "VerticalLayout",
      elements: [
        control("amount"),
        {
          type: "Group",
          label: "Manager approval",
          options: { headingLevel: "h3", headingSize: "4" },
          ...when("SHOW", "amount", { minimum: 1000 }),
          elements: [control("approver")],
        },
      ],
    }),
  },
  parameters: describe(
    "Rules work on layouts too. Any schema keyword can be a condition, here \`minimum\`."
  ),
})`,...h.input.parameters?.docs?.source}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    schema: {
      type: "object",
      properties: {
        allergy: {
          type: "string",
          title: "Allergies",
          enum: ["None", "Peanuts", "Dairy", "Other"],
        },
        severity: {
          type: "string",
          title: "Severity",
          enum: ["Mild", "Moderate", "Severe"],
        },
      },
    },
    uischema: ui({
      type: "VerticalLayout",
      elements: [
        control("allergy"),
        control("severity", {
          options: { format: "radio" },
          ...when(
            "SHOW",
            "allergy",
            { not: { const: "None" } },
            { failWhenUndefined: true }
          ),
        }),
      ],
    }),
  },
  parameters: describe(
    "An empty field matches \`not\`. \`failWhenUndefined: true\` keeps the follow-up hidden until a real answer is picked."
  ),
})`,...g.input.parameters?.docs?.source}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    schema: {
      type: "object",
      properties: {
        product: {
          type: "string",
          title: "Product",
          enum: ["E-book", "Paperback", "Hardcover"],
        },
        pickup: { type: "boolean", title: "Pick up in store" },
        address: { type: "string", title: "Shipping address" },
      },
    },
    uischema: ui({
      type: "VerticalLayout",
      elements: [
        control("product"),
        control(
          "pickup",
          when(
            "SHOW",
            "product",
            { enum: ["Paperback", "Hardcover"] },
            { failWhenUndefined: true }
          )
        ),
        control("address", {
          rule: {
            effect: "SHOW",
            condition: {
              type: "AND",
              conditions: [
                {
                  type: "OR",
                  conditions: [
                    {
                      scope: "#/properties/product",
                      schema: { const: "Paperback" },
                    },
                    {
                      scope: "#/properties/product",
                      schema: { const: "Hardcover" },
                    },
                  ],
                },
                {
                  scope: "#/properties/pickup",
                  schema: { not: { const: true } },
                },
              ],
            },
          },
        }),
      ],
    }),
  },
  parameters: describe(
    "\`AND\` / \`OR\` conditions combine others: physical orders not picked up in store need an address."
  ),
})`,..._.input.parameters?.docs?.source}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    schema: {
      type: "object",
      properties: {
        topics: {
          type: "array",
          title: "Topics",
          uniqueItems: true,
          items: { type: "string", enum: ["News", "Sports", "Other"] },
        },
        otherTopic: { type: "string", title: "Other topic" },
      },
    },
    uischema: ui({
      type: "VerticalLayout",
      elements: [
        control("topics"),
        control(
          "otherTopic",
          when(
            "SHOW",
            "topics",
            { contains: { const: "Other" } },
            { failWhenUndefined: true }
          )
        ),
      ],
    }),
  },
  parameters: describe(
    "\`contains\` checks a multi-select. Without \`failWhenUndefined\`, an empty field would match."
  ),
})`,...v.input.parameters?.docs?.source}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    schema: {
      type: "object",
      properties: { email: { type: "string", title: "Email" } },
    },
    uischema: ui({
      type: "VerticalLayout",
      elements: [
        control("email"),
        {
          type: "Label",
          text: "Use your school email (ending in .edu).",
          options: { color: "text-clr-secondary" },
          rule: {
            effect: "SHOW",
            condition: {
              scope: "#/properties/email",
              validate: ({ data }: { data: unknown }) =>
                typeof data === "string" &&
                data.includes("@") &&
                !data.endsWith(".edu"),
            },
          },
        },
      ],
    }),
  },
  // A function can't round-trip through the JSON editor.
  argTypes: { uischema: { control: false } },
  parameters: describe(
    "A condition can be a function (\`validate\`) instead of a schema. It only works in UI schemas built in code."
  ),
})`,...y.input.parameters?.docs?.source}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    schema: {
      type: "object",
      properties: {
        employed: { type: "boolean", title: "Currently employed" },
        employer: { type: "string", title: "Employer" },
      },
      if: { properties: { employed: { const: true } }, required: ["employed"] },
      then: { required: ["employer"] },
    },
    uischema: ui({
      type: "VerticalLayout",
      elements: [
        control("employed"),
        control("employer", when("SHOW", "employed", { const: true })),
      ],
    }),
    validationMode: "ValidateAndShow",
  },
  parameters: describe(
    "Rules don't affect validation: a hidden, top-level \`required\` field still blocks the form. Use \`if\` / \`then\` so the requirement matches the rule."
  ),
})`,...b.input.parameters?.docs?.source}}}})))()}S();export{_ as AndOr,v as ArrayContains,m as EnableField,g as FailWhenUndefined,h as RuleOnALayout,b as RulesAndValidation,f as ShowWhenChecked,p as SwitchOnChoice,y as ValidateFunction,x as __namedExportsOrder};