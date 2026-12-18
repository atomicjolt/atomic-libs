import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{St as t,n,r}from"./iframe-CAYbBX0I.js";import{n as i,t as a}from"./Select.component-B6ILUlbT.js";var o,s,c,l,u;function d(){return(d=e((()=>{n(),i(),o=t(),s=r.meta({title:`Inputs/Selection/Select`,component:a,parameters:{layout:`centered`},args:{children:void 0},argTypes:{value:{control:`select`,options:[`value1`,`value2`,`value3`],description:"Value of the selected option (controlled). Passed to the native `<select>`."},size:{table:{defaultValue:{summary:`"medium"`}}},isDisabled:{table:{defaultValue:{summary:`false`}}},isRequired:{table:{defaultValue:{summary:`false`}}},isInvalid:{table:{defaultValue:{summary:`false`}}},id:{table:{defaultValue:{summary:`auto-generated`}}}}}),c=s.story({args:{label:`Select label`},render:e=>(0,o.jsxs)(a,{...e,children:[(0,o.jsx)(`option`,{value:`value1`,children:`Option 1`},`1`),(0,o.jsx)(`option`,{value:`value2`,children:`Option 2`},`2`),(0,o.jsx)(`option`,{value:`value3`,children:`Option 3`},`3`)]})}),l=s.story({...c.input,args:{...c.input.args,isInvalid:!0,error:`Please select an option`}}),u=[`Primary`,`Invalid`],c.input.parameters={...c.input.parameters,docs:{...c.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    label: "Select label",
  },
  render: (args) => (
    <Select {...args}>
      <option value="value1" key="1">
        Option 1
      </option>
      <option value="value2" key="2">
        Option 2
      </option>
      <option value="value3" key="3">
        Option 3
      </option>
    </Select>
  ),
})`,...c.input.parameters?.docs?.source}}},l.input.parameters={...l.input.parameters,docs:{...l.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    isInvalid: true,
    error: "Please select an option",
  },
})`,...l.input.parameters?.docs?.source}}}})))()}d();export{l as Invalid,c as Primary,u as __namedExportsOrder};