import{n as e,r as t}from"./rolldown-runtime-DUjHZjTj.js";import{Bt as n,Ct as r,Vt as i,f as a,n as o,p as s,r as c,zt as l}from"./iframe-ByPTNf3W.js";import{n as u,t as d}from"./Flex.component-DUWR2RPs.js";import{n as f,t as p}from"./Heading.component-BwtQnRfH.js";import{n as m,t as h}from"./View.component-I3b4AwHK.js";import{n as g,t as _}from"./Grid.component-BBLmB6Ma.js";import{i as v,n as y,r as b,t as x}from"./schemeStyle-DLJy6p8J.js";var S=t({SideBySide:()=>D,__namedExportsOrder:()=>O});function C({scheme:e}){return(0,w.jsx)(h,{$p:`5`,style:y(a,e),"data-testid":`${e}-panel`,children:(0,w.jsxs)(d,{$direction:`column`,$gap:`4`,children:[(0,w.jsx)(p,{as:`h2`,$size:`2`,$transform:`uppercase`,$color:`text-clr-secondary`,children:e}),(0,w.jsx)(b,{})]})})}var w,T,E,D,O;function k(){return(k=e((()=>{n(),l(),o(),s(),u(),g(),f(),m(),v(),x(),w=r(),i(),{expect:T}=__STORYBOOK_MODULE_TEST__,E=c.meta({title:`Theming/Light & Dark`,tags:[`!autodocs`,`!dev`,`!manifest`],parameters:{layout:`fullscreen`}}),D=E.story({render:()=>(0,w.jsxs)(_,{$columns:`repeat(auto-fit, minmax(420px, 1fr))`,children:[(0,w.jsx)(C,{scheme:`light`}),(0,w.jsx)(C,{scheme:`dark`})]}),play:async({canvas:e})=>{let t=e.getByTestId(`light-panel`),n=e.getByTestId(`dark-panel`);await T(getComputedStyle(t).colorScheme).toBe(`light`),await T(getComputedStyle(n).colorScheme).toBe(`dark`),await T(getComputedStyle(t).backgroundColor).not.toBe(getComputedStyle(n).backgroundColor)}}),O=[`SideBySide`],D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
  render: () => (
    <Grid $columns="repeat(auto-fit, minmax(420px, 1fr))">
      <SchemePanel scheme="light" />
      <SchemePanel scheme="dark" />
    </Grid>
  ),
  play: async ({ canvas }) => {
    const light = canvas.getByTestId("light-panel");
    const dark = canvas.getByTestId("dark-panel");
    // Each panel resolves the tokens for its own scheme, whatever the
    // toolbar is set to.
    await expect(getComputedStyle(light).colorScheme).toBe("light");
    await expect(getComputedStyle(dark).colorScheme).toBe("dark");
    await expect(getComputedStyle(light).backgroundColor).not.toBe(
      getComputedStyle(dark).backgroundColor
    );
  },
})`,...D.input.parameters?.docs?.source},description:{story:`The same screen in the light and dark color schemes, side by side
(stacked on narrow screens), to review dark mode without switching the
toolbar back and forth.`,...D.input.parameters?.docs?.description}}}})))()}export{D as n,k as r,S as t};