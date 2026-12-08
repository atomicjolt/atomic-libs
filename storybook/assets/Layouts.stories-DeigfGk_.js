import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,r as n}from"./iframe-ByPTNf3W.js";import{a as r,i,n as a,r as o,t as s}from"./JsonFormsStory-Cmi-bh46.js";var c,l,u,d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{t(),i(),c=n.meta({title:`Layouts`,component:a,argTypes:r,args:{schema:{type:`object`,properties:{first:{type:`string`,title:`First name`},last:{type:`string`,title:`Last name`},email:{type:`string`,title:`Email`},street:{type:`string`,title:`Street`},city:{type:`string`,title:`City`}}},showData:!1},parameters:{docs:{page:s,description:{component:`Layouts arrange other UI schema elements. The defaults are deliberately plain; apps can register their own layout renderers at a higher rank ([Customizing](https://atomicjolt.github.io/atomic-libs/jsonforms/Customizing)).`}}}}),l=e=>e,u=e=>({docs:{description:{story:e}}}),d=c.story({args:{uischema:l({type:`VerticalLayout`,elements:[o(`first`),o(`last`),o(`email`)]})},parameters:u("`VerticalLayout` stacks its elements. Each field fills the layout's width.")}),f=c.story({args:{uischema:l({type:`HorizontalLayout`,elements:[o(`first`),o(`last`)]})},parameters:u("`HorizontalLayout` puts its elements side by side at equal widths. Each field fills its column.")}),p=c.story({args:{uischema:l({type:`Group`,label:`Contact`,elements:[o(`first`),o(`email`)]})},parameters:u('`Group` shows its `label` as a heading: an `h2` at size `"5"` by default.')}),m=c.story({args:{uischema:l({type:`Group`,label:`Contact`,options:{headingLevel:`h3`,headingSize:`7`},elements:[o(`first`),o(`email`)]})},parameters:u('`options.headingLevel` (`"h1"`–`"h6"`) sets the heading element and `options.headingSize` (a scale step) its size.')}),h=c.story({args:{uischema:l({type:`Group`,label:`Profile`,elements:[{type:`Group`,label:`Name`,options:{headingLevel:`h3`,headingSize:`4`},elements:[{type:`HorizontalLayout`,elements:[o(`first`),o(`last`)]}]},{type:`Group`,label:`Address`,options:{headingLevel:`h3`,headingSize:`4`},elements:[o(`street`),o(`city`)]}]})},parameters:u("Step `headingLevel` and `headingSize` down for nested groups.")}),g=c.story({args:{uischema:l({type:`Card`,label:`Contact`,elements:[{type:`HorizontalLayout`,elements:[o(`first`),o(`last`)]},o(`email`)]})},parameters:u("`Card` renders an atomic-elements Card. Its `label` is a heading styled like `Card.Title`, with the same heading options as Group.")}),_=c.story({args:{uischema:l({type:`Card`,label:`Profile`,options:{panels:`columns`},elements:[{type:`VerticalLayout`,elements:[{type:`Label`,text:`Name`,options:{weight:`bold`}},o(`first`),o(`last`)]},{type:`VerticalLayout`,elements:[{type:`Label`,text:`Address`,options:{weight:`bold`}},o(`street`),o(`city`)]}]})},parameters:u('`options.panels`: `"single"` (default) puts every element in one panel; `"stack"` and `"columns"` give each element its own panel.')}),v=c.story({args:{uischema:l({type:`VerticalLayout`,elements:[{type:`Label`,text:`Tell us how to reach you. We never share your email.`},o(`email`)]})},parameters:u('`Label` renders plain text: a `div` at size `"3"`.')}),y=c.story({args:{uischema:l({type:`VerticalLayout`,elements:[{type:`Label`,text:`Create your account`,options:{size:`6`,weight:`bold`,as:`p`}},o(`email`),{type:`Label`,text:`We'll only use your email to send receipts and important account notices.`,options:{size:`2`,color:`text-clr-secondary`,wrap:`pretty`,as:`p`}},{type:`Label`,text:`All fields are optional`,options:{align:`center`,color:`text-clr-secondary`,props:{$transform:`uppercase`}}}]})},parameters:u("`size`, `weight`, `color`, `align`, `wrap` and `as` style the text; `props` passes anything else to `Text`.")}),b=[`Vertical`,`Horizontal`,`Group`,`GroupHeadingOptions`,`NestedGroups`,`Card`,`CardPanels`,`Label`,`LabelOptions`],d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    uischema: ui({
      type: "VerticalLayout",
      elements: [control("first"), control("last"), control("email")],
    }),
  },
  parameters: describe(
    "\`VerticalLayout\` stacks its elements. Each field fills the layout's width."
  ),
})`,...d.input.parameters?.docs?.source}}},f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    uischema: ui({
      type: "HorizontalLayout",
      elements: [control("first"), control("last")],
    }),
  },
  parameters: describe(
    "\`HorizontalLayout\` puts its elements side by side at equal widths. Each field fills its column."
  ),
})`,...f.input.parameters?.docs?.source}}},p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    uischema: ui({
      type: "Group",
      label: "Contact",
      elements: [control("first"), control("email")],
    }),
  },
  parameters: describe(
    '\`Group\` shows its \`label\` as a heading: an \`h2\` at size \`"5"\` by default.'
  ),
})`,...p.input.parameters?.docs?.source}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    uischema: ui({
      type: "Group",
      label: "Contact",
      options: { headingLevel: "h3", headingSize: "7" },
      elements: [control("first"), control("email")],
    }),
  },
  parameters: describe(
    '\`options.headingLevel\` (\`"h1"\`–\`"h6"\`) sets the heading element and \`options.headingSize\` (a scale step) its size.'
  ),
})`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    uischema: ui({
      type: "Group",
      label: "Profile",
      elements: [
        {
          type: "Group",
          label: "Name",
          options: { headingLevel: "h3", headingSize: "4" },
          elements: [
            {
              type: "HorizontalLayout",
              elements: [control("first"), control("last")],
            },
          ],
        },
        {
          type: "Group",
          label: "Address",
          options: { headingLevel: "h3", headingSize: "4" },
          elements: [control("street"), control("city")],
        },
      ],
    }),
  },
  parameters: describe(
    "Step \`headingLevel\` and \`headingSize\` down for nested groups."
  ),
})`,...h.input.parameters?.docs?.source}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    uischema: ui({
      type: "Card",
      label: "Contact",
      elements: [
        {
          type: "HorizontalLayout",
          elements: [control("first"), control("last")],
        },
        control("email"),
      ],
    }),
  },
  parameters: describe(
    "\`Card\` renders an atomic-elements Card. Its \`label\` is a heading styled like \`Card.Title\`, with the same heading options as Group."
  ),
})`,...g.input.parameters?.docs?.source}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    uischema: ui({
      type: "Card",
      label: "Profile",
      options: { panels: "columns" },
      elements: [
        {
          type: "VerticalLayout",
          elements: [
            { type: "Label", text: "Name", options: { weight: "bold" } },
            control("first"),
            control("last"),
          ],
        },
        {
          type: "VerticalLayout",
          elements: [
            { type: "Label", text: "Address", options: { weight: "bold" } },
            control("street"),
            control("city"),
          ],
        },
      ],
    }),
  },
  parameters: describe(
    '\`options.panels\`: \`"single"\` (default) puts every element in one panel; \`"stack"\` and \`"columns"\` give each element its own panel.'
  ),
})`,..._.input.parameters?.docs?.source}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    uischema: ui({
      type: "VerticalLayout",
      elements: [
        {
          type: "Label",
          text: "Tell us how to reach you. We never share your email.",
        },
        control("email"),
      ],
    }),
  },
  parameters: describe('\`Label\` renders plain text: a \`div\` at size \`"3"\`.'),
})`,...v.input.parameters?.docs?.source}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    uischema: ui({
      type: "VerticalLayout",
      elements: [
        {
          type: "Label",
          text: "Create your account",
          options: { size: "6", weight: "bold", as: "p" },
        },
        control("email"),
        {
          type: "Label",
          text: "We'll only use your email to send receipts and important account notices.",
          options: {
            size: "2",
            color: "text-clr-secondary",
            wrap: "pretty",
            as: "p",
          },
        },
        {
          type: "Label",
          text: "All fields are optional",
          options: {
            align: "center",
            color: "text-clr-secondary",
            props: { $transform: "uppercase" },
          },
        },
      ],
    }),
  },
  parameters: describe(
    "\`size\`, \`weight\`, \`color\`, \`align\`, \`wrap\` and \`as\` style the text; \`props\` passes anything else to \`Text\`."
  ),
})`,...y.input.parameters?.docs?.source}}}})))()}x();export{g as Card,_ as CardPanels,p as Group,m as GroupHeadingOptions,f as Horizontal,v as Label,y as LabelOptions,h as NestedGroups,d as Vertical,b as __namedExportsOrder};