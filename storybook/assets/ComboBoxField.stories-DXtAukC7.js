import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{lt as t}from"./iframe-CBLuKBTp.js";import{n,t as r}from"./IconButton.component-CzHc3Qj4.js";import{n as i,t as a}from"./Popover.component-Dc70pQKe.js";import{a as o,t as s}from"./Collection-CRdYvJda.js";import{n as c,t as l}from"./ComboBoxField.component-BVWEu1Ru.js";import{n as u,t as d}from"./ListBox.component-l4UGnYz8.js";import{n as f,t as p}from"./Label.component-CA6fncpr.js";import{n as m,t as h}from"./Message.component-iEU_Fwt4.js";import{n as g,t as _}from"./ErrorMessage.component-BUfrKMKZ.js";import{n as v,t as y}from"./Input.component-zGAMqzbN.js";import{n as b,t as x}from"./ComboInput.component-CnFZ35jN.js";import{a as S,u as C,w,y as T}from"./helpers-BR_MiSuH.js";var E,D,O,k,A,j;function M(){return(M=e((()=>{c(),f(),v(),b(),n(),i(),u(),o(),m(),g(),w(),E=t(),{fn:D}=__STORYBOOK_MODULE_TEST__,O={title:`Fields/ComboBoxField`,component:l,parameters:{layout:`centered`},argTypes:{...S,...C,...T,size:{table:{defaultValue:{summary:`"medium"`}}},selectedKey:{control:`select`,options:[`item1`,`item2`,`item3`,`item4`,`item5`],description:`Key of the selected item (controlled).`,table:{category:`Selection`}},defaultSelectedKey:{control:`select`,options:[`item1`,`item2`,`item3`,`item4`,`item5`],description:`Key of the initially selected item (uncontrolled).`,table:{category:`Selection`}},menuTrigger:{control:`select`,options:[`input`,`focus`,`manual`]}}},k={args:{onInputChange:D(),onOpenChange:D(),onSelectionChange:D(),menuTrigger:`focus`,children:[(0,E.jsx)(p,{children:`Label`},`label`),(0,E.jsx)(h,{children:`Message`},`message`),(0,E.jsx)(y,{},`input`),(0,E.jsx)(_,{children:`Error`},`error`),(0,E.jsx)(a,{children:(0,E.jsxs)(d,{children:[(0,E.jsx)(s,{children:`Item 1`},`item1`),(0,E.jsx)(s,{children:`Item 2`},`item2`),(0,E.jsx)(s,{children:`Item 3`},`item3`),(0,E.jsx)(s,{children:`Item 4`},`item4`),(0,E.jsx)(s,{children:`Item 5`},`item5`)]})},`popover`)]}},A={args:{...k.args,menuTrigger:`input`,children:[(0,E.jsx)(p,{children:`Label`},`label`),(0,E.jsxs)(x,{children:[(0,E.jsx)(y,{}),(0,E.jsx)(r,{icon:`arrow_drop_down`,variant:`ghost`})]},`input`),(0,E.jsx)(a,{children:(0,E.jsxs)(d,{children:[(0,E.jsx)(s,{children:`Item 1`},`item1`),(0,E.jsx)(s,{children:`Item 2`},`item2`),(0,E.jsx)(s,{children:`Item 3`},`item3`),(0,E.jsx)(s,{children:`Item 4`},`item4`),(0,E.jsx)(s,{children:`Item 5`},`item5`)]})},`popover`)]}},j=[`Primary`,`WithTriggerButton`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    onInputChange: fn(),
    onOpenChange: fn(),
    onSelectionChange: fn(),
    menuTrigger: "focus",
    children: [<Label key="label">Label</Label>, <Message key="message">Message</Message>, <Input key="input" />, <ErrorMessage key="error">Error</ErrorMessage>, <Popover key="popover">
        <ListBox>
          <Item key="item1">Item 1</Item>
          <Item key="item2">Item 2</Item>
          <Item key="item3">Item 3</Item>
          <Item key="item4">Item 4</Item>
          <Item key="item5">Item 5</Item>
        </ListBox>
      </Popover>]
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    menuTrigger: "input",
    children: [<Label key="label">Label</Label>, <ComboInput key="input">
        <Input />
        <IconButton icon="arrow_drop_down" variant="ghost" />
      </ComboInput>, <Popover key="popover">
        <ListBox>
          <Item key="item1">Item 1</Item>
          <Item key="item2">Item 2</Item>
          <Item key="item3">Item 3</Item>
          <Item key="item4">Item 4</Item>
          <Item key="item5">Item 5</Item>
        </ListBox>
      </Popover>]
  }
}`,...A.parameters?.docs?.source}}}})))()}M();export{k as Primary,A as WithTriggerButton,j as __namedExportsOrder,O as default};