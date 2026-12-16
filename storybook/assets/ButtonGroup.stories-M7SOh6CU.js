import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{St as t,n,r}from"./iframe-DUNBFU4O.js";import{i,r as a}from"./BaseButton-BbqUU3tM.js";import{n as o,t as s}from"./IconButton.component-CK1ghdik.js";import{n as c,t as l}from"./Button.component-CFPVkTwx.js";import{n as u,t as d}from"./Group.component-D5NIBOgr.js";import{a as f,t as p}from"./Collection-CBcD_V8_.js";import{n as m,t as h}from"./IconMenu.component-CSsrF04R.js";import{a as g,f as _,i as v}from"./helpers-CEMSm09r.js";function y(e){let{children:t,isMerged:n,className:r,id:i,as:o,style:s,"aria-label":c,"aria-labelledby":l,...u}=e,{buttonProps:f,groupProps:p}=b(u);return(0,x.jsx)(a.Provider,{value:f,children:(0,x.jsx)(d,{isMerged:n,className:r,id:i,as:o,style:s,"aria-label":c,"aria-labelledby":l,...p,children:t})})}function b(e){let t={},n={};for(let r in e)r&&typeof r==`string`&&(r.startsWith(`$`)?n[r]=e[r]:t[r]=e[r]);return{buttonProps:t,groupProps:n}}var x;function S(){return(S=e((()=>{u(),i(),x=t()})))()}var C,w,T,E,D,O;function k(){return(k=e((()=>{n(),S(),c(),o(),f(),m(),_(),C=t(),w=r.meta({title:`Actions/ButtonGroup`,component:y,parameters:{layout:`centered`},argTypes:{...g,...v,$direction:{...v.$direction,table:{...v.$direction?.table,defaultValue:{summary:`"row"`}}},isDisabled:{control:`boolean`,description:`Disables all of the buttons in the group. Can be overridden by the individual buttons.`,table:{category:`State`}},variant:{control:`select`,description:`Sets the variant for all of the buttons in the group. Can be overridden by the individual buttons.`,options:[`primary`,`secondary`,`link`,`error`,`success`,`inverted`,`content`,`border`,`ghost`]},isMerged:{control:`boolean`,description:`Visually joins the buttons into one control: removes the gap between them and the borders and corner radii where they meet.`},size:{control:`select`,options:[`small`,`medium`,`large`,`full`,`auto`],description:`Sets the size for all of the buttons in the group. Can be overridden by the individual buttons.`},isLoading:{control:`boolean`,description:`Puts all of the buttons in the group in their loading state. Can be overridden by the individual buttons.`,table:{category:`State`}},icon:{control:`text`,description:`Material icon passed down to each IconButton in the group. Can be overridden by the individual buttons.`},iconVariant:{control:`select`,options:[`default`,`outlined`,`round`,`sharp`,`two-tone`],description:`Material icon set passed down to each IconButton in the group. Can be overridden by the individual buttons.`}}}),T=w.story({render:e=>(0,C.jsxs)(y,{...e,children:[(0,C.jsx)(l,{children:`Primary`}),(0,C.jsx)(l,{children:`Secondary`})]}),args:{$gap:`5`}}),E=w.story({render:e=>(0,C.jsxs)(y,{...e,children:[(0,C.jsx)(l,{children:`Primary`}),(0,C.jsx)(l,{children:`Secondary`}),(0,C.jsx)(s,{icon:`add`})]}),args:{...T.input.args,variant:`border`,isMerged:!0}}),D=w.story({render:e=>(0,C.jsxs)(y,{...e,children:[(0,C.jsx)(l,{children:`New Item`}),(0,C.jsx)(l,{children:`Edit Item`}),(0,C.jsxs)(h,{icon:`delete`,children:[(0,C.jsx)(p,{children:`Soft Delete`}),(0,C.jsx)(p,{children:`Hard Delete`})]})]}),args:{...T.input.args,variant:`border`,isMerged:!0}}),O=[`Primary`,`MergedGroup`,`WithIconMenu`],T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <ButtonGroup {...args}>
      <Button>Primary</Button>
      <Button>Secondary</Button>
    </ButtonGroup>
  ),
  args: {
    $gap: "5",
  },
})`,...T.input.parameters?.docs?.source}}},E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...E.input.parameters?.docs?.source}}},D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...D.input.parameters?.docs?.source}}}})))()}k();export{E as MergedGroup,T as Primary,D as WithIconMenu,O as __namedExportsOrder};