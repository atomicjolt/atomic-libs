import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{B as n,Bt as r,Ct as i,H as a,U as o,V as s,Vt as c,f as l,n as u,p as d,r as f,z as p,zt as m}from"./iframe-FIEQ12dw.js";import{n as h,t as g}from"./Flex.component-DjRwL3vi.js";import{n as _,t as v}from"./Button.component-y9hDaYas.js";import{n as y,t as b}from"./Heading.component-BgI3a_rc.js";import{n as x,t as S}from"./View.component-DRsbpscw.js";import{n as C,t as w}from"./Text.component-BMqhL-SI.js";import{n as T,t as E}from"./Grid.component-n-ihsibr.js";import{i as D,n as O,r as k,t as A}from"./schemeStyle-Bm7fpIQ7.js";function j(e,t){return t===0?{}:Object.fromEntries(Object.entries(a).filter(([t,n])=>t.startsWith(e)&&!n.includes(` 0%,`)).map(([e,n])=>{let[,r,i,a]=n.match(U);return[e,`hsl(${((Number(r)+t)%360+360)%360}, ${i}, ${a})`]}))}function M(e){let t={...j(`primary`,e.primaryHue-B),...j(`neutral`,e.neutralHue-V)};if(e.radius!==H&&(t.radius=`${e.radius}px`),z[e.font]!==z.Lato&&(t[`font-family`]=z[e.font]),e.spacingScale!==1)for(let[r,i]of Object.entries(n)){let n=parseFloat(i);n&&(t[r]=`${Math.round(n*e.spacingScale)}px`)}return t}function N(e){let t=Object.entries(e).map(([e,t])=>`    ${JSON.stringify(e)}: ${JSON.stringify(t)},`);return[`import { createTheme, defaultTheme } from "@atomicjolt/atomic-elements";`,``,`export const theme = createTheme({`,`  base: defaultTheme,`,t.length?`  variables: {\n${t.join(`
`)}\n  },`:`  // Change a control to see its tokens here.`,`});`].join(`
`)}function P({code:e}){let[t,n]=(0,I.useState)(!1);return(0,L.jsxs)(g,{$direction:`column`,$gap:`3`,children:[(0,L.jsxs)(g,{$align:`center`,$justify:`space-between`,children:[(0,L.jsx)(b,{as:`h2`,$size:`4`,children:`Your theme`}),(0,L.jsx)(v,{variant:`border`,onPress:()=>{navigator.clipboard?.writeText(e).catch(()=>{}),n(!0),setTimeout(()=>n(!1),1500)},children:t?`Copied`:`Copy code`})]}),(0,L.jsxs)(w,{$size:`2`,$color:`text-clr-secondary`,children:[`Pass it to `,(0,L.jsx)(`code`,{children:`ElementsProvider`}),`:`,` `,(0,L.jsx)(`code`,{children:`<ElementsProvider theme={theme}>`}),`. The palette overrides apply to light and dark, so both schemes follow.`]}),(0,L.jsx)(`pre`,{"data-testid":`theme-code`,style:{margin:0,padding:`var(--space-4)`,overflow:`auto`,background:`var(--background-clr-subtle)`,border:`var(--border)`,borderRadius:`var(--radius)`,fontSize:`var(--font-size-1)`,lineHeight:`var(--line-height-1)`,fontFamily:`ui-monospace, monospace`},children:e})]})}function F({args:e,scheme:t}){let n=(0,I.useMemo)(()=>M(e),[e]),r=(0,I.useMemo)(()=>o({base:l,variables:n}),[n]);return(0,L.jsx)(S,{$p:`5`,style:O(r,t),children:(0,L.jsxs)(E,{$columns:`repeat(auto-fit, minmax(360px, 1fr))`,$gap:`6`,$align:`start`,children:[(0,L.jsx)(k,{}),(0,L.jsx)(P,{code:N(n)})]})})}var I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{r(),I=t(m(),1),u(),d(),s(),p(),_(),h(),T(),y(),C(),x(),D(),A(),L=i(),c(),{expect:R}=__STORYBOOK_MODULE_TEST__,z={Lato:`"Lato", sans-serif`,"System UI":`system-ui, sans-serif`,Rounded:`ui-rounded, "Arial Rounded MT Bold", sans-serif`,Georgia:`Georgia, serif`,Monospace:`ui-monospace, monospace`},B=189,V=220,H=5,U=/^hsl\((\d+), (\d+%), (\d+%)\)$/,W=f.meta({title:`Theming/Theme Playground`,parameters:{layout:`fullscreen`,docs:{description:{component:"Try out a theme: change the controls and the sample screen updates, with the `createTheme` code for it to copy. The accent and gray controls rotate the hue of the whole `primary` and `neutral` palette scales, so every semantic color built on them (buttons, links, focus rings, info banners, surfaces) follows, in both color schemes. Use the **Color scheme** toolbar button to check dark."}}},argTypes:{primaryHue:{name:`Accent hue`,control:{type:`range`,min:0,max:359,step:1}},neutralHue:{name:`Gray hue`,control:{type:`range`,min:0,max:359,step:1}},radius:{name:`Corner radius`,control:{type:`range`,min:0,max:24,step:1}},font:{name:`Font`,control:`select`,options:Object.keys(z)},spacingScale:{name:`Spacing scale`,control:{type:`range`,min:.75,max:1.5,step:.05}}},args:{primaryHue:B,neutralHue:V,radius:H,font:`Lato`,spacingScale:1},render:(e,t)=>(0,L.jsx)(F,{args:e,scheme:t.globals.colorScheme??`light`})}),G=W.story({play:async({canvas:e})=>{await R(e.getByTestId(`theme-code`)).toHaveTextContent(`Change a control`)}}),K=W.story({args:{primaryHue:215,neutralHue:215,radius:2,font:`System UI`},play:async({canvas:e})=>{let t=e.getByTestId(`theme-code`);await R(t).toHaveTextContent(`"primary500": "hsl(215, 94%, 43%)"`),await R(t).toHaveTextContent(`"radius": "2px"`),await R(t).toHaveTextContent(`"font-family": "system-ui, sans-serif"`)}}),q=W.story({args:{primaryHue:320,neutralHue:300,radius:16,font:`Rounded`,spacingScale:1.15},play:async({canvas:e})=>{let t=e.getByTestId(`theme-code`);await R(t).toHaveTextContent(`"primary500": "hsl(320, 94%, 43%)"`),await R(t).toHaveTextContent(`"radius": "16px"`),await R(t).toHaveTextContent(`"space-4": "18px"`)}}),J=W.story({args:{primaryHue:355,neutralHue:35,radius:0,font:`Georgia`,spacingScale:1.25},play:async({canvas:e})=>{let t=e.getByTestId(`theme-code`);await R(t).toHaveTextContent(`"neutral900": "hsl(36, 39%, 11%)"`),await R(t).not.toHaveTextContent(`"neutral50"`),await R(t).toHaveTextContent(`"radius": "0px"`),await R(t).toHaveTextContent(`"font-family": "Georgia, serif"`),await R(t).toHaveTextContent(`"space-4": "20px"`)}}),Y=W.story({args:{primaryHue:140,neutralHue:90,radius:6},play:async({canvas:e})=>{let t=e.getByTestId(`theme-code`);await R(t).toHaveTextContent(`"primary500": "hsl(140, 94%, 43%)"`),await R(t).toHaveTextContent(`"neutral900": "hsl(91, 39%, 11%)"`)}}),X=W.story({args:{primaryHue:160,radius:0,font:`Monospace`,spacingScale:.85},play:async({canvas:e})=>{let t=e.getByTestId(`theme-code`);await R(t).toHaveTextContent(`"font-family": "ui-monospace, monospace"`),await R(t).toHaveTextContent(`"space-4": "14px"`)}}),Z=W.story({args:{primaryHue:25,neutralHue:20,radius:10},play:async({canvas:e})=>{let t=e.getByTestId(`theme-code`);await R(t).toHaveTextContent(`"primary500": "hsl(25, 94%, 43%)"`),await R(t).toHaveTextContent(`"radius": "10px"`)}}),Q=[`Default`,`Corporate`,`Bubbly`,`Editorial`,`Nature`,`Terminal`,`Sunset`],G.input.parameters={...G.input.parameters,docs:{...G.input.parameters?.docs,source:{originalSource:`meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId("theme-code")).toHaveTextContent(
      "Change a control"
    );
  },
})`,...G.input.parameters?.docs?.source},description:{story:`The default theme: change a control to start.`,...G.input.parameters?.docs?.description}}},K.input.parameters={...K.input.parameters,docs:{...K.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { primaryHue: 215, neutralHue: 215, radius: 2, font: "System UI" },
  play: async ({ canvas }) => {
    const code = canvas.getByTestId("theme-code");
    await expect(code).toHaveTextContent('"primary500": "hsl(215, 94%, 43%)"');
    await expect(code).toHaveTextContent('"radius": "2px"');
    await expect(code).toHaveTextContent(
      '"font-family": "system-ui, sans-serif"'
    );
  },
})`,...K.input.parameters?.docs?.source},description:{story:`Navy accent, cool grays, square-ish corners and the system font: quiet
and businesslike.`,...K.input.parameters?.docs?.description}}},q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    primaryHue: 320,
    neutralHue: 300,
    radius: 16,
    font: "Rounded",
    spacingScale: 1.15,
  },
  play: async ({ canvas }) => {
    const code = canvas.getByTestId("theme-code");
    await expect(code).toHaveTextContent('"primary500": "hsl(320, 94%, 43%)"');
    await expect(code).toHaveTextContent('"radius": "16px"');
    await expect(code).toHaveTextContent('"space-4": "18px"');
  },
})`,...q.input.parameters?.docs?.source},description:{story:`Pink accent, very round corners, a rounded font and roomy spacing.`,...q.input.parameters?.docs?.description}}},J.input.parameters={...J.input.parameters,docs:{...J.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    primaryHue: 355,
    neutralHue: 35,
    radius: 0,
    font: "Georgia",
    spacingScale: 1.25,
  },
  play: async ({ canvas }) => {
    const code = canvas.getByTestId("theme-code");
    await expect(code).toHaveTextContent('"neutral900": "hsl(36, 39%, 11%)"');
    await expect(code).not.toHaveTextContent('"neutral50"');
    await expect(code).toHaveTextContent('"radius": "0px"');
    await expect(code).toHaveTextContent('"font-family": "Georgia, serif"');
    await expect(code).toHaveTextContent('"space-4": "20px"');
  },
})`,...J.input.parameters?.docs?.source},description:{story:`Deep red accent, warm paper grays, a serif font, square corners and
generous spacing, like a magazine. A red accent sits close to the error
color, so buttons and errors look alike: fine for a demo, worth a second
thought in an app.`,...J.input.parameters?.docs?.description}}},Y.input.parameters={...Y.input.parameters,docs:{...Y.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { primaryHue: 140, neutralHue: 90, radius: 6 },
  play: async ({ canvas }) => {
    const code = canvas.getByTestId("theme-code");
    await expect(code).toHaveTextContent('"primary500": "hsl(140, 94%, 43%)"');
    await expect(code).toHaveTextContent('"neutral900": "hsl(91, 39%, 11%)"');
  },
})`,...Y.input.parameters?.docs?.source},description:{story:`Green accent with olive-tinted grays.`,...Y.input.parameters?.docs?.description}}},X.input.parameters={...X.input.parameters,docs:{...X.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { primaryHue: 160, radius: 0, font: "Monospace", spacingScale: 0.85 },
  play: async ({ canvas }) => {
    const code = canvas.getByTestId("theme-code");
    await expect(code).toHaveTextContent(
      '"font-family": "ui-monospace, monospace"'
    );
    await expect(code).toHaveTextContent('"space-4": "14px"');
  },
})`,...X.input.parameters?.docs?.source},description:{story:`Mint accent, a monospace font, no rounding and tight spacing, like a
developer tool. Try it in dark.`,...X.input.parameters?.docs?.description}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
  args: { primaryHue: 25, neutralHue: 20, radius: 10 },
  play: async ({ canvas }) => {
    const code = canvas.getByTestId("theme-code");
    await expect(code).toHaveTextContent('"primary500": "hsl(25, 94%, 43%)"');
    await expect(code).toHaveTextContent('"radius": "10px"');
  },
})`,...Z.input.parameters?.docs?.source},description:{story:`Orange accent with warm grays and soft corners.`,...Z.input.parameters?.docs?.description}}}})))()}$();export{q as Bubbly,K as Corporate,G as Default,J as Editorial,Y as Nature,Z as Sunset,X as Terminal,Q as __namedExportsOrder};