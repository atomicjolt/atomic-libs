import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{f as t,g as n,lt as r}from"./iframe-CiBAhhf8.js";import{a as i,r as a,t as o}from"./Collection-lcynHRzc.js";import{n as s,t as c}from"./ListBox.component-CKIFVg78.js";import{b as l,f as u,p as d,t as f,w as p}from"./helpers-D6SWD13x.js";var m,h,g,_,v,y,b;function x(){return(x=e((()=>{p(),t(),s(),i(),m=r(),{fn:h}=__STORYBOOK_MODULE_TEST__,g={title:`Inputs/Selection/ListBox`,component:c,parameters:{cssprops:{listbox:n}},argTypes:{...d,...f,...l,size:{control:`select`,options:[`small`,`medium`,`large`,`auto`,`full`],description:`The size of the listbox`,table:{defaultValue:{summary:`"medium"`}}},label:{control:`text`,description:"Visible label rendered above the listbox. Without one, set `aria-label`."},children:{control:!1}}},_={args:{"aria-label":`Categories`,selectionMode:`single`,defaultSelectedKeys:[`news`],selectionBehavior:`toggle`,children:u,onSelectionChange:h()}},v={args:{..._.args,selectionMode:`multiple`,defaultSelectedKeys:[`news`,`gaming`]}},y={args:{..._.args,children:[...u,(0,m.jsxs)(a,{title:`Section Title`,children:[(0,m.jsx)(o,{id:4,children:`Option 4`}),(0,m.jsx)(o,{id:5,children:`Option 5`})]})]}},b=[`Primary`,`MultipleSelection`,`WithSections`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    "aria-label": "Categories",
    selectionMode: "single",
    defaultSelectedKeys: ["news"],
    selectionBehavior: "toggle",
    children: MultiSelectItemChildren,
    onSelectionChange: fn()
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    selectionMode: "multiple",
    defaultSelectedKeys: ["news", "gaming"]
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    children: [...MultiSelectItemChildren, <Section title="Section Title">
        <Item id={4}>Option 4</Item>
        <Item id={5}>Option 5</Item>
      </Section>]
  }
}`,...y.parameters?.docs?.source}}}})))()}x();export{v as MultipleSelection,_ as Primary,y as WithSections,b as __namedExportsOrder,g as default};