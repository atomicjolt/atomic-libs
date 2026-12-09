import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Bt as t,D as n,S as r,Vt as i,n as a,r as o}from"./iframe-okUocIUP.js";import{n as s,t as c}from"./SpinnerLoader.component-yX3DvUJy.js";import{C as l,t as u,y as d}from"./helpers-BK-3Suyw.js";var f,p,m,h,g;function _(){return(_=e((()=>{t(),a(),r(),s(),l(),i(),{expect:f}=__STORYBOOK_MODULE_TEST__,p=o.meta({title:`Feedback/Loading/SpinnerLoader`,component:c,parameters:{layout:`centered`,cssprops:{loader:n}},argTypes:{...u,...d,isLoading:{control:`boolean`,table:{category:`State`}},message:{control:`text`}}}),m=p.story({args:{"aria-label":`Loading`,message:`Getting ducks in a row...`,orientation:`horizontal`}}),h=p.story({args:{placement:`inline`},play:async({canvas:e})=>{await f(e.queryByRole(`progressbar`)).toBeNull(),await f(e.getByTestId(`spinner-svg`)).toHaveAttribute(`aria-hidden`,`true`)}}),g=[`Primary`,`Decorative`],m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    "aria-label": "Loading",
    message: "Getting ducks in a row...",
    orientation: "horizontal",
  },
})`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...h.input.parameters?.docs?.source},description:{story:`Without an \`aria-label\`, the spinner is decorative and hidden from screen
readers. Use it this way only when something nearby already says what's
loading, such as the label of a loading button.`,...h.input.parameters?.docs?.description}}}})))()}_();export{h as Decorative,m as Primary,g as __namedExportsOrder};