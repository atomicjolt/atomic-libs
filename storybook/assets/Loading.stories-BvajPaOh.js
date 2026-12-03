import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{dt as t,n,r}from"./iframe-CW8RFhQs.js";import{n as i,t as a}from"./Loading.component-DVWQ9GUN.js";import{n as o,t as s}from"./Button.component-DYcCpv2H.js";import{n as c,t as l}from"./CheckBox.component-0mnp-_AU.js";import{n as u,t as d}from"./NumberInput.component-PERagEPd.js";import{n as f,t as p}from"./SearchInput.component-Dwkrrpcf.js";import{n as m,t as h}from"./TextInput.component-BAHm_aa1.js";var g,_,v,y,b,x,S;function C(){return(C=e((()=>{n(),i(),o(),c(),u(),f(),m(),g=t(),_=r.meta({title:`Feedback/Loading/Loading`,component:a,argTypes:{isLoading:{control:`boolean`,description:"The ambient loading state. Descendants that read their loading state with `useLoading` (inputs, buttons, `LoadingStatus`…) show their loading state while it's true, unless they're given their own `isLoading`. Also sets `aria-busy` on the wrapper.",table:{category:`State`}},loadingLabel:{control:`text`,description:'Announced to screen readers through a visually hidden status region while `isLoading` is true. Descendants don\'t receive it: they get the translated "loading" string instead.',table:{category:`State`}},children:{control:!1,description:`Content that shares the loading state.`}}}),v=_.story({args:{isLoading:!0,loadingLabel:`Loading`,children:(0,g.jsx)(h,{label:`Name`,placeholder:`Jane Doe`})}}),y=_.story({args:{...v.input.args,isLoading:!1}}),b=_.story({args:{isLoading:!0,loadingLabel:`Loading`},render:e=>(0,g.jsxs)(a,{...e,children:[(0,g.jsx)(s,{children:`Submit`}),(0,g.jsx)(l,{children:`Subscribe to updates`})]})}),x=_.story({args:{isLoading:!0,loadingLabel:`Loading`},render:e=>(0,g.jsxs)(a,{...e,children:[(0,g.jsx)(h,{label:`Name`,isRequired:!0}),(0,g.jsx)(`br`,{}),(0,g.jsx)(h,{label:`Email`,isRequired:!0}),(0,g.jsx)(`br`,{}),(0,g.jsx)(d,{label:`Age`,minValue:0,maxValue:120}),(0,g.jsx)(`br`,{}),(0,g.jsx)(p,{label:`Search contacts`,onSubmit:()=>{}}),(0,g.jsx)(`br`,{}),(0,g.jsx)(l,{children:`Subscribe to updates`}),(0,g.jsx)(`br`,{}),(0,g.jsx)(`br`,{}),(0,g.jsx)(s,{children:`Save`})]})}),S=[`Primary`,`NotLoading`,`WrappingMultipleComponents`,`ExampleForm`],v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    isLoading: true,
    loadingLabel: "Loading",
    children: <TextInput label="Name" placeholder="Jane Doe" />,
  },
})`,...v.input.parameters?.docs?.source}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    isLoading: false,
  },
})`,...y.input.parameters?.docs?.source}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    isLoading: true,
    loadingLabel: "Loading",
  },
  render: (args) => (
    <Loading {...args}>
      <Button>Submit</Button>
      <CheckBox>Subscribe to updates</CheckBox>
    </Loading>
  ),
})`,...b.input.parameters?.docs?.source}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    isLoading: true,
    loadingLabel: "Loading",
  },
  render: (args) => (
    <Loading {...args}>
      <TextInput label="Name" isRequired />

      <br />

      <TextInput label="Email" isRequired />

      <br />

      <NumberInput label="Age" minValue={0} maxValue={120} />

      <br />

      <SearchInput label="Search contacts" onSubmit={() => {}} />

      <br />

      <CheckBox>Subscribe to updates</CheckBox>

      <br />
      <br />

      <Button>Save</Button>
    </Loading>
  ),
})`,...x.input.parameters?.docs?.source},description:{story:"A more realistic example: a form with several different field types, all wrapped\nin a single `Loading` provider. None of the fields are passed `isLoading` directly -\nthey all pick up the ambient state from context. Toggle the `isLoading` control to see every\nfield switch to its loading skeleton at once.",...x.input.parameters?.docs?.description}}}})))()}C();export{x as ExampleForm,y as NotLoading,v as Primary,b as WrappingMultipleComponents,S as __namedExportsOrder};