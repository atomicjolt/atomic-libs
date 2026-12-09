import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{Bt as n,Ct as r,S as i,Vt as a,g as o,n as s,r as c}from"./iframe-okUocIUP.js";import{n as l,t as u}from"./MaterialIcon.component-BvxIikYT.js";import{n as d,t as f}from"./Flex.component-2bqUr-Fe.js";import{n as p,t as m}from"./Button.component-Bt-tkC4C.js";import{C as h,_ as g,t as _,u as v,v as y}from"./helpers-BK-3Suyw.js";var b=t({Border:()=>M,Content:()=>j,Disabled:()=>P,Error:()=>O,Ghost:()=>N,Inverted:()=>A,Link:()=>D,Loading:()=>I,LoadingComplete:()=>L,Primary:()=>T,Secondary:()=>E,Sizes:()=>F,Success:()=>k,WithIcon:()=>R,__namedExportsOrder:()=>z,meta:()=>w}),x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z;function B(){return(B=e((()=>{n(),s(),p(),h(),l(),d(),i(),x=r(),a(),{expect:S,fn:C}=__STORYBOOK_MODULE_TEST__,w=c.meta({title:`Actions/Button`,excludeStories:[`meta`],component:m,parameters:{layout:`centered`,cssprops:{button:o}},argTypes:{...g,...y,..._,children:{...y.children,control:`text`,description:`Content of the button. Can also be a function that receives the button's render state.`},variant:{control:`select`,description:`Button variant controls the presentation of the button.`,options:[`primary`,`secondary`,`link`,`error`,`success`,`inverted`,`content`,`border`,`ghost`],table:{defaultValue:{summary:`"primary"`}}},size:{control:`select`,options:[`small`,`medium`,`large`,`full`,`auto`],description:"Width of the button. `auto` fits the content and `full` fills the container.",table:{defaultValue:{summary:`"auto"`}}},as:{control:`select`,options:[`button`,`a`],description:`The element to render the button as.`,table:{defaultValue:{summary:'"a" when `href` is set, otherwise "button"'}}},href:{control:`text`,description:"URL to link to. When set, the button renders as an `<a>` element."},slot:{control:`text`,description:"Slot name, used to pick up props from a parent component (for example `previous-month` inside a Calendar)."},isDisabled:{control:`boolean`,description:`If true, the button will not be clickable.`,table:{category:`State`}},isLoading:{...v.isLoading,description:`Shows a loading spinner in place of the content. The button stays pressable.`,table:{...v.isLoading?.table,defaultValue:{summary:`false`}}},loadingLabel:{...v.loadingLabel,description:"Label announced to screen readers while loading. Replaces the button's `aria-label` while `isLoading` is true."},loadingComplete:{control:`boolean`,description:"Transitions the loading spinner to a checkmark. Use with `isLoading`.",table:{category:`State`,defaultValue:{summary:`false`}}},type:{control:`select`,description:`The type of button.`,options:[`button`,`submit`,`reset`],table:{defaultValue:{summary:`"button"`}}},excludeFromTabOrder:{control:`boolean`,description:`If true, the button will be excluded from the tab order and will not be focusable via keyboard navigation.`}}}),T=w.story({args:{children:`Primary`,variant:`primary`,onPress:C()},play:async({canvas:e,userEvent:t,args:n})=>{await t.click(e.getByRole(`button`,{name:`Primary`})),await S(n.onPress).toHaveBeenCalled()}}),E=w.story({args:{...T.input.args,children:`Secondary`,variant:`secondary`}}),D=w.story({args:{...T.input.args,children:`Link`,variant:`link`}}),O=w.story({args:{...T.input.args,children:`Error`,variant:`error`}}),k=w.story({args:{...T.input.args,children:`Success`,variant:`success`}}),A=w.story({args:{...T.input.args,children:`Inverted`,variant:`inverted`}}),j=w.story({args:{...T.input.args,children:`Content`,variant:`content`}}),M=w.story({args:{...T.input.args,children:`Border`,variant:`border`}}),N=w.story({args:{...T.input.args,children:`Ghost`,variant:`ghost`}}),P=w.story({args:{...T.input.args,children:`Disabled`,isDisabled:!0}}),F=w.story({render:e=>(0,x.jsxs)(f,{$gap:`8px`,$align:`center`,children:[(0,x.jsx)(m,{...e,size:`small`,children:`Small`}),(0,x.jsx)(m,{...e,size:`medium`,children:`Medium`}),(0,x.jsx)(m,{...e,size:`large`,children:`Large`})]}),args:{...T.input.args}}),I=w.story({args:{...T.input.args,children:`Primary`,variant:`primary`,isLoading:!0,loadingLabel:`Now Loading`},play:async({canvas:e})=>{await S(e.getByRole(`button`,{name:`Now Loading`})).toBeInTheDocument(),await S(e.queryByRole(`progressbar`)).toBeNull()}}),L=w.story({args:{...T.input.args,children:`Primary`,variant:`primary`,isLoading:!0,loadingLabel:`Now Loading`,loadingComplete:!0}}),R=w.story({argTypes:{children:{control:!1}},render:e=>(0,x.jsxs)(m,{...e,children:[(0,x.jsx)(u,{icon:`add`}),`Primary`]}),args:{variant:`primary`}}),z=[`meta`,`Primary`,`Secondary`,`Link`,`Error`,`Success`,`Inverted`,`Content`,`Border`,`Ghost`,`Disabled`,`Sizes`,`Loading`,`LoadingComplete`,`WithIcon`],T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    children: "Primary",
    variant: "primary",
    onPress: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Primary" }));
    await expect(args.onPress).toHaveBeenCalled();
  },
})`,...T.input.parameters?.docs?.source}}},E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    children: "Secondary",
    variant: "secondary",
  },
})`,...E.input.parameters?.docs?.source}}},D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    children: "Link",
    variant: "link",
  },
})`,...D.input.parameters?.docs?.source}}},O.input.parameters={...O.input.parameters,docs:{...O.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    children: "Error",
    variant: "error",
  },
})`,...O.input.parameters?.docs?.source}}},k.input.parameters={...k.input.parameters,docs:{...k.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    children: "Success",
    variant: "success",
  },
})`,...k.input.parameters?.docs?.source}}},A.input.parameters={...A.input.parameters,docs:{...A.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    children: "Inverted",
    variant: "inverted",
  },
})`,...A.input.parameters?.docs?.source}}},j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    children: "Content",
    variant: "content",
  },
})`,...j.input.parameters?.docs?.source}}},M.input.parameters={...M.input.parameters,docs:{...M.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    children: "Border",
    variant: "border",
  },
})`,...M.input.parameters?.docs?.source}}},N.input.parameters={...N.input.parameters,docs:{...N.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    children: "Ghost",
    variant: "ghost",
  },
})`,...N.input.parameters?.docs?.source}}},P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    children: "Disabled",
    isDisabled: true,
  },
})`,...P.input.parameters?.docs?.source}}},F.input.parameters={...F.input.parameters,docs:{...F.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...F.input.parameters?.docs?.source}}},I.input.parameters={...I.input.parameters,docs:{...I.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    children: "Primary",
    variant: "primary",
    isLoading: true,
    loadingLabel: "Now Loading",
  },
  play: async ({ canvas }) => {
    // Named by loadingLabel; the spinner inside is decorative.
    await expect(
      canvas.getByRole("button", { name: "Now Loading" })
    ).toBeInTheDocument();
    await expect(canvas.queryByRole("progressbar")).toBeNull();
  },
})`,...I.input.parameters?.docs?.source}}},L.input.parameters={...L.input.parameters,docs:{...L.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    children: "Primary",
    variant: "primary",
    isLoading: true,
    loadingLabel: "Now Loading",
    loadingComplete: true,
  },
})`,...L.input.parameters?.docs?.source}}},R.input.parameters={...R.input.parameters,docs:{...R.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...R.input.parameters?.docs?.source}}}})))()}export{B as n,w as r,b as t};