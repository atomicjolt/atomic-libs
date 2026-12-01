import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{f as t,lt as n,x as r}from"./iframe-CiBAhhf8.js";import{i,n as a,r as o,t as s}from"./Radio.component-DneAugvY.js";import{a as c,u as l,w as u,y as d}from"./helpers-D6SWD13x.js";var f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{u(),t(),a(),i(),f=n(),p={title:`Inputs/Selection/RadioGroup`,parameters:{layout:`centered`,cssprops:{radio:r}},component:o,subcomponents:{Radio:s},argTypes:{...c,...l,...d,label:{control:`text`,table:{category:`Helper Text`}},error:{control:`text`,table:{category:`Helper Text`}},message:{control:`text`,table:{category:`Helper Text`}},children:{...d.children,description:"The `Radio` options in the group"},isReadOnly:{table:{category:`State`}},value:{description:`The value of the selected radio in a controlled component`,control:`select`,options:[`opt1`,`opt2`,`opt3`]},defaultValue:{description:`The value of the selected radio in an uncontrolled component`,control:`select`,options:[`opt1`,`opt2`,`opt3`]},orientation:{control:`select`,options:[`vertical`,`horizontal`],description:"Sets `aria-orientation` (and, in right-to-left locales, which way the left and right arrow keys move). It doesn't change the visual layout: the radios always stack vertically.",table:{defaultValue:{summary:`"vertical"`}}},onChange:{action:`onChange`,description:`Called with the selected radio's value when it changes`,table:{category:`Events`}}}},m={args:{label:`Radio Group Label`,children:[(0,f.jsx)(s,{value:`opt1`,children:`Option 1`},`1`),(0,f.jsx)(s,{value:`opt2`,children:`Option 2`},`2`),(0,f.jsx)(s,{value:`opt3`,children:`Option 3`},`3`)]}},h={args:{label:`Radio Group Label`,children:[(0,f.jsx)(s,{value:`opt1`,children:`Option 1`},`1`),(0,f.jsx)(s,{value:`opt2`,isDisabled:!0,children:`Option 2`},`2`),(0,f.jsx)(s,{value:`opt3`,children:`Option 3`},`3`)]}},g={args:{...m.args,defaultValue:`opt2`}},_={args:{...m.args,isInvalid:!0,error:`Please choose an option`}},v={args:{...m.args,isLoading:!0,loadingLabel:`Loading`}},y=[`Primary`,`WithDisabledOptions`,`WithDefaultValue`,`WithError`,`Loading`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Radio Group Label",
    children: [<Radio key="1" value="opt1">
        Option 1
      </Radio>, <Radio key="2" value="opt2">
        Option 2
      </Radio>, <Radio key="3" value="opt3">
        Option 3
      </Radio>]
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Radio Group Label",
    children: [<Radio key="1" value="opt1">
        Option 1
      </Radio>, <Radio key="2" value="opt2" isDisabled>
        Option 2
      </Radio>, <Radio key="3" value="opt3">
        Option 3
      </Radio>]
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    defaultValue: "opt2"
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    isInvalid: true,
    error: "Please choose an option"
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    isLoading: true,
    loadingLabel: "Loading"
  }
}`,...v.parameters?.docs?.source}}}})))()}b();export{v as Loading,m as Primary,g as WithDefaultValue,h as WithDisabledOptions,_ as WithError,y as __namedExportsOrder,p as default};