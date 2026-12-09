import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,r as n}from"./iframe-FIEQ12dw.js";import{c as r,r as i,s as a,t as o}from"./CalendarDate-uasaKF0a.js";import{n as s,t as c}from"./TimeInput.component-fv4TKWNU.js";import{C as l,u,x as d}from"./helpers-B5OrYhd_.js";var f,p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{t(),s(),r(),i(),l(),f=e=>e.replace(/=\{(\d{4}-\d{2}-\d{2}T[^}[]+\[[^\]]+\])\}/g,`={parseZonedDateTime("$1")}`).replace(/=\{(\d{4}-\d{2}-\d{2}T[\d:.]+)\}/g,`={parseDateTime("$1")}`).replace(/=\{(\d{4}-\d{2}-\d{2})\}/g,`={parseDate("$1")}`).replace(/=\{(\d{2}:\d{2}:\d{2}(?:\.\d+)?)\}/g,`={parseTime("$1")}`),p=a(`2025-06-11T10:30:00[America/Denver]`),m={"9:00 AM":new o(9),"12:00 PM":new o(12),"5:00 PM":new o(17),"10:30 AM MDT":p},h={control:`select`,options:Object.keys(m),mapping:m},{placeholder:g,..._}=d,v=n.meta({title:`Inputs/Date & Time/TimeInput`,component:c,parameters:{docs:{source:{transform:f}}},argTypes:{...u,..._,defaultValue:{...h,description:"The initial value of an uncontrolled time input. Accepts a value from `@internationalized/date` library"},onChange:{action:`onChange`,description:`Called when the value changes`,table:{category:`Events`}},value:{...h,description:"The value of the time input. Accepts a `Time` from `@internationalized/date` library"},size:{table:{defaultValue:{summary:`"medium"`}}},granularity:{control:`select`,options:[`hour`,`minute`,`second`],description:`The granularity of the time input`,table:{defaultValue:{summary:`"minute"`}}},hideTimeZone:{description:`Hides the timezone`},shouldForceLeadingZeros:{control:`boolean`,description:`Forces leading zeros on the time input. If this is not set it is determined by the user's locale`},maxValue:{...h,description:"The maximum value of the time input. Accepts a value from `@internationalized/date` library"},minValue:{...h,description:"The minimum value of the time input. Accepts a value from `@internationalized/date` library"},hourCycle:{control:`select`,options:[12,24],description:`Use a 12 or 24 hour cycle`,table:{defaultValue:{summary:`the hour cycle of the user's locale`}}}}}),y=v.story({args:{defaultValue:p,label:`Time input`,hideTimeZone:!0}}),b=v.story({args:{...y.input.args,granularity:`second`}}),x=v.story({args:{...y.input.args,label:`24-Hour Format`,hourCycle:24}}),S=v.story({args:{...y.input.args,label:`Start Time`,isInvalid:!0,error:`Please enter a valid time`}}),C=[`Primary`,`SecondGranularity`,`HourCycle24`,`WithError`],y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    defaultValue: date,
    label: "Time input",
    hideTimeZone: true,
  },
})`,...y.input.parameters?.docs?.source}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    granularity: "second",
  },
})`,...b.input.parameters?.docs?.source}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    label: "24-Hour Format",
    hourCycle: 24,
  },
})`,...x.input.parameters?.docs?.source}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    label: "Start Time",
    isInvalid: true,
    error: "Please enter a valid time",
  },
})`,...S.input.parameters?.docs?.source}}}})))()}w();export{x as HourCycle24,y as Primary,b as SecondGranularity,S as WithError,C as __namedExportsOrder};