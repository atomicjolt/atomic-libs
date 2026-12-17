import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Bt as t,S as n,St as r,j as i,n as a,r as o,zt as s}from"./iframe-DXHPnTil.js";import{i as c,n as l,r as u,t as d}from"./Radio.component-CXvSVm2-.js";var f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{s(),a(),n(),l(),c(),f=r(),t(),{expect:p}=__STORYBOOK_MODULE_TEST__,m=o.meta({title:`Inputs/Selection/RadioGroup`,parameters:{layout:`centered`,cssprops:{radio:i}},component:u,subcomponents:{Radio:d},argTypes:{label:{control:`text`,table:{category:`Helper Text`}},error:{control:`text`,table:{category:`Helper Text`}},message:{control:`text`,table:{category:`Helper Text`}},children:{description:"The `Radio` options in the group"},isReadOnly:{table:{category:`State`}},value:{description:`The value of the selected radio in a controlled component`,control:`select`,options:[`opt1`,`opt2`,`opt3`]},defaultValue:{description:`The value of the selected radio in an uncontrolled component`,control:`select`,options:[`opt1`,`opt2`,`opt3`]},orientation:{control:`select`,options:[`vertical`,`horizontal`],description:"Lays the radios out in a column (`vertical`) or in a row that wraps when it runs out of room (`horizontal`). Also sets `aria-orientation`, and in right-to-left locales which way the left and right arrow keys move.",table:{defaultValue:{summary:`"vertical"`}}},onChange:{action:`onChange`,description:`Called with the selected radio's value when it changes`,table:{category:`Events`}}}}),h=m.story({render:e=>(0,f.jsxs)(u,{...e,children:[(0,f.jsx)(d,{value:`opt1`,children:`Option 1`},`1`),(0,f.jsx)(d,{value:`opt2`,children:`Option 2`},`2`),(0,f.jsx)(d,{value:`opt3`,children:`Option 3`},`3`)]}),args:{label:`Radio Group Label`}}),g=m.story({render:e=>(0,f.jsxs)(u,{...e,children:[(0,f.jsx)(d,{value:`opt1`,children:`Option 1`},`1`),(0,f.jsx)(d,{value:`opt2`,isDisabled:!0,children:`Option 2`},`2`),(0,f.jsx)(d,{value:`opt3`,children:`Option 3`},`3`)]}),args:{label:`Radio Group Label`}}),_=m.story({...h.input,args:{...h.input.args,defaultValue:`opt2`}}),v=m.story({...h.input,args:{...h.input.args,isInvalid:!0,error:`Please choose an option`}}),y=m.story({...h.input,args:{...h.input.args,isLoading:!0,loadingLabel:`Loading`}}),b=m.story({render:e=>(0,f.jsxs)(u,{...e,children:[(0,f.jsx)(d,{value:`online`,children:`Online upload`}),(0,f.jsx)(d,{value:`paper`,children:`On paper`}),(0,f.jsx)(d,{value:`none`,children:`No submission`})]}),args:{label:`Submission type`,message:`How students hand in this assignment`,orientation:`horizontal`,defaultValue:`online`},play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`radiogroup`,{name:/Submission type/});await p(n).toHaveAttribute(`aria-orientation`,`horizontal`);let r=[`Online upload`,`On paper`,`No submission`].map(t=>e.getByText(t).getBoundingClientRect().top);await p(new Set(r).size).toBe(1),await t.click(e.getByText(`On paper`)),await p(e.getByRole(`radio`,{name:`On paper`})).toBeChecked()}}),x=m.story({...b.input,args:{...b.input.args,isLoading:!0,loadingLabel:`Loading submission types`},play:void 0}),S=[`Primary`,`WithDisabledOptions`,`WithDefaultValue`,`WithError`,`Loading`,`Horizontal`,`HorizontalLoading`],h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...h.input.parameters?.docs?.source}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...g.input.parameters?.docs?.source}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    defaultValue: "opt2",
  },
})`,..._.input.parameters?.docs?.source}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    isInvalid: true,
    error: "Please choose an option",
  },
})`,...v.input.parameters?.docs?.source}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    isLoading: true,
    loadingLabel: "Loading",
  },
})`,...y.input.parameters?.docs?.source}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...b.input.parameters?.docs?.source}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Horizontal.input,
  args: {
    ...Horizontal.input.args,
    isLoading: true,
    loadingLabel: "Loading submission types",
  },
  play: undefined,
})`,...x.input.parameters?.docs?.source}}}})))()}C();export{b as Horizontal,x as HorizontalLoading,y as Loading,h as Primary,_ as WithDefaultValue,g as WithDisabledOptions,v as WithError,S as __namedExportsOrder};