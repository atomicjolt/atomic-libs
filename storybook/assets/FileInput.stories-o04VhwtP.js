import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,t as n}from"./FileInput.component-h5K8FV44.js";import{c as r,u as i,w as a}from"./helpers-D6SWD13x.js";var o,s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{t(),a(),{isReadOnly:o,...s}=r,c={title:`Inputs/Files/FileInput`,component:n,parameters:{layout:`centered`},argTypes:{...s,...i,size:{table:{defaultValue:{summary:`"medium"`}}},isDisabled:{...r.isDisabled,table:{...r.isDisabled?.table,defaultValue:{summary:`false`}}},isRequired:{...r.isRequired,table:{...r.isRequired?.table,defaultValue:{summary:`false`}}},isInvalid:{...r.isInvalid,table:{...r.isInvalid?.table,defaultValue:{summary:`false`}}},file:{control:!1},onChange:{action:`onChange`,table:{category:`Events`}}}},l={args:{label:`Choose a file...`}},u={args:{...l.args,file:new File([`test`],`test.txt`)},parameters:{docs:{source:{code:`<FileInput
  label="Choose a file..."
  file={new File(["test"], "test.txt")}
/>`}}}},d={args:{...l.args,isInvalid:!0,error:`Please choose a file`}},f={args:{...l.args,isDisabled:!0}},p={args:{...l.args,isLoading:!0,loadingLabel:`Loading`}},m=[`Primary`,`WithFile`,`WithError`,`Disabled`,`Loading`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Choose a file..."
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    file: new File(["test"], "test.txt")
  },
  parameters: {
    docs: {
      source: {
        code: \`<FileInput
  label="Choose a file..."
  file={new File(["test"], "test.txt")}
/>\`
      }
    }
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    isInvalid: true,
    error: "Please choose a file"
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    isDisabled: true
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    isLoading: true,
    loadingLabel: "Loading"
  }
}`,...p.parameters?.docs?.source}}}})))()}h();export{f as Disabled,p as Loading,l as Primary,d as WithError,u as WithFile,m as __namedExportsOrder,c as default};