import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,r as n}from"./iframe-DUNBFU4O.js";import{c as r,r as i,s as a,t as o}from"./CalendarDate-DkDkid8X.js";import{n as s,t as c}from"./TimeInput.component-CAqAsh1g.js";var l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{t(),s(),r(),i(),l=e=>e.replace(/=\{(\d{4}-\d{2}-\d{2}T[^}[]+\[[^\]]+\])\}/g,`={parseZonedDateTime("$1")}`).replace(/=\{(\d{4}-\d{2}-\d{2}T[\d:.]+)\}/g,`={parseDateTime("$1")}`).replace(/=\{(\d{4}-\d{2}-\d{2})\}/g,`={parseDate("$1")}`).replace(/=\{(\d{2}:\d{2}:\d{2}(?:\.\d+)?)\}/g,`={parseTime("$1")}`),u=a(`2025-06-11T10:30:00[America/Denver]`),d={"9:00 AM":new o(9),"12:00 PM":new o(12),"5:00 PM":new o(17),"10:30 AM MDT":u},f={control:`select`,options:Object.keys(d),mapping:d},p=n.meta({title:`Inputs/Date & Time/TimeInput`,component:c,parameters:{docs:{source:{transform:l}}},argTypes:{defaultValue:{...f,description:"The initial value of an uncontrolled time input. Accepts a value from `@internationalized/date` library"},onChange:{action:`onChange`,description:`Called when the value changes`,table:{category:`Events`}},value:{...f,description:"The value of the time input. Accepts a `Time` from `@internationalized/date` library"},size:{table:{defaultValue:{summary:`"medium"`}}},granularity:{control:`select`,options:[`hour`,`minute`,`second`],description:`The granularity of the time input`,table:{defaultValue:{summary:`"minute"`}}},hideTimeZone:{description:`Hides the timezone`},shouldForceLeadingZeros:{control:`boolean`,description:`Forces leading zeros on the time input. If this is not set it is determined by the user's locale`},maxValue:{...f,description:"The maximum value of the time input. Accepts a value from `@internationalized/date` library"},minValue:{...f,description:"The minimum value of the time input. Accepts a value from `@internationalized/date` library"},hourCycle:{control:`select`,options:[12,24],description:`Use a 12 or 24 hour cycle`,table:{defaultValue:{summary:`the hour cycle of the user's locale`}}}}}),m=p.story({args:{defaultValue:u,label:`Time input`,hideTimeZone:!0}}),h=p.story({args:{...m.input.args,granularity:`second`}}),g=p.story({args:{...m.input.args,label:`24-Hour Format`,hourCycle:24}}),_=p.story({args:{...m.input.args,label:`Start Time`,isInvalid:!0,error:`Please enter a valid time`}}),v=[`Primary`,`SecondGranularity`,`HourCycle24`,`WithError`],m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    defaultValue: date,
    label: "Time input",
    hideTimeZone: true,
  },
})`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    granularity: "second",
  },
})`,...h.input.parameters?.docs?.source}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    label: "24-Hour Format",
    hourCycle: 24,
  },
})`,...g.input.parameters?.docs?.source}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    label: "Start Time",
    isInvalid: true,
    error: "Please enter a valid time",
  },
})`,..._.input.parameters?.docs?.source}}}})))()}y();export{g as HourCycle24,m as Primary,h as SecondGranularity,_ as WithError,v as __namedExportsOrder};