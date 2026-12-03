import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Dt as t,dt as n,n as r,r as i}from"./iframe-C6lAKzM7.js";import{n as a,t as o}from"./Button.component-BGBG2Jmo.js";import{n as s,t as c}from"./Modal.component-DCmze4ez.js";import{n as l,t as u}from"./Text.component-BH66g-zf.js";import{C as d,m as f,y as p}from"./helpers-CFTmSY9M.js";function m(e){let{title:t,children:n,confirmText:r,rejectText:i=`Cancel`,onConfirm:a,onReject:s,...l}=e;return(0,h.jsx)(c,{$width:`400px`,...l,children:e=>(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(c.Header,{children:(0,h.jsx)(c.Title,{children:t})}),(0,h.jsx)(c.Body,{children:(0,h.jsx)(u,{$size:`3`,children:n})}),(0,h.jsxs)(c.Footer,{children:[(0,h.jsx)(o,{variant:`secondary`,onPress:()=>{s?.(),e()},children:i}),(0,h.jsx)(o,{variant:`primary`,onPress:()=>{a?.(),e()},children:r})]})]})})}var h;function g(){return(g=e((()=>{t(),a(),l(),s(),h=n()})))()}var _,v,y;function b(){return(b=e((()=>{r(),d(),g(),_=i.meta({title:`Overlays/Modals/ConfirmationModal`,component:m,parameters:{docs:{story:{inline:!1,height:`400px`}}},argTypes:{...f,...p,$width:{table:{defaultValue:{summary:`"400px"`}}}}}),v=_.story({args:{isOpen:!0,title:`Delete Post?`,children:`Are you sure you want to delete this post? This action cannot be undone.`,confirmText:`Delete`,isCentered:!0}}),y=[`Primary`],v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    isOpen: true,
    title: "Delete Post?",
    children:
      "Are you sure you want to delete this post? This action cannot be undone.",
    confirmText: "Delete",
    isCentered: true,
  },
})`,...v.input.parameters?.docs?.source}}}})))()}b();export{v as Primary,y as __namedExportsOrder};