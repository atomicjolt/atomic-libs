import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{a as t,i as n,n as r,r as i,t as a}from"./JsonFormsStory-WJU3ceN5.js";var o,s,c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{n(),o={title:`Layouts`,component:r,argTypes:t,args:{schema:{type:`object`,properties:{first:{type:`string`,title:`First name`},last:{type:`string`,title:`Last name`},email:{type:`string`,title:`Email`},street:{type:`string`,title:`Street`},city:{type:`string`,title:`City`}}},showData:!1},parameters:{docs:{page:a,description:{component:`Layouts arrange other UI schema elements. The defaults are deliberately plain; apps can register their own layout renderers at a higher rank ([Customizing](https://atomicjolt.github.io/atomic-libs/jsonforms/Customizing)).`}}}},s=e=>e,c=e=>({docs:{description:{story:e}}}),l={args:{uischema:s({type:`VerticalLayout`,elements:[i(`first`),i(`last`),i(`email`)]})},parameters:c("`VerticalLayout` stacks its elements. Each field fills the layout's width.")},u={args:{uischema:s({type:`HorizontalLayout`,elements:[i(`first`),i(`last`)]})},parameters:c("`HorizontalLayout` puts its elements side by side at equal widths. Each field fills its column.")},d={args:{uischema:s({type:`Group`,label:`Contact`,elements:[i(`first`),i(`email`)]})},parameters:c('`Group` shows its `label` as a heading: an `h2` at size `"5"` by default.')},f={args:{uischema:s({type:`Group`,label:`Contact`,options:{headingLevel:`h3`,headingSize:`7`},elements:[i(`first`),i(`email`)]})},parameters:c('`options.headingLevel` (`"h1"`–`"h6"`) sets the heading element and `options.headingSize` (a scale step) its size.')},p={args:{uischema:s({type:`Group`,label:`Profile`,elements:[{type:`Group`,label:`Name`,options:{headingLevel:`h3`,headingSize:`4`},elements:[{type:`HorizontalLayout`,elements:[i(`first`),i(`last`)]}]},{type:`Group`,label:`Address`,options:{headingLevel:`h3`,headingSize:`4`},elements:[i(`street`),i(`city`)]}]})},parameters:c("Step `headingLevel` and `headingSize` down for nested groups.")},m={args:{uischema:s({type:`Card`,label:`Contact`,elements:[{type:`HorizontalLayout`,elements:[i(`first`),i(`last`)]},i(`email`)]})},parameters:c("`Card` renders an atomic-elements Card. Its `label` is a heading styled like `Card.Title`, with the same heading options as Group.")},h={args:{uischema:s({type:`Card`,label:`Profile`,options:{panels:`columns`},elements:[{type:`VerticalLayout`,elements:[{type:`Label`,text:`Name`,options:{weight:`bold`}},i(`first`),i(`last`)]},{type:`VerticalLayout`,elements:[{type:`Label`,text:`Address`,options:{weight:`bold`}},i(`street`),i(`city`)]}]})},parameters:c('`options.panels`: `"single"` (default) puts every element in one panel; `"stack"` and `"columns"` give each element its own panel.')},g={args:{uischema:s({type:`VerticalLayout`,elements:[{type:`Label`,text:`Tell us how to reach you. We never share your email.`},i(`email`)]})},parameters:c('`Label` renders plain text: a `div` at size `"3"`.')},_={args:{uischema:s({type:`VerticalLayout`,elements:[{type:`Label`,text:`Create your account`,options:{size:`6`,weight:`bold`,as:`p`}},i(`email`),{type:`Label`,text:`We'll only use your email to send receipts and important account notices.`,options:{size:`2`,color:`text-clr-secondary`,wrap:`pretty`,as:`p`}},{type:`Label`,text:`All fields are optional`,options:{align:`center`,color:`text-clr-secondary`,props:{$transform:`uppercase`}}}]})},parameters:c("`size`, `weight`, `color`, `align`, `wrap` and `as` style the text; `props` passes anything else to `Text`.")},v=[`Vertical`,`Horizontal`,`Group`,`GroupHeadingOptions`,`NestedGroups`,`Card`,`CardPanels`,`Label`,`LabelOptions`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    uischema: ui({
      type: "VerticalLayout",
      elements: [control("first"), control("last"), control("email")]
    })
  },
  parameters: describe("\`VerticalLayout\` stacks its elements. Each field fills the layout's width.")
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    uischema: ui({
      type: "HorizontalLayout",
      elements: [control("first"), control("last")]
    })
  },
  parameters: describe("\`HorizontalLayout\` puts its elements side by side at equal widths. Each field fills its column.")
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    uischema: ui({
      type: "Group",
      label: "Contact",
      elements: [control("first"), control("email")]
    })
  },
  parameters: describe("\`Group\` shows its \`label\` as a heading: an \`h2\` at size \`\\"5\\"\` by default.")
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    uischema: ui({
      type: "Group",
      label: "Contact",
      options: {
        headingLevel: "h3",
        headingSize: "7"
      },
      elements: [control("first"), control("email")]
    })
  },
  parameters: describe("\`options.headingLevel\` (\`\\"h1\\"\`–\`\\"h6\\"\`) sets the heading element and \`options.headingSize\` (a scale step) its size.")
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    uischema: ui({
      type: "Group",
      label: "Profile",
      elements: [{
        type: "Group",
        label: "Name",
        options: {
          headingLevel: "h3",
          headingSize: "4"
        },
        elements: [{
          type: "HorizontalLayout",
          elements: [control("first"), control("last")]
        }]
      }, {
        type: "Group",
        label: "Address",
        options: {
          headingLevel: "h3",
          headingSize: "4"
        },
        elements: [control("street"), control("city")]
      }]
    })
  },
  parameters: describe("Step \`headingLevel\` and \`headingSize\` down for nested groups.")
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    uischema: ui({
      type: "Card",
      label: "Contact",
      elements: [{
        type: "HorizontalLayout",
        elements: [control("first"), control("last")]
      }, control("email")]
    })
  },
  parameters: describe("\`Card\` renders an atomic-elements Card. Its \`label\` is a heading styled like \`Card.Title\`, with the same heading options as Group.")
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    uischema: ui({
      type: "Card",
      label: "Profile",
      options: {
        panels: "columns"
      },
      elements: [{
        type: "VerticalLayout",
        elements: [{
          type: "Label",
          text: "Name",
          options: {
            weight: "bold"
          }
        }, control("first"), control("last")]
      }, {
        type: "VerticalLayout",
        elements: [{
          type: "Label",
          text: "Address",
          options: {
            weight: "bold"
          }
        }, control("street"), control("city")]
      }]
    })
  },
  parameters: describe("\`options.panels\`: \`\\"single\\"\` (default) puts every element in one panel; \`\\"stack\\"\` and \`\\"columns\\"\` give each element its own panel.")
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    uischema: ui({
      type: "VerticalLayout",
      elements: [{
        type: "Label",
        text: "Tell us how to reach you. We never share your email."
      }, control("email")]
    })
  },
  parameters: describe("\`Label\` renders plain text: a \`div\` at size \`\\"3\\"\`.")
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    uischema: ui({
      type: "VerticalLayout",
      elements: [{
        type: "Label",
        text: "Create your account",
        options: {
          size: "6",
          weight: "bold",
          as: "p"
        }
      }, control("email"), {
        type: "Label",
        text: "We'll only use your email to send receipts and important account notices.",
        options: {
          size: "2",
          color: "text-clr-secondary",
          wrap: "pretty",
          as: "p"
        }
      }, {
        type: "Label",
        text: "All fields are optional",
        options: {
          align: "center",
          color: "text-clr-secondary",
          props: {
            $transform: "uppercase"
          }
        }
      }]
    })
  },
  parameters: describe("\`size\`, \`weight\`, \`color\`, \`align\`, \`wrap\` and \`as\` style the text; \`props\` passes anything else to \`Text\`.")
}`,..._.parameters?.docs?.source}}}})))()}y();export{m as Card,h as CardPanels,d as Group,f as GroupHeadingOptions,u as Horizontal,g as Label,_ as LabelOptions,p as NestedGroups,l as Vertical,v as __namedExportsOrder,o as default};