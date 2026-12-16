import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Bt as t,S as n,h as r,n as i,r as a,zt as o}from"./iframe-DUNBFU4O.js";import{i as s,n as c}from"./DismissableBanner.component-D75CbHBn.js";var l,u,d,f,p,m;function h(){return(h=e((()=>{o(),i(),s(),n(),t(),{expect:l,fn:u}=__STORYBOOK_MODULE_TEST__,d=a.meta({title:`Feedback/Messages/ErrorBanner`,component:c,parameters:{cssprops:{banner:r}},argTypes:{}}),f=d.story({args:{children:`Couldn't save your changes. Check your connection and try again.`,onDismiss:u()},play:async({canvas:e,userEvent:t,args:n})=>{await t.click(e.getByRole(`button`,{name:/dismiss/i})),await l(n.onDismiss).toHaveBeenCalledOnce()}}),p=d.story({args:{children:`This course has been deleted.`},play:async({canvas:e})=>{await l(e.queryByRole(`button`)).not.toBeInTheDocument()}}),m=[`Default`,`NotDismissable`],f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    children:
      "Couldn't save your changes. Check your connection and try again.",
    onDismiss: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: /dismiss/i }));
    await expect(args.onDismiss).toHaveBeenCalledOnce();
  },
})`,...f.input.parameters?.docs?.source}}},p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    children: "This course has been deleted.",
  },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
  },
})`,...p.input.parameters?.docs?.source},description:{story:"Without `onDismiss`, there's no dismiss button: the user can't close it.",...p.input.parameters?.docs?.description}}}})))()}h();export{f as Default,p as NotDismissable,m as __namedExportsOrder};