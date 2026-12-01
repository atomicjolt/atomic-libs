import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{lt as t}from"./iframe-CiBAhhf8.js";import{n,t as r}from"./NumberField.component-DCUmyBIB.js";import{n as i,t as a}from"./MaterialIcon.component-DGmmSm6q.js";import{n as o,t as s}from"./IconButton.component-CmN7rcok.js";import{n as c,t as l}from"./Group.component-v9HqXDzm.js";import{n as u,t as d}from"./Input.component-Cb3k0on6.js";import{n as f,t as p}from"./ComboInput.component-BgUGBeA6.js";import{n as m,t as h}from"./Text.component-CFnBO0vo.js";import{u as g,w as _,y as v}from"./helpers-D6SWD13x.js";var y,b,x,S,C,w,T;function E(){return(E=e((()=>{f(),i(),o(),u(),n(),c(),m(),_(),y=t(),b={title:`Fields/ComboInput`,component:p,parameters:{layout:`centered`},argTypes:{...v,padding:{control:`select`,options:[`left`,`right`,`both`]},...g}},x={args:{children:[(0,y.jsx)(a,{icon:`search`},`icon`),(0,y.jsx)(d,{placeholder:`Search`},`actual-input`)],padding:`both`}},S={args:{...x.args,isLoading:!0,loadingLabel:`Loading`}},C={render:e=>(0,y.jsx)(p,{...e}),args:{padding:`left`,children:[(0,y.jsx)(d,{},`input`),(0,y.jsx)(h,{$size:`3`,children:`/10`},`text`),(0,y.jsx)(s,{icon:`search`,variant:`ghost`},`icon`)]}},w={render:e=>(0,y.jsx)(r,{children:(0,y.jsxs)(p,{...e,children:[(0,y.jsx)(d,{}),(0,y.jsxs)(l,{children:[(0,y.jsx)(s,{slot:`decrement`,icon:`remove`,variant:`ghost`}),(0,y.jsx)(s,{slot:`increment`,icon:`add`,variant:`ghost`})]})]})}),args:{padding:`left`}},T=[`Primary`,`Loading`,`NumberInputWithSearch`,`NumberFieldWithButtons`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    children: [<MaterialIcon icon="search" key="icon" />, <Input placeholder="Search" key="actual-input" />],
    padding: "both"
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    isLoading: true,
    loadingLabel: "Loading"
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: args => <ComboInput {...args}></ComboInput>,
  args: {
    padding: "left",
    children: [<Input key="input" />, <Text key="text" $size="3">
        /10
      </Text>, <IconButton icon="search" variant="ghost" key="icon" />]
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: args => <NumberField>
      <ComboInput {...args}>
        <Input />
        <Group>
          <IconButton slot="decrement" icon="remove" variant="ghost" />
          <IconButton slot="increment" icon="add" variant="ghost" />
        </Group>
      </ComboInput>
    </NumberField>,
  args: {
    padding: "left"
  }
}`,...w.parameters?.docs?.source}}}})))()}E();export{S as Loading,w as NumberFieldWithButtons,C as NumberInputWithSearch,x as Primary,T as __namedExportsOrder,b as default};