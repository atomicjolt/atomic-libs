import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{St as t,n,r}from"./iframe-CAYbBX0I.js";import{n as i,t as a}from"./NumberField.component-CrJhat-j.js";import{n as o,t as s}from"./MaterialIcon.component-CylviMha.js";import{n as c,t as l}from"./IconButton.component-It0AyXck.js";import{n as u,t as d}from"./Group.component-Cfaz5xRD.js";import{n as f,t as p}from"./Input.component-DmMPqJtY.js";import{n as m,t as h}from"./ComboInput.component-DA-tbTKX.js";import{n as g,t as _}from"./Text.component-XFVIzg6P.js";var v,y,b,x,S,C,w;function T(){return(T=e((()=>{n(),m(),o(),c(),f(),i(),u(),g(),v=t(),y=r.meta({title:`Fields/ComboInput`,component:h,parameters:{layout:`centered`},argTypes:{padding:{control:`select`,options:[`left`,`right`,`both`]}}}),b=y.story({render:e=>(0,v.jsxs)(h,{...e,children:[(0,v.jsx)(s,{icon:`search`}),(0,v.jsx)(p,{placeholder:`Search`})]}),args:{padding:`both`}}),x=y.story({...b.input,args:{...b.input.args,isLoading:!0,loadingLabel:`Loading`}}),S=y.story({render:e=>(0,v.jsxs)(h,{...e,children:[(0,v.jsx)(p,{}),(0,v.jsx)(_,{$size:`3`,children:`/10`}),(0,v.jsx)(l,{icon:`search`,variant:`ghost`})]}),args:{padding:`left`}}),C=y.story({render:e=>(0,v.jsx)(a,{children:(0,v.jsxs)(h,{...e,children:[(0,v.jsx)(p,{}),(0,v.jsxs)(d,{children:[(0,v.jsx)(l,{slot:`decrement`,icon:`remove`,variant:`ghost`}),(0,v.jsx)(l,{slot:`increment`,icon:`add`,variant:`ghost`})]})]})}),args:{padding:`left`}}),w=[`Primary`,`Loading`,`NumberInputWithSearch`,`NumberFieldWithButtons`],b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <ComboInput {...args}>
      <MaterialIcon icon="search" />
      <Input placeholder="Search" />
    </ComboInput>
  ),
  args: {
    padding: "both",
  },
})`,...b.input.parameters?.docs?.source}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    isLoading: true,
    loadingLabel: "Loading",
  },
})`,...x.input.parameters?.docs?.source}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <ComboInput {...args}>
      <Input />
      <Text $size="3">/10</Text>
      <IconButton icon="search" variant="ghost" />
    </ComboInput>
  ),
  args: {
    padding: "left",
  },
})`,...S.input.parameters?.docs?.source}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <NumberField>
      <ComboInput {...args}>
        <Input />
        <Group>
          <IconButton slot="decrement" icon="remove" variant="ghost" />
          <IconButton slot="increment" icon="add" variant="ghost" />
        </Group>
      </ComboInput>
    </NumberField>
  ),
  args: {
    padding: "left",
  },
})`,...C.input.parameters?.docs?.source}}}})))()}T();export{x as Loading,C as NumberFieldWithButtons,S as NumberInputWithSearch,b as Primary,w as __namedExportsOrder};