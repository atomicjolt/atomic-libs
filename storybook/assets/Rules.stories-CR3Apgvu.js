import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{a as t,i as n,n as r,o as i,r as a,t as o}from"./JsonFormsStory-Csz23pSv.js";var s,c,l,u,d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{n(),s={title:`Rules`,component:r,argTypes:t,args:{validationMode:`NoValidation`},parameters:{docs:{page:o,description:{component:"A `rule` on any UI schema element shows, hides, enables or disables it based on the form data. The condition is a JSON Schema checked against the value at `scope`. Watch for empty fields: they pass most schemas, so use `failWhenUndefined: true` when an empty field shouldn't match. Rules don't affect validation; see [Validation](https://atomicjolt.github.io/atomic-libs/jsonforms/Validation)."}}}},c=e=>e,l=e=>({docs:{description:{story:e}}}),u={args:{schema:{type:`object`,properties:{hasPet:{type:`boolean`,title:`I have a pet`},petName:{type:`string`,title:`Pet's name`}}},uischema:c({type:`VerticalLayout`,elements:[a(`hasPet`),a(`petName`,i(`SHOW`,`hasPet`,{const:!0}))]})},parameters:l("`SHOW` with a `const` condition: hidden until the box is checked.")},d={args:{schema:{type:`object`,properties:{method:{type:`string`,title:`Contact me by`,enum:[`Email`,`Phone`]},email:{type:`string`,title:`Email`},phone:{type:`string`,title:`Phone`}}},uischema:c({type:`VerticalLayout`,elements:[a(`method`,{options:{format:`radio`}}),a(`email`,i(`SHOW`,`method`,{const:`Email`})),a(`phone`,i(`SHOW`,`method`,{const:`Phone`}))]})},parameters:l("One `SHOW` rule per field on the same choice.")},f={args:{schema:{type:`object`,properties:{customDomain:{type:`boolean`,title:`Use a custom domain`},domain:{type:`string`,title:`Domain`}}},data:{domain:`example.atomicjolt.com`},uischema:c({type:`VerticalLayout`,elements:[a(`customDomain`,{options:{toggle:!0}}),a(`domain`,i(`ENABLE`,`customDomain`,{const:!0}))]})},parameters:l("`ENABLE` / `DISABLE` keep the field visible; disabled fields render read-only.")},p={args:{schema:{type:`object`,properties:{amount:{type:`number`,title:`Amount`},approver:{type:`string`,title:`Approver`}}},uischema:c({type:`VerticalLayout`,elements:[a(`amount`),{type:`Group`,label:`Manager approval`,options:{headingLevel:`h3`,headingSize:`4`},...i(`SHOW`,`amount`,{minimum:1e3}),elements:[a(`approver`)]}]})},parameters:l("Rules work on layouts too. Any schema keyword can be a condition, here `minimum`.")},m={args:{schema:{type:`object`,properties:{allergy:{type:`string`,title:`Allergies`,enum:[`None`,`Peanuts`,`Dairy`,`Other`]},severity:{type:`string`,title:`Severity`,enum:[`Mild`,`Moderate`,`Severe`]}}},uischema:c({type:`VerticalLayout`,elements:[a(`allergy`),a(`severity`,{options:{format:`radio`},...i(`SHOW`,`allergy`,{not:{const:`None`}},{failWhenUndefined:!0})})]})},parameters:l("An empty field matches `not`. `failWhenUndefined: true` keeps the follow-up hidden until a real answer is picked.")},h={args:{schema:{type:`object`,properties:{product:{type:`string`,title:`Product`,enum:[`E-book`,`Paperback`,`Hardcover`]},pickup:{type:`boolean`,title:`Pick up in store`},address:{type:`string`,title:`Shipping address`}}},uischema:c({type:`VerticalLayout`,elements:[a(`product`),a(`pickup`,i(`SHOW`,`product`,{enum:[`Paperback`,`Hardcover`]},{failWhenUndefined:!0})),a(`address`,{rule:{effect:`SHOW`,condition:{type:`AND`,conditions:[{type:`OR`,conditions:[{scope:`#/properties/product`,schema:{const:`Paperback`}},{scope:`#/properties/product`,schema:{const:`Hardcover`}}]},{scope:`#/properties/pickup`,schema:{not:{const:!0}}}]}}})]})},parameters:l("`AND` / `OR` conditions combine others: physical orders not picked up in store need an address.")},g={args:{schema:{type:`object`,properties:{topics:{type:`array`,title:`Topics`,uniqueItems:!0,items:{type:`string`,enum:[`News`,`Sports`,`Other`]}},otherTopic:{type:`string`,title:`Other topic`}}},uischema:c({type:`VerticalLayout`,elements:[a(`topics`),a(`otherTopic`,i(`SHOW`,`topics`,{contains:{const:`Other`}},{failWhenUndefined:!0}))]})},parameters:l("`contains` checks a multi-select. Without `failWhenUndefined`, an empty field would match.")},_={args:{schema:{type:`object`,properties:{email:{type:`string`,title:`Email`}}},uischema:c({type:`VerticalLayout`,elements:[a(`email`),{type:`Label`,text:`Use your school email (ending in .edu).`,options:{color:`text-clr-secondary`},rule:{effect:`SHOW`,condition:{scope:`#/properties/email`,validate:({data:e})=>typeof e==`string`&&e.includes(`@`)&&!e.endsWith(`.edu`)}}}]})},argTypes:{uischema:{control:!1}},parameters:l("A condition can be a function (`validate`) instead of a schema. It only works in UI schemas built in code.")},v={args:{schema:{type:`object`,properties:{employed:{type:`boolean`,title:`Currently employed`},employer:{type:`string`,title:`Employer`}},if:{properties:{employed:{const:!0}},required:[`employed`]},then:{required:[`employer`]}},uischema:c({type:`VerticalLayout`,elements:[a(`employed`),a(`employer`,i(`SHOW`,`employed`,{const:!0}))]}),validationMode:`ValidateAndShow`},parameters:l("Rules don't affect validation: a hidden, top-level `required` field still blocks the form. Use `if` / `then` so the requirement matches the rule.")},y=[`ShowWhenChecked`,`SwitchOnChoice`,`EnableField`,`RuleOnALayout`,`FailWhenUndefined`,`AndOr`,`ArrayContains`,`ValidateFunction`,`RulesAndValidation`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    schema: {
      type: "object",
      properties: {
        hasPet: {
          type: "boolean",
          title: "I have a pet"
        },
        petName: {
          type: "string",
          title: "Pet's name"
        }
      }
    },
    uischema: ui({
      type: "VerticalLayout",
      elements: [control("hasPet"), control("petName", when("SHOW", "hasPet", {
        const: true
      }))]
    })
  },
  parameters: describe("\`SHOW\` with a \`const\` condition: hidden until the box is checked.")
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    schema: {
      type: "object",
      properties: {
        method: {
          type: "string",
          title: "Contact me by",
          enum: ["Email", "Phone"]
        },
        email: {
          type: "string",
          title: "Email"
        },
        phone: {
          type: "string",
          title: "Phone"
        }
      }
    },
    uischema: ui({
      type: "VerticalLayout",
      elements: [control("method", {
        options: {
          format: "radio"
        }
      }), control("email", when("SHOW", "method", {
        const: "Email"
      })), control("phone", when("SHOW", "method", {
        const: "Phone"
      }))]
    })
  },
  parameters: describe("One \`SHOW\` rule per field on the same choice.")
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    schema: {
      type: "object",
      properties: {
        customDomain: {
          type: "boolean",
          title: "Use a custom domain"
        },
        domain: {
          type: "string",
          title: "Domain"
        }
      }
    },
    data: {
      domain: "example.atomicjolt.com"
    },
    uischema: ui({
      type: "VerticalLayout",
      elements: [control("customDomain", {
        options: {
          toggle: true
        }
      }), control("domain", when("ENABLE", "customDomain", {
        const: true
      }))]
    })
  },
  parameters: describe("\`ENABLE\` / \`DISABLE\` keep the field visible; disabled fields render read-only.")
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    schema: {
      type: "object",
      properties: {
        amount: {
          type: "number",
          title: "Amount"
        },
        approver: {
          type: "string",
          title: "Approver"
        }
      }
    },
    uischema: ui({
      type: "VerticalLayout",
      elements: [control("amount"), {
        type: "Group",
        label: "Manager approval",
        options: {
          headingLevel: "h3",
          headingSize: "4"
        },
        ...when("SHOW", "amount", {
          minimum: 1000
        }),
        elements: [control("approver")]
      }]
    })
  },
  parameters: describe("Rules work on layouts too. Any schema keyword can be a condition, here \`minimum\`.")
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    schema: {
      type: "object",
      properties: {
        allergy: {
          type: "string",
          title: "Allergies",
          enum: ["None", "Peanuts", "Dairy", "Other"]
        },
        severity: {
          type: "string",
          title: "Severity",
          enum: ["Mild", "Moderate", "Severe"]
        }
      }
    },
    uischema: ui({
      type: "VerticalLayout",
      elements: [control("allergy"), control("severity", {
        options: {
          format: "radio"
        },
        ...when("SHOW", "allergy", {
          not: {
            const: "None"
          }
        }, {
          failWhenUndefined: true
        })
      })]
    })
  },
  parameters: describe("An empty field matches \`not\`. \`failWhenUndefined: true\` keeps the follow-up hidden until a real answer is picked.")
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    schema: {
      type: "object",
      properties: {
        product: {
          type: "string",
          title: "Product",
          enum: ["E-book", "Paperback", "Hardcover"]
        },
        pickup: {
          type: "boolean",
          title: "Pick up in store"
        },
        address: {
          type: "string",
          title: "Shipping address"
        }
      }
    },
    uischema: ui({
      type: "VerticalLayout",
      elements: [control("product"), control("pickup", when("SHOW", "product", {
        enum: ["Paperback", "Hardcover"]
      }, {
        failWhenUndefined: true
      })), control("address", {
        rule: {
          effect: "SHOW",
          condition: {
            type: "AND",
            conditions: [{
              type: "OR",
              conditions: [{
                scope: "#/properties/product",
                schema: {
                  const: "Paperback"
                }
              }, {
                scope: "#/properties/product",
                schema: {
                  const: "Hardcover"
                }
              }]
            }, {
              scope: "#/properties/pickup",
              schema: {
                not: {
                  const: true
                }
              }
            }]
          }
        }
      })]
    })
  },
  parameters: describe("\`AND\` / \`OR\` conditions combine others: physical orders not picked up in store need an address.")
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    schema: {
      type: "object",
      properties: {
        topics: {
          type: "array",
          title: "Topics",
          uniqueItems: true,
          items: {
            type: "string",
            enum: ["News", "Sports", "Other"]
          }
        },
        otherTopic: {
          type: "string",
          title: "Other topic"
        }
      }
    },
    uischema: ui({
      type: "VerticalLayout",
      elements: [control("topics"), control("otherTopic", when("SHOW", "topics", {
        contains: {
          const: "Other"
        }
      }, {
        failWhenUndefined: true
      }))]
    })
  },
  parameters: describe("\`contains\` checks a multi-select. Without \`failWhenUndefined\`, an empty field would match.")
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    schema: {
      type: "object",
      properties: {
        email: {
          type: "string",
          title: "Email"
        }
      }
    },
    uischema: ui({
      type: "VerticalLayout",
      elements: [control("email"), {
        type: "Label",
        text: "Use your school email (ending in .edu).",
        options: {
          color: "text-clr-secondary"
        },
        rule: {
          effect: "SHOW",
          condition: {
            scope: "#/properties/email",
            validate: ({
              data
            }: {
              data: unknown;
            }) => typeof data === "string" && data.includes("@") && !data.endsWith(".edu")
          }
        }
      }]
    })
  },
  // A function can't round-trip through the JSON editor.
  argTypes: {
    uischema: {
      control: false
    }
  },
  parameters: describe("A condition can be a function (\`validate\`) instead of a schema. It only works in UI schemas built in code.")
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    schema: {
      type: "object",
      properties: {
        employed: {
          type: "boolean",
          title: "Currently employed"
        },
        employer: {
          type: "string",
          title: "Employer"
        }
      },
      if: {
        properties: {
          employed: {
            const: true
          }
        },
        required: ["employed"]
      },
      then: {
        required: ["employer"]
      }
    },
    uischema: ui({
      type: "VerticalLayout",
      elements: [control("employed"), control("employer", when("SHOW", "employed", {
        const: true
      }))]
    }),
    validationMode: "ValidateAndShow"
  },
  parameters: describe("Rules don't affect validation: a hidden, top-level \`required\` field still blocks the form. Use \`if\` / \`then\` so the requirement matches the rule.")
}`,...v.parameters?.docs?.source}}}})))()}b();export{h as AndOr,g as ArrayContains,f as EnableField,m as FailWhenUndefined,p as RuleOnALayout,v as RulesAndValidation,u as ShowWhenChecked,d as SwitchOnChoice,_ as ValidateFunction,y as __namedExportsOrder,s as default};