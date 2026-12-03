import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,r as n}from"./iframe-C6lAKzM7.js";import{n as r,t as i}from"./FileInput.component-BQ0_V2c_.js";import{C as a,c as o,u as s}from"./helpers-CFTmSY9M.js";var c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{t(),r(),a(),{isReadOnly:c,...l}=o,u=n.meta({title:`Inputs/Files/FileInput`,component:i,parameters:{layout:`centered`},argTypes:{...l,...s,size:{table:{defaultValue:{summary:`"medium"`}}},isDisabled:{...o.isDisabled,table:{...o.isDisabled?.table,defaultValue:{summary:`false`}}},isRequired:{...o.isRequired,table:{...o.isRequired?.table,defaultValue:{summary:`false`}}},isInvalid:{...o.isInvalid,table:{...o.isInvalid?.table,defaultValue:{summary:`false`}}},file:{control:!1},onChange:{action:`onChange`,table:{category:`Events`}}}}),d=u.story({args:{label:`Choose a file...`}}),f=u.story({args:{...d.input.args,file:new File([`test`],`test.txt`)},parameters:{docs:{source:{code:`<FileInput
  label="Choose a file..."
  file={new File(["test"], "test.txt")}
/>`}}}}),p=u.story({args:{...d.input.args,isInvalid:!0,error:`Please choose a file`}}),m=u.story({args:{...d.input.args,isDisabled:!0}}),h=u.story({args:{...d.input.args,isLoading:!0,loadingLabel:`Loading`}}),g=[`Primary`,`WithFile`,`WithError`,`Disabled`,`Loading`],d.input.parameters={...d.input.parameters,docs:{...d.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    label: "Choose a file...",
  },
})`,...d.input.parameters?.docs?.source}}},f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    file: new File(["test"], "test.txt"),
  },
  parameters: {
    docs: {
      source: {
        code: \`<FileInput
  label="Choose a file..."
  file={new File(["test"], "test.txt")}
/>\`,
      },
    },
  },
})`,...f.input.parameters?.docs?.source}}},p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    isInvalid: true,
    error: "Please choose a file",
  },
})`,...p.input.parameters?.docs?.source}}},m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    isDisabled: true,
  },
})`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    isLoading: true,
    loadingLabel: "Loading",
  },
})`,...h.input.parameters?.docs?.source}}}})))()}_();export{m as Disabled,h as Loading,d as Primary,p as WithError,f as WithFile,g as __namedExportsOrder};