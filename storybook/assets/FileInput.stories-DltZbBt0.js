import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,r as n}from"./iframe-DUNBFU4O.js";import{n as r,t as i}from"./FileInput.component-BOOmF5Jt.js";var a,o,s,c,l,u,d;function f(){return(f=e((()=>{t(),r(),a=n.meta({title:`Inputs/Files/FileInput`,component:i,parameters:{layout:`centered`},argTypes:{size:{table:{defaultValue:{summary:`"medium"`}}},isDisabled:{table:{defaultValue:{summary:`false`}}},isRequired:{table:{defaultValue:{summary:`false`}}},isInvalid:{table:{defaultValue:{summary:`false`}}},file:{control:!1},onChange:{action:`onChange`,table:{category:`Events`}}}}),o=a.story({args:{label:`Choose a file...`}}),s=a.story({args:{...o.input.args,file:new File([`test`],`test.txt`)},parameters:{docs:{source:{code:`<FileInput
  label="Choose a file..."
  file={new File(["test"], "test.txt")}
/>`}}}}),c=a.story({args:{...o.input.args,isInvalid:!0,error:`Please choose a file`}}),l=a.story({args:{...o.input.args,isDisabled:!0}}),u=a.story({args:{...o.input.args,isLoading:!0,loadingLabel:`Loading`}}),d=[`Primary`,`WithFile`,`WithError`,`Disabled`,`Loading`],o.input.parameters={...o.input.parameters,docs:{...o.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    label: "Choose a file...",
  },
})`,...o.input.parameters?.docs?.source}}},s.input.parameters={...s.input.parameters,docs:{...s.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...s.input.parameters?.docs?.source}}},c.input.parameters={...c.input.parameters,docs:{...c.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    isInvalid: true,
    error: "Please choose a file",
  },
})`,...c.input.parameters?.docs?.source}}},l.input.parameters={...l.input.parameters,docs:{...l.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    isDisabled: true,
  },
})`,...l.input.parameters?.docs?.source}}},u.input.parameters={...u.input.parameters,docs:{...u.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    isLoading: true,
    loadingLabel: "Loading",
  },
})`,...u.input.parameters?.docs?.source}}}})))()}f();export{l as Disabled,u as Loading,o as Primary,c as WithError,s as WithFile,d as __namedExportsOrder};