import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{dt as n,f as r,n as i,r as a,v as o}from"./iframe-Dr8HJHax.js";import{n as s,t as c}from"./MaterialIcon.component-Dc-ZhDQ9.js";import{n as l,t as u}from"./Flex.component-BCFKrwZe.js";import{n as d,t as f}from"./Button.component-e_FcEBtC.js";import{C as p,_ as m,t as h,u as g,v as _}from"./helpers-Bw3aO825.js";var v=t({Border:()=>O,Content:()=>D,Disabled:()=>A,Error:()=>w,Ghost:()=>k,Inverted:()=>E,Link:()=>C,Loading:()=>M,LoadingComplete:()=>N,Primary:()=>x,Secondary:()=>S,Sizes:()=>j,Success:()=>T,WithIcon:()=>P,__namedExportsOrder:()=>F,meta:()=>b}),y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{i(),d(),p(),s(),l(),o(),y=n(),b=a.meta({title:`Actions/Button`,excludeStories:[`meta`],component:f,parameters:{layout:`centered`,cssprops:{button:r}},argTypes:{...m,..._,...h,children:{..._.children,control:`text`,description:`Content of the button. Can also be a function that receives the button's render state.`},variant:{control:`select`,description:`Button variant controls the presentation of the button.`,options:[`primary`,`secondary`,`link`,`error`,`success`,`inverted`,`content`,`border`,`ghost`],table:{defaultValue:{summary:`"primary"`}}},size:{control:`select`,options:[`small`,`medium`,`large`,`full`,`auto`],description:"Width of the button. `auto` fits the content and `full` fills the container.",table:{defaultValue:{summary:`"auto"`}}},as:{control:`select`,options:[`button`,`a`],description:`The element to render the button as.`,table:{defaultValue:{summary:'"a" when `href` is set, otherwise "button"'}}},href:{control:`text`,description:"URL to link to. When set, the button renders as an `<a>` element."},slot:{control:`text`,description:"Slot name, used to pick up props from a parent component (for example `previous-month` inside a Calendar)."},isDisabled:{control:`boolean`,description:`If true, the button will not be clickable.`,table:{category:`State`}},isLoading:{...g.isLoading,description:`Shows a loading spinner in place of the content. The button stays pressable.`,table:{...g.isLoading?.table,defaultValue:{summary:`false`}}},loadingLabel:{...g.loadingLabel,description:"Label announced to screen readers while loading. Replaces the button's `aria-label` while `isLoading` is true."},loadingComplete:{control:`boolean`,description:"Transitions the loading spinner to a checkmark. Use with `isLoading`.",table:{category:`State`,defaultValue:{summary:`false`}}},type:{control:`select`,description:`The type of button.`,options:[`button`,`submit`,`reset`],table:{defaultValue:{summary:`"button"`}}},excludeFromTabOrder:{control:`boolean`,description:`If true, the button will be excluded from the tab order and will not be focusable via keyboard navigation.`}}}),x=b.story({args:{children:`Primary`,variant:`primary`}}),S=b.story({args:{...x.input.args,children:`Secondary`,variant:`secondary`}}),C=b.story({args:{...x.input.args,children:`Link`,variant:`link`}}),w=b.story({args:{...x.input.args,children:`Error`,variant:`error`}}),T=b.story({args:{...x.input.args,children:`Success`,variant:`success`}}),E=b.story({args:{...x.input.args,children:`Inverted`,variant:`inverted`}}),D=b.story({args:{...x.input.args,children:`Content`,variant:`content`}}),O=b.story({args:{...x.input.args,children:`Border`,variant:`border`}}),k=b.story({args:{...x.input.args,children:`Ghost`,variant:`ghost`}}),A=b.story({args:{...x.input.args,children:`Disabled`,isDisabled:!0}}),j=b.story({render:e=>(0,y.jsxs)(u,{$gap:`8px`,$align:`center`,children:[(0,y.jsx)(f,{...e,size:`small`,children:`Small`}),(0,y.jsx)(f,{...e,size:`medium`,children:`Medium`}),(0,y.jsx)(f,{...e,size:`large`,children:`Large`})]}),args:{...x.input.args}}),M=b.story({args:{...x.input.args,children:`Primary`,variant:`primary`,isLoading:!0,loadingLabel:`Now Loading`}}),N=b.story({args:{...x.input.args,children:`Primary`,variant:`primary`,isLoading:!0,loadingLabel:`Now Loading`,loadingComplete:!0}}),P=b.story({argTypes:{children:{control:!1}},render:e=>(0,y.jsxs)(f,{...e,children:[(0,y.jsx)(c,{icon:`add`}),`Primary`]}),args:{variant:`primary`}}),F=[`meta`,`Primary`,`Secondary`,`Link`,`Error`,`Success`,`Inverted`,`Content`,`Border`,`Ghost`,`Disabled`,`Sizes`,`Loading`,`LoadingComplete`,`WithIcon`],x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    children: "Primary",
    variant: "primary",
  },
})`,...x.input.parameters?.docs?.source}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    children: "Secondary",
    variant: "secondary",
  },
})`,...S.input.parameters?.docs?.source}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    children: "Link",
    variant: "link",
  },
})`,...C.input.parameters?.docs?.source}}},w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    children: "Error",
    variant: "error",
  },
})`,...w.input.parameters?.docs?.source}}},T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    children: "Success",
    variant: "success",
  },
})`,...T.input.parameters?.docs?.source}}},E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    children: "Inverted",
    variant: "inverted",
  },
})`,...E.input.parameters?.docs?.source}}},D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    children: "Content",
    variant: "content",
  },
})`,...D.input.parameters?.docs?.source}}},O.input.parameters={...O.input.parameters,docs:{...O.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    children: "Border",
    variant: "border",
  },
})`,...O.input.parameters?.docs?.source}}},k.input.parameters={...k.input.parameters,docs:{...k.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    children: "Ghost",
    variant: "ghost",
  },
})`,...k.input.parameters?.docs?.source}}},A.input.parameters={...A.input.parameters,docs:{...A.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    children: "Disabled",
    isDisabled: true,
  },
})`,...A.input.parameters?.docs?.source}}},j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <Flex $gap="8px" $align="center">
      <Button {...args} size="small">
        Small
      </Button>
      <Button {...args} size="medium">
        Medium
      </Button>
      <Button {...args} size="large">
        Large
      </Button>
    </Flex>
  ),
  args: {
    ...Primary.input.args,
  },
})`,...j.input.parameters?.docs?.source}}},M.input.parameters={...M.input.parameters,docs:{...M.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    children: "Primary",
    variant: "primary",
    isLoading: true,
    loadingLabel: "Now Loading",
  },
})`,...M.input.parameters?.docs?.source}}},N.input.parameters={...N.input.parameters,docs:{...N.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    children: "Primary",
    variant: "primary",
    isLoading: true,
    loadingLabel: "Now Loading",
    loadingComplete: true,
  },
})`,...N.input.parameters?.docs?.source}}},P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story({
  argTypes: {
    children: {
      control: false,
    },
  },
  render: (args) => (
    <Button {...args}>
      <MaterialIcon icon="add" />
      Primary
    </Button>
  ),
  args: {
    variant: "primary",
  },
})`,...P.input.parameters?.docs?.source}}}})))()}export{I as n,b as r,v as t};