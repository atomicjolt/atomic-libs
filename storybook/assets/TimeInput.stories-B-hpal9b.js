import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{n as t,r as n}from"./iframe-C6lAKzM7.js";import{M as r,T as i,g as a,r as o,t as s}from"./CalendarDate-3j2I1lwM.js";import{n as c,t as l}from"./TimeInput.component-D5DGffqf.js";import{C as u,u as d,x as f}from"./helpers-CFTmSY9M.js";var p,m,h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{t(),c(),r(),o(),u(),p=e=>e.replace(/=\{(\d{4}-\d{2}-\d{2}T[^}[]+\[[^\]]+\])\}/g,`={parseZonedDateTime("$1")}`).replace(/=\{(\d{4}-\d{2}-\d{2}T[\d:.]+)\}/g,`={parseDateTime("$1")}`).replace(/=\{(\d{4}-\d{2}-\d{2})\}/g,`={parseDate("$1")}`).replace(/=\{(\d{2}:\d{2}:\d{2}(?:\.\d+)?)\}/g,`={parseTime("$1")}`),m=a(i()),h={"9:00 AM":new s(9),"12:00 PM":new s(12),"5:00 PM":new s(17),Now:m},g={control:`select`,options:Object.keys(h),mapping:h},{placeholder:_,...v}=f,y=n.meta({title:`Inputs/Date & Time/TimeInput`,component:l,parameters:{docs:{source:{transform:p}}},argTypes:{...d,...v,defaultValue:{...g,description:"The initial value of an uncontrolled time input. Accepts a value from `@internationalized/date` library"},onChange:{action:`onChange`,description:`Called when the value changes`,table:{category:`Events`}},value:{...g,description:"The value of the time input. Accepts a `Time` from `@internationalized/date` library"},size:{table:{defaultValue:{summary:`"medium"`}}},granularity:{control:`select`,options:[`hour`,`minute`,`second`],description:`The granularity of the time input`,table:{defaultValue:{summary:`"minute"`}}},hideTimeZone:{description:`Hides the timezone`},shouldForceLeadingZeros:{control:`boolean`,description:`Forces leading zeros on the time input. If this is not set it is determined by the user's locale`},maxValue:{...g,description:"The maximum value of the time input. Accepts a value from `@internationalized/date` library"},minValue:{...g,description:"The minimum value of the time input. Accepts a value from `@internationalized/date` library"},hourCycle:{control:`select`,options:[12,24],description:`Use a 12 or 24 hour cycle`,table:{defaultValue:{summary:`the hour cycle of the user's locale`}}}}}),b=y.story({args:{defaultValue:m,label:`Time input`,hideTimeZone:!0}}),x=y.story({args:{...b.input.args,granularity:`second`}}),S=y.story({args:{...b.input.args,label:`24-Hour Format`,hourCycle:24}}),C=y.story({args:{...b.input.args,label:`Start Time`,isInvalid:!0,error:`Please enter a valid time`}}),w=[`Primary`,`SecondGranularity`,`HourCycle24`,`WithError`],b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    defaultValue: date,
    label: "Time input",
    hideTimeZone: true,
  },
})`,...b.input.parameters?.docs?.source}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    granularity: "second",
  },
})`,...x.input.parameters?.docs?.source}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    label: "24-Hour Format",
    hourCycle: 24,
  },
})`,...S.input.parameters?.docs?.source}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    label: "Start Time",
    isInvalid: true,
    error: "Please enter a valid time",
  },
})`,...C.input.parameters?.docs?.source}}}})))()}T();export{S as HourCycle24,b as Primary,x as SecondGranularity,C as WithError,w as __namedExportsOrder};