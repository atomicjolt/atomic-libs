import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{f as t,n,r,v as i}from"./iframe-C6lAKzM7.js";import{n as a,t as o}from"./IconButton.component-B2jAlznL.js";import{n as s,r as c}from"./Button.stories-BiYBLFs4.js";var l,u,d,f,p,m;function h(){return(h=e((()=>{n(),a(),s(),i(),{children:l,...u}=c.input.argTypes??{},d=r.meta({title:`Actions/IconButton`,component:o,parameters:{layout:`centered`,cssprops:{button:t}},argTypes:{...u,icon:{control:`text`,description:"Name of the Material Icon to render, e.g. `more_vert`"},variant:{...c.input.argTypes?.variant,table:{...c.input.argTypes?.variant?.table,defaultValue:{summary:`"border"`}}},size:{...c.input.argTypes?.size,options:[`small`,`medium`,`large`],description:`Size of the button and its icon.`,table:{...c.input.argTypes?.size?.table,defaultValue:{summary:`"medium"`}}},iconVariant:{control:`select`,options:[`default`,`outlined`,`round`,`sharp`,`two-tone`],description:`The Material Icons set to use`,table:{defaultValue:{summary:`"default"`}}}}}),f=d.story({args:{icon:`more_vert`,"aria-label":`More options`}}),p=d.story({args:{...f.input.args,isLoading:!0,loadingLabel:`Loading...`}}),m=[`Primary`,`Loading`],f.input.parameters={...f.input.parameters,docs:{...f.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    icon: "more_vert",
    "aria-label": "More options",
  },
})`,...f.input.parameters?.docs?.source}}},p.input.parameters={...p.input.parameters,docs:{...p.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    isLoading: true,
    loadingLabel: "Loading...",
  },
})`,...p.input.parameters?.docs?.source}}}})))()}h();export{p as Loading,f as Primary,m as __namedExportsOrder};