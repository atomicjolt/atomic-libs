import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Bt as t,D as n,S as r,n as i,r as a,zt as o}from"./iframe-DXHPnTil.js";import{n as s,t as c}from"./SpinnerLoader.component-DOofvOo6.js";var l,u,d,f,p;function m(){return(m=e((()=>{o(),i(),r(),s(),t(),{expect:l}=__STORYBOOK_MODULE_TEST__,u=a.meta({title:`Feedback/Loading/SpinnerLoader`,component:c,parameters:{layout:`centered`,cssprops:{loader:n}},argTypes:{isLoading:{control:`boolean`,table:{category:`State`}},message:{control:`text`}}}),d=u.story({args:{"aria-label":`Loading`,message:`Getting ducks in a row...`,orientation:`horizontal`}}),f=u.story({args:{placement:`inline`},play:async({canvas:e})=>{await l(e.queryByRole(`progressbar`)).toBeNull(),await l(e.getByTestId(`spinner-svg`)).toHaveAttribute(`aria-hidden`,`true`)}}),p=[`Primary`,`Decorative`],d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    "aria-label": "Loading",
    message: "Getting ducks in a row...",
    orientation: "horizontal",
  },
})`,...d.input.parameters?.docs?.source}}},f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    placement: "inline",
  },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("progressbar")).toBeNull();
    await expect(canvas.getByTestId("spinner-svg")).toHaveAttribute(
      "aria-hidden",
      "true"
    );
  },
})`,...f.input.parameters?.docs?.source},description:{story:`Without an \`aria-label\`, the spinner is decorative and hidden from screen
readers. Use it this way only when something nearby already says what's
loading, such as the label of a loading button.`,...f.input.parameters?.docs?.description}}}})))()}m();export{f as Decorative,d as Primary,p as __namedExportsOrder};