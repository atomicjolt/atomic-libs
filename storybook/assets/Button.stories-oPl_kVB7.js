import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{Bt as n,S as r,St as i,g as a,n as o,r as s,zt as c}from"./iframe-DXHPnTil.js";import{n as l,t as u}from"./MaterialIcon.component-B2n-4qQ7.js";import{n as d,t as f}from"./Flex.component-BMiGK84B.js";import{n as p,t as m}from"./Button.component-DewGRuew.js";var h=t({AsLink:()=>P,Border:()=>D,Content:()=>E,Disabled:()=>k,Error:()=>C,Ghost:()=>O,Inverted:()=>T,Link:()=>S,Loading:()=>j,LoadingComplete:()=>M,Primary:()=>b,Secondary:()=>x,Sizes:()=>A,Success:()=>w,WithIcon:()=>N,__namedExportsOrder:()=>F,meta:()=>y}),g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{c(),o(),p(),l(),d(),r(),g=i(),n(),{expect:_,fn:v}=__STORYBOOK_MODULE_TEST__,y=s.meta({title:`Actions/Button`,excludeStories:[`meta`],component:m,args:{onPress:v(),onPressStart:v(),onPressEnd:v(),onPressChange:v(),onPressUp:v()},parameters:{layout:`centered`,cssprops:{button:a}},argTypes:{children:{control:`text`,description:`Content of the button. Can also be a function that receives the button's render state.`},variant:{control:`select`,description:`Button variant controls the presentation of the button.`,options:[`primary`,`secondary`,`link`,`error`,`success`,`inverted`,`content`,`border`,`ghost`],table:{defaultValue:{summary:`"primary"`}}},size:{control:`select`,options:[`small`,`medium`,`large`,`full`,`auto`],description:"Width of the button. `auto` fits the content and `full` fills the container.",table:{defaultValue:{summary:`"auto"`}}},as:{control:`select`,options:[`button`,`a`],description:`The element to render the button as.`,table:{defaultValue:{summary:'"a" when `href` is set, otherwise "button"'}}},href:{control:`text`,description:"URL to link to. When set, the button renders as an `<a>` element."},target:{control:`select`,options:[`_blank`,`_self`,`_parent`,`_top`],description:"Where to open `href`, e.g. `_blank` for a new tab. Only applies when the button renders as a link."},rel:{control:`text`,description:"Relationship of the linked URL, e.g. `noopener noreferrer` for an external page opened in a new tab. Only applies when the button renders as a link."},slot:{control:`text`,description:"Slot name, used to pick up props from a parent component (for example `previous-month` inside a Calendar)."},isDisabled:{control:`boolean`,description:`If true, the button will not be clickable.`,table:{category:`State`}},isLoading:{description:`Shows a loading spinner in place of the content. The button stays pressable.`,table:{defaultValue:{summary:`false`}}},loadingLabel:{description:"Label announced to screen readers while loading. Replaces the button's `aria-label` while `isLoading` is true."},loadingComplete:{control:`boolean`,description:"Transitions the loading spinner to a checkmark. Use with `isLoading`.",table:{category:`State`,defaultValue:{summary:`false`}}},type:{control:`select`,description:`The type of button.`,options:[`button`,`submit`,`reset`],table:{defaultValue:{summary:`"button"`}}},excludeFromTabOrder:{control:`boolean`,description:`If true, the button will be excluded from the tab order and will not be focusable via keyboard navigation.`}}}),b=y.story({args:{children:`Primary`,variant:`primary`,onPress:v()},play:async({canvas:e,userEvent:t,args:n})=>{await t.click(e.getByRole(`button`,{name:`Primary`})),await _(n.onPress).toHaveBeenCalled()}}),x=y.story({args:{...b.input.args,children:`Secondary`,variant:`secondary`}}),S=y.story({args:{...b.input.args,children:`Link`,variant:`link`}}),C=y.story({args:{...b.input.args,children:`Error`,variant:`error`}}),w=y.story({args:{...b.input.args,children:`Success`,variant:`success`}}),T=y.story({args:{...b.input.args,children:`Inverted`,variant:`inverted`}}),E=y.story({args:{...b.input.args,children:`Content`,variant:`content`}}),D=y.story({args:{...b.input.args,children:`Border`,variant:`border`}}),O=y.story({args:{...b.input.args,children:`Ghost`,variant:`ghost`}}),k=y.story({args:{...b.input.args,children:`Disabled`,isDisabled:!0}}),A=y.story({render:e=>(0,g.jsxs)(f,{$gap:`8px`,$align:`center`,children:[(0,g.jsx)(m,{...e,size:`small`,children:`Small`}),(0,g.jsx)(m,{...e,size:`medium`,children:`Medium`}),(0,g.jsx)(m,{...e,size:`large`,children:`Large`})]}),args:{...b.input.args}}),j=y.story({args:{...b.input.args,children:`Primary`,variant:`primary`,isLoading:!0,loadingLabel:`Now Loading`},play:async({canvas:e})=>{await _(e.getByRole(`button`,{name:`Now Loading`})).toBeInTheDocument(),await _(e.queryByRole(`progressbar`)).toBeNull()}}),M=y.story({args:{...b.input.args,children:`Primary`,variant:`primary`,isLoading:!0,loadingLabel:`Now Loading`,loadingComplete:!0}}),N=y.story({argTypes:{children:{control:!1}},render:e=>(0,g.jsxs)(m,{...e,children:[(0,g.jsx)(u,{icon:`add`}),`Primary`]}),args:{variant:`primary`}}),P=y.story({args:{children:`Visit Atomic Jolt`,variant:`primary`,href:`https://www.atomicjolt.com`,target:`_blank`,rel:`noopener noreferrer`},play:async({canvas:e})=>{let t=e.getByRole(`link`,{name:`Visit Atomic Jolt`});await _(t).toHaveAttribute(`href`,`https://www.atomicjolt.com`),await _(t).toHaveAttribute(`target`,`_blank`),await _(t).toHaveAttribute(`rel`,`noopener noreferrer`)}}),F=[`meta`,`Primary`,`Secondary`,`Link`,`Error`,`Success`,`Inverted`,`Content`,`Border`,`Ghost`,`Disabled`,`Sizes`,`Loading`,`LoadingComplete`,`WithIcon`,`AsLink`],b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    children: "Primary",
    variant: "primary",
    onPress: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Primary" }));
    await expect(args.onPress).toHaveBeenCalled();
  },
})`,...b.input.parameters?.docs?.source}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    children: "Secondary",
    variant: "secondary",
  },
})`,...x.input.parameters?.docs?.source}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    children: "Link",
    variant: "link",
  },
})`,...S.input.parameters?.docs?.source}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    children: "Error",
    variant: "error",
  },
})`,...C.input.parameters?.docs?.source}}},w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    children: "Success",
    variant: "success",
  },
})`,...w.input.parameters?.docs?.source}}},T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    children: "Inverted",
    variant: "inverted",
  },
})`,...T.input.parameters?.docs?.source}}},E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    children: "Content",
    variant: "content",
  },
})`,...E.input.parameters?.docs?.source}}},D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    children: "Border",
    variant: "border",
  },
})`,...D.input.parameters?.docs?.source}}},O.input.parameters={...O.input.parameters,docs:{...O.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    children: "Ghost",
    variant: "ghost",
  },
})`,...O.input.parameters?.docs?.source}}},k.input.parameters={...k.input.parameters,docs:{...k.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    children: "Disabled",
    isDisabled: true,
  },
})`,...k.input.parameters?.docs?.source}}},A.input.parameters={...A.input.parameters,docs:{...A.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...A.input.parameters?.docs?.source}}},j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...j.input.parameters?.docs?.source}}},M.input.parameters={...M.input.parameters,docs:{...M.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    children: "Primary",
    variant: "primary",
    isLoading: true,
    loadingLabel: "Now Loading",
    loadingComplete: true,
  },
})`,...M.input.parameters?.docs?.source}}},N.input.parameters={...N.input.parameters,docs:{...N.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...N.input.parameters?.docs?.source}}},P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    children: "Visit Atomic Jolt",
    variant: "primary",
    href: "https://www.atomicjolt.com",
    target: "_blank",
    rel: "noopener noreferrer",
  },
  play: async ({ canvas }) => {
    const link = canvas.getByRole("link", { name: "Visit Atomic Jolt" });
    await expect(link).toHaveAttribute("href", "https://www.atomicjolt.com");
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
  },
})`,...P.input.parameters?.docs?.source},description:{story:'With `href`, the button renders as an `<a>` element. `target="_blank"`\nopens the URL in a new tab.',...P.input.parameters?.docs?.description}}}})))()}export{I as n,y as r,h as t};