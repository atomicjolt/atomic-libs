import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{f as n,lt as r,o as i}from"./iframe-D2iqttqn.js";import{n as a,t as o}from"./MaterialIcon.component-C8BI1JCr.js";import{n as s,t as c}from"./Flex.component-CpJCUSsA.js";import{n as l,t as u}from"./Button.component-B3twPqUc.js";import{t as d,u as f,v as p,w as m,y as h}from"./helpers-wzDJOMcT.js";var g=t({Border:()=>E,Content:()=>T,Disabled:()=>O,Error:()=>S,Ghost:()=>D,Inverted:()=>w,Link:()=>x,Loading:()=>A,LoadingComplete:()=>j,Primary:()=>y,Secondary:()=>b,Sizes:()=>k,Success:()=>C,WithIcon:()=>M,__namedExportsOrder:()=>N,default:()=>v}),_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{l(),m(),a(),s(),n(),_=r(),v={title:`Actions/Button`,component:u,parameters:{layout:`centered`,cssprops:{button:i}},argTypes:{...p,...h,...d,children:{...h.children,control:`text`,description:`Content of the button. Can also be a function that receives the button's render state.`},variant:{control:`select`,description:`Button variant controls the presentation of the button.`,options:[`primary`,`secondary`,`link`,`error`,`success`,`inverted`,`content`,`border`,`ghost`],table:{defaultValue:{summary:`"primary"`}}},size:{control:`select`,options:[`small`,`medium`,`large`,`full`,`auto`],description:"Width of the button. `auto` fits the content and `full` fills the container.",table:{defaultValue:{summary:`"auto"`}}},as:{control:`select`,options:[`button`,`a`],description:`The element to render the button as.`,table:{defaultValue:{summary:'"a" when `href` is set, otherwise "button"'}}},href:{control:`text`,description:"URL to link to. When set, the button renders as an `<a>` element."},slot:{control:`text`,description:"Slot name, used to pick up props from a parent component (for example `previous-month` inside a Calendar)."},isDisabled:{control:`boolean`,description:`If true, the button will not be clickable.`,table:{category:`State`}},isLoading:{...f.isLoading,description:`Shows a loading spinner in place of the content. The button stays pressable.`,table:{...f.isLoading?.table,defaultValue:{summary:`false`}}},loadingLabel:{...f.loadingLabel,description:"Label announced to screen readers while loading. Replaces the button's `aria-label` while `isLoading` is true."},loadingComplete:{control:`boolean`,description:"Transitions the loading spinner to a checkmark. Use with `isLoading`.",table:{category:`State`,defaultValue:{summary:`false`}}},type:{control:`select`,description:`The type of button.`,options:[`button`,`submit`,`reset`],table:{defaultValue:{summary:`"button"`}}},excludeFromTabOrder:{control:`boolean`,description:`If true, the button will be excluded from the tab order and will not be focusable via keyboard navigation.`}}},y={args:{children:`Primary`,variant:`primary`}},b={args:{...y.args,children:`Secondary`,variant:`secondary`}},x={args:{...y.args,children:`Link`,variant:`link`}},S={args:{...y.args,children:`Error`,variant:`error`}},C={args:{...y.args,children:`Success`,variant:`success`}},w={args:{...y.args,children:`Inverted`,variant:`inverted`}},T={args:{...y.args,children:`Content`,variant:`content`}},E={args:{...y.args,children:`Border`,variant:`border`}},D={args:{...y.args,children:`Ghost`,variant:`ghost`}},O={args:{...y.args,children:`Disabled`,isDisabled:!0}},k={render:e=>(0,_.jsxs)(c,{$gap:`8px`,$align:`center`,children:[(0,_.jsx)(u,{...e,size:`small`,children:`Small`}),(0,_.jsx)(u,{...e,size:`medium`,children:`Medium`}),(0,_.jsx)(u,{...e,size:`large`,children:`Large`})]}),args:{...y.args}},A={args:{...y.args,children:`Primary`,variant:`primary`,isLoading:!0,loadingLabel:`Now Loading`}},j={args:{...y.args,children:`Primary`,variant:`primary`,isLoading:!0,loadingLabel:`Now Loading`,loadingComplete:!0}},M={argTypes:{children:{control:!1}},args:{...y.args,children:[(0,_.jsx)(o,{icon:`add`},`add`),`Primary`],variant:`primary`}},N=[`Primary`,`Secondary`,`Link`,`Error`,`Success`,`Inverted`,`Content`,`Border`,`Ghost`,`Disabled`,`Sizes`,`Loading`,`LoadingComplete`,`WithIcon`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    children: "Primary",
    variant: "primary"
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    children: "Secondary",
    variant: "secondary"
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    children: "Link",
    variant: "link"
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    children: "Error",
    variant: "error"
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    children: "Success",
    variant: "success"
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    children: "Inverted",
    variant: "inverted"
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    children: "Content",
    variant: "content"
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    children: "Border",
    variant: "border"
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    children: "Ghost",
    variant: "ghost"
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    children: "Disabled",
    isDisabled: true
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: args => <Flex $gap="8px" $align="center">
      <Button {...args} size="small">
        Small
      </Button>
      <Button {...args} size="medium">
        Medium
      </Button>
      <Button {...args} size="large">
        Large
      </Button>
    </Flex>,
  args: {
    ...Primary.args
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    children: "Primary",
    variant: "primary",
    isLoading: true,
    loadingLabel: "Now Loading"
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    children: "Primary",
    variant: "primary",
    isLoading: true,
    loadingLabel: "Now Loading",
    loadingComplete: true
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  argTypes: {
    children: {
      control: false
    }
  },
  args: {
    ...Primary.args,
    children: [<MaterialIcon icon="add" key="add" />, "Primary"],
    variant: "primary"
  }
}`,...M.parameters?.docs?.source}}}})))()}export{P as n,v as r,g as t};