import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Bt as t,S as n,Vt as r,h as i,n as a,r as o}from"./iframe-FIEQ12dw.js";import{i as s,r as c}from"./DismissableBanner.component-C0DBiq7T.js";import{C as l,v as u}from"./helpers-B5OrYhd_.js";var d,f,p,m,h,g;function _(){return(_=e((()=>{t(),a(),s(),n(),l(),r(),{expect:d,fn:f}=__STORYBOOK_MODULE_TEST__,p=o.meta({title:`Feedback/Messages/WarningBanner`,component:c,parameters:{cssprops:{banner:i}},argTypes:{...u}}),m=p.story({args:{children:`This assignment is past its due date. New submissions will be marked late.`,onDismiss:f()},play:async({canvas:e,userEvent:t,args:n})=>{await t.click(e.getByRole(`button`,{name:/dismiss/i})),await d(n.onDismiss).toHaveBeenCalledOnce()}}),h=p.story({args:{children:`Grades for this course are not yet published.`},play:async({canvas:e})=>{await d(e.queryByRole(`button`)).not.toBeInTheDocument()}}),g=[`Default`,`NotDismissable`],m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    children: "This assignment is past its due date. New submissions will be marked late.",
    onDismiss: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: /dismiss/i }));
    await expect(args.onDismiss).toHaveBeenCalledOnce();
  },
})`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    children: "Grades for this course are not yet published.",
  },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
  },
})`,...h.input.parameters?.docs?.source},description:{story:"Without `onDismiss`, there's no dismiss button: the user can't close it.",...h.input.parameters?.docs?.description}}}})))()}_();export{m as Default,h as NotDismissable,g as __namedExportsOrder};