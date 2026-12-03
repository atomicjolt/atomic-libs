import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{dt as t,n,r}from"./iframe-C6lAKzM7.js";import{n as i,t as a}from"./Select.component-XYXgN_vn.js";import{C as o,c as s,u as c}from"./helpers-CFTmSY9M.js";var l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{n(),o(),i(),l=t(),{placeholder:u,isReadOnly:d,...f}=s,p=r.meta({title:`Inputs/Selection/Select`,component:a,parameters:{layout:`centered`},args:{children:void 0},argTypes:{value:{control:`select`,options:[`value1`,`value2`,`value3`],description:"Value of the selected option (controlled). Passed to the native `<select>`."},...f,...c,size:{table:{defaultValue:{summary:`"medium"`}}},isDisabled:{...s.isDisabled,table:{...s.isDisabled.table,defaultValue:{summary:`false`}}},isRequired:{...s.isRequired,table:{...s.isRequired.table,defaultValue:{summary:`false`}}},isInvalid:{...s.isInvalid,table:{...s.isInvalid.table,defaultValue:{summary:`false`}}},id:{table:{defaultValue:{summary:`auto-generated`}}}}}),m=p.story({args:{label:`Select label`},render:e=>(0,l.jsxs)(a,{...e,children:[(0,l.jsx)(`option`,{value:`value1`,children:`Option 1`},`1`),(0,l.jsx)(`option`,{value:`value2`,children:`Option 2`},`2`),(0,l.jsx)(`option`,{value:`value3`,children:`Option 3`},`3`)]})}),h=p.story({...m.input,args:{...m.input.args,isInvalid:!0,error:`Please select an option`}}),g=[`Primary`,`Invalid`],m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    isInvalid: true,
    error: "Please select an option",
  },
})`,...h.input.parameters?.docs?.source}}}})))()}_();export{h as Invalid,m as Primary,g as __namedExportsOrder};