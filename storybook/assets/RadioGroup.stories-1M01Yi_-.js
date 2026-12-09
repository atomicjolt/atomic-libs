import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Bt as t,Ct as n,S as r,Vt as i,j as a,n as o,r as s}from"./iframe-okUocIUP.js";import{i as c,n as l,r as u,t as d}from"./Radio.component-Cb_VwTmg.js";import{C as f,a as p,u as m,v as h}from"./helpers-BK-3Suyw.js";var g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{t(),o(),f(),r(),l(),c(),g=n(),i(),{expect:_}=__STORYBOOK_MODULE_TEST__,v=s.meta({title:`Inputs/Selection/RadioGroup`,parameters:{layout:`centered`,cssprops:{radio:a}},component:u,subcomponents:{Radio:d},argTypes:{...p,...m,...h,label:{control:`text`,table:{category:`Helper Text`}},error:{control:`text`,table:{category:`Helper Text`}},message:{control:`text`,table:{category:`Helper Text`}},children:{...h.children,description:"The `Radio` options in the group"},isReadOnly:{table:{category:`State`}},value:{description:`The value of the selected radio in a controlled component`,control:`select`,options:[`opt1`,`opt2`,`opt3`]},defaultValue:{description:`The value of the selected radio in an uncontrolled component`,control:`select`,options:[`opt1`,`opt2`,`opt3`]},orientation:{control:`select`,options:[`vertical`,`horizontal`],description:"Lays the radios out in a column (`vertical`) or in a row that wraps when it runs out of room (`horizontal`). Also sets `aria-orientation`, and in right-to-left locales which way the left and right arrow keys move.",table:{defaultValue:{summary:`"vertical"`}}},onChange:{action:`onChange`,description:`Called with the selected radio's value when it changes`,table:{category:`Events`}}}}),y=v.story({render:e=>(0,g.jsxs)(u,{...e,children:[(0,g.jsx)(d,{value:`opt1`,children:`Option 1`},`1`),(0,g.jsx)(d,{value:`opt2`,children:`Option 2`},`2`),(0,g.jsx)(d,{value:`opt3`,children:`Option 3`},`3`)]}),args:{label:`Radio Group Label`}}),b=v.story({render:e=>(0,g.jsxs)(u,{...e,children:[(0,g.jsx)(d,{value:`opt1`,children:`Option 1`},`1`),(0,g.jsx)(d,{value:`opt2`,isDisabled:!0,children:`Option 2`},`2`),(0,g.jsx)(d,{value:`opt3`,children:`Option 3`},`3`)]}),args:{label:`Radio Group Label`}}),x=v.story({...y.input,args:{...y.input.args,defaultValue:`opt2`}}),S=v.story({...y.input,args:{...y.input.args,isInvalid:!0,error:`Please choose an option`}}),C=v.story({...y.input,args:{...y.input.args,isLoading:!0,loadingLabel:`Loading`}}),w=v.story({render:e=>(0,g.jsxs)(u,{...e,children:[(0,g.jsx)(d,{value:`online`,children:`Online upload`}),(0,g.jsx)(d,{value:`paper`,children:`On paper`}),(0,g.jsx)(d,{value:`none`,children:`No submission`})]}),args:{label:`Submission type`,message:`How students hand in this assignment`,orientation:`horizontal`,defaultValue:`online`},play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`radiogroup`,{name:/Submission type/});await _(n).toHaveAttribute(`aria-orientation`,`horizontal`);let r=[`Online upload`,`On paper`,`No submission`].map(t=>e.getByText(t).getBoundingClientRect().top);await _(new Set(r).size).toBe(1),await t.click(e.getByText(`On paper`)),await _(e.getByRole(`radio`,{name:`On paper`})).toBeChecked()}}),T=v.story({...w.input,args:{...w.input.args,isLoading:!0,loadingLabel:`Loading submission types`},play:void 0}),E=[`Primary`,`WithDisabledOptions`,`WithDefaultValue`,`WithError`,`Loading`,`Horizontal`,`HorizontalLoading`],y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <RadioGroup {...args}>
      <Radio key="1" value="opt1">
        Option 1
      </Radio>
      <Radio key="2" value="opt2">
        Option 2
      </Radio>
      <Radio key="3" value="opt3">
        Option 3
      </Radio>
    </RadioGroup>
  ),
  args: {
    label: "Radio Group Label",
  },
})`,...y.input.parameters?.docs?.source}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <RadioGroup {...args}>
      <Radio key="1" value="opt1">
        Option 1
      </Radio>
      <Radio key="2" value="opt2" isDisabled>
        Option 2
      </Radio>
      <Radio key="3" value="opt3">
        Option 3
      </Radio>
    </RadioGroup>
  ),
  args: {
    label: "Radio Group Label",
  },
})`,...b.input.parameters?.docs?.source}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    defaultValue: "opt2",
  },
})`,...x.input.parameters?.docs?.source}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    isInvalid: true,
    error: "Please choose an option",
  },
})`,...S.input.parameters?.docs?.source}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    isLoading: true,
    loadingLabel: "Loading",
  },
})`,...C.input.parameters?.docs?.source}}},w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <RadioGroup {...args}>
      <Radio value="online">Online upload</Radio>
      <Radio value="paper">On paper</Radio>
      <Radio value="none">No submission</Radio>
    </RadioGroup>
  ),
  args: {
    label: "Submission type",
    message: "How students hand in this assignment",
    orientation: "horizontal",
    defaultValue: "online",
  },
  play: async ({ canvas, userEvent }) => {
    const group = canvas.getByRole("radiogroup", { name: /Submission type/ });
    await expect(group).toHaveAttribute("aria-orientation", "horizontal");

    // The radios sit side by side, in one row.
    const tops = ["Online upload", "On paper", "No submission"].map(
      (text) => canvas.getByText(text).getBoundingClientRect().top
    );
    await expect(new Set(tops).size).toBe(1);

    await userEvent.click(canvas.getByText("On paper"));
    await expect(canvas.getByRole("radio", { name: "On paper" })).toBeChecked();
  },
})`,...w.input.parameters?.docs?.source}}},T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Horizontal.input,
  args: {
    ...Horizontal.input.args,
    isLoading: true,
    loadingLabel: "Loading submission types",
  },
  play: undefined,
})`,...T.input.parameters?.docs?.source}}}})))()}D();export{w as Horizontal,T as HorizontalLoading,C as Loading,y as Primary,x as WithDefaultValue,b as WithDisabledOptions,S as WithError,E as __namedExportsOrder};