import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{lt as t}from"./iframe-sb4HCJml.js";import{n,t as r}from"./Loading.component-B68A1W1J.js";import{n as i,t as a}from"./Button.component-DxEnXpVZ.js";import{n as o,t as s}from"./CheckBox.component-pJNR891t.js";import{n as c,t as l}from"./NumberInput.component-DVCmGtIt.js";import{n as u,t as d}from"./SearchInput.component-Cx592Xuu.js";import{n as f,t as p}from"./TextInput.component-BHuemFAn.js";var m,h,g,_,v,y,b;function x(){return(x=e((()=>{n(),i(),o(),c(),u(),f(),m=t(),h={title:`Feedback/Loading/Loading`,component:r,argTypes:{isLoading:{control:`boolean`,description:"The ambient loading state. Descendants that read their loading state with `useLoading` (inputs, buttons, `LoadingStatus`…) show their loading state while it's true, unless they're given their own `isLoading`. Also sets `aria-busy` on the wrapper.",table:{category:`State`}},loadingLabel:{control:`text`,description:'Announced to screen readers through a visually hidden status region while `isLoading` is true. Descendants don\'t receive it: they get the translated "loading" string instead.',table:{category:`State`}},children:{control:!1,description:`Content that shares the loading state.`}}},g={args:{isLoading:!0,loadingLabel:`Loading`,children:(0,m.jsx)(p,{label:`Name`,placeholder:`Jane Doe`})}},_={args:{...g.args,isLoading:!1}},v={args:{isLoading:!0,loadingLabel:`Loading`},render:e=>(0,m.jsxs)(r,{...e,children:[(0,m.jsx)(a,{children:`Submit`}),(0,m.jsx)(s,{children:`Subscribe to updates`})]})},y={args:{isLoading:!0,loadingLabel:`Loading`},render:e=>(0,m.jsxs)(r,{...e,children:[(0,m.jsx)(p,{label:`Name`,isRequired:!0}),(0,m.jsx)(`br`,{}),(0,m.jsx)(p,{label:`Email`,isRequired:!0}),(0,m.jsx)(`br`,{}),(0,m.jsx)(l,{label:`Age`,minValue:0,maxValue:120}),(0,m.jsx)(`br`,{}),(0,m.jsx)(d,{label:`Search contacts`,onSubmit:()=>{}}),(0,m.jsx)(`br`,{}),(0,m.jsx)(s,{children:`Subscribe to updates`}),(0,m.jsx)(`br`,{}),(0,m.jsx)(`br`,{}),(0,m.jsx)(a,{children:`Save`})]})},b=[`Primary`,`NotLoading`,`WrappingMultipleComponents`,`ExampleForm`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    isLoading: true,
    loadingLabel: "Loading",
    children: <TextInput label="Name" placeholder="Jane Doe" />
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    isLoading: false
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    isLoading: true,
    loadingLabel: "Loading"
  },
  render: args => <Loading {...args}>
      <Button>Submit</Button>
      <CheckBox>Subscribe to updates</CheckBox>
    </Loading>
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    isLoading: true,
    loadingLabel: "Loading"
  },
  render: args => <Loading {...args}>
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
}`,...y.parameters?.docs?.source},description:{story:"A more realistic example: a form with several different field types, all wrapped\nin a single `Loading` provider. None of the fields are passed `isLoading` directly -\nthey all pick up the ambient state from context. Toggle the `isLoading` control to see every\nfield switch to its loading skeleton at once.",...y.parameters?.docs?.description}}}})))()}x();export{y as ExampleForm,_ as NotLoading,g as Primary,v as WrappingMultipleComponents,b as __namedExportsOrder,h as default};