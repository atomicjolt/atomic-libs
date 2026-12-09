import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Ct as t,n,r}from"./iframe-okUocIUP.js";import{i,r as a}from"./BaseButton-CZMmBWRD.js";import{n as o,t as s}from"./IconButton.component-BkEN-I6V.js";import{n as c,t as l}from"./Button.component-Bt-tkC4C.js";import{n as u,t as d}from"./Group.component-FvUtCqnc.js";import{a as f,t as p}from"./Collection-BKq7I9QH.js";import{n as m,t as h}from"./IconMenu.component-Cee8eOEf.js";import{C as g,l as _,o as v,u as y,v as b}from"./helpers-BK-3Suyw.js";function x(e){let{children:t,isMerged:n,className:r,id:i,as:o,style:s,"aria-label":c,"aria-labelledby":l,...u}=e,{buttonProps:f,groupProps:p}=S(u);return(0,C.jsx)(a.Provider,{value:f,children:(0,C.jsx)(d,{isMerged:n,className:r,id:i,as:o,style:s,"aria-label":c,"aria-labelledby":l,...p,children:t})})}function S(e){let t={},n={};for(let r in e)r&&typeof r==`string`&&(r.startsWith(`$`)?n[r]=e[r]:t[r]=e[r]);return{buttonProps:t,groupProps:n}}var C;function w(){return(w=e((()=>{u(),i(),C=t()})))()}var T,E,D,O,k,A;function j(){return(j=e((()=>{n(),w(),c(),o(),f(),m(),g(),T=t(),E=r.meta({title:`Actions/ButtonGroup`,component:x,parameters:{layout:`centered`},argTypes:{...b,..._,...v,...y,$direction:{...v.$direction,table:{...v.$direction?.table,defaultValue:{summary:`"row"`}}},isDisabled:{control:`boolean`,description:`Disables all of the buttons in the group. Can be overridden by the individual buttons.`,table:{category:`State`}},variant:{control:`select`,description:`Sets the variant for all of the buttons in the group. Can be overridden by the individual buttons.`,options:[`primary`,`secondary`,`link`,`error`,`success`,`inverted`,`content`,`border`,`ghost`]},isMerged:{control:`boolean`,description:`Visually joins the buttons into one control: removes the gap between them and the borders and corner radii where they meet.`},size:{control:`select`,options:[`small`,`medium`,`large`,`full`,`auto`],description:`Sets the size for all of the buttons in the group. Can be overridden by the individual buttons.`},isLoading:{control:`boolean`,description:`Puts all of the buttons in the group in their loading state. Can be overridden by the individual buttons.`,table:{category:`State`}},icon:{control:`text`,description:`Material icon passed down to each IconButton in the group. Can be overridden by the individual buttons.`},iconVariant:{control:`select`,options:[`default`,`outlined`,`round`,`sharp`,`two-tone`],description:`Material icon set passed down to each IconButton in the group. Can be overridden by the individual buttons.`}}}),D=E.story({render:e=>(0,T.jsxs)(x,{...e,children:[(0,T.jsx)(l,{children:`Primary`}),(0,T.jsx)(l,{children:`Secondary`})]}),args:{$gap:`5`}}),O=E.story({render:e=>(0,T.jsxs)(x,{...e,children:[(0,T.jsx)(l,{children:`Primary`}),(0,T.jsx)(l,{children:`Secondary`}),(0,T.jsx)(s,{icon:`add`})]}),args:{...D.input.args,variant:`border`,isMerged:!0}}),k=E.story({render:e=>(0,T.jsxs)(x,{...e,children:[(0,T.jsx)(l,{children:`New Item`}),(0,T.jsx)(l,{children:`Edit Item`}),(0,T.jsxs)(h,{icon:`delete`,children:[(0,T.jsx)(p,{children:`Soft Delete`}),(0,T.jsx)(p,{children:`Hard Delete`})]})]}),args:{...D.input.args,variant:`border`,isMerged:!0}}),A=[`Primary`,`MergedGroup`,`WithIconMenu`],D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <ButtonGroup {...args}>
      <Button>Primary</Button>
      <Button>Secondary</Button>
    </ButtonGroup>
  ),
  args: {
    $gap: "5",
  },
})`,...D.input.parameters?.docs?.source}}},O.input.parameters={...O.input.parameters,docs:{...O.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <ButtonGroup {...args}>
      <Button>Primary</Button>
      <Button>Secondary</Button>
      <IconButton icon="add" />
    </ButtonGroup>
  ),
  args: {
    ...Primary.input.args,
    variant: "border",
    isMerged: true,
  },
})`,...O.input.parameters?.docs?.source}}},k.input.parameters={...k.input.parameters,docs:{...k.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <ButtonGroup {...args}>
      <Button>New Item</Button>
      <Button>Edit Item</Button>
      <IconMenu icon="delete">
        <Item>Soft Delete</Item>
        <Item>Hard Delete</Item>
      </IconMenu>
    </ButtonGroup>
  ),
  args: {
    ...Primary.input.args,
    variant: "border",
    isMerged: true,
  },
})`,...k.input.parameters?.docs?.source}}}})))()}j();export{O as MergedGroup,D as Primary,k as WithIconMenu,A as __namedExportsOrder};