import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{dt as t,n,r}from"./iframe-CW8RFhQs.js";import{n as i,t as a}from"./NumberField.component-GprbUwkO.js";import{n as o,t as s}from"./MaterialIcon.component-D_9FkXgB.js";import{n as c,t as l}from"./IconButton.component-BO7YJGP7.js";import{n as u,t as d}from"./Group.component-C62UcIBS.js";import{n as f,t as p}from"./Input.component-DKWta8eo.js";import{n as m,t as h}from"./ComboInput.component-BxtsXtrW.js";import{n as g,t as _}from"./Text.component-CVlJRkSh.js";import{C as v,u as y,v as b}from"./helpers-DST35PLU.js";var x,S,C,w,T,E,D;function O(){return(O=e((()=>{n(),m(),o(),c(),f(),i(),u(),g(),v(),x=t(),S=r.meta({title:`Fields/ComboInput`,component:h,parameters:{layout:`centered`},argTypes:{...b,padding:{control:`select`,options:[`left`,`right`,`both`]},...y}}),C=S.story({render:e=>(0,x.jsxs)(h,{...e,children:[(0,x.jsx)(s,{icon:`search`}),(0,x.jsx)(p,{placeholder:`Search`})]}),args:{padding:`both`}}),w=S.story({...C.input,args:{...C.input.args,isLoading:!0,loadingLabel:`Loading`}}),T=S.story({render:e=>(0,x.jsxs)(h,{...e,children:[(0,x.jsx)(p,{}),(0,x.jsx)(_,{$size:`3`,children:`/10`}),(0,x.jsx)(l,{icon:`search`,variant:`ghost`})]}),args:{padding:`left`}}),E=S.story({render:e=>(0,x.jsx)(a,{children:(0,x.jsxs)(h,{...e,children:[(0,x.jsx)(p,{}),(0,x.jsxs)(d,{children:[(0,x.jsx)(l,{slot:`decrement`,icon:`remove`,variant:`ghost`}),(0,x.jsx)(l,{slot:`increment`,icon:`add`,variant:`ghost`})]})]})}),args:{padding:`left`}}),D=[`Primary`,`Loading`,`NumberInputWithSearch`,`NumberFieldWithButtons`],C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <ComboInput {...args}>
      <MaterialIcon icon="search" />
      <Input placeholder="Search" />
    </ComboInput>
  ),
  args: {
    padding: "both",
  },
})`,...C.input.parameters?.docs?.source}}},w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    isLoading: true,
    loadingLabel: "Loading",
  },
})`,...w.input.parameters?.docs?.source}}},T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...T.input.parameters?.docs?.source}}},E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...E.input.parameters?.docs?.source}}}})))()}O();export{w as Loading,E as NumberFieldWithButtons,T as NumberInputWithSearch,C as Primary,D as __namedExportsOrder};