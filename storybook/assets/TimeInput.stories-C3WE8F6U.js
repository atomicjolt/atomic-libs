import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{M as t,T as n,g as r,r as i,t as a}from"./CalendarDate-DZHAoc8l.js";import{n as o,t as s}from"./TimeInput.component-DmPGoBLq.js";import{S as c,u as l,w as u}from"./helpers-BR_MiSuH.js";var d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{o(),t(),i(),u(),d=e=>e.replace(/=\{(\d{4}-\d{2}-\d{2}T[^}[]+\[[^\]]+\])\}/g,`={parseZonedDateTime("$1")}`).replace(/=\{(\d{4}-\d{2}-\d{2}T[\d:.]+)\}/g,`={parseDateTime("$1")}`).replace(/=\{(\d{4}-\d{2}-\d{2})\}/g,`={parseDate("$1")}`).replace(/=\{(\d{2}:\d{2}:\d{2}(?:\.\d+)?)\}/g,`={parseTime("$1")}`),f=r(n()),p={"9:00 AM":new a(9),"12:00 PM":new a(12),"5:00 PM":new a(17),Now:f},m={control:`select`,options:Object.keys(p),mapping:p},h={title:`Inputs/Date & Time/TimeInput`,component:s,parameters:{docs:{source:{transform:d}}},argTypes:{...l,...c,placeholder:{table:{disable:!0}},defaultValue:{...m,description:"The initial value of an uncontrolled time input. Accepts a value from `@internationalized/date` library"},onChange:{action:`onChange`,description:`Called when the value changes`,table:{category:`Events`}},value:{...m,description:"The value of the time input. Accepts a `Time` from `@internationalized/date` library"},size:{table:{defaultValue:{summary:`"medium"`}}},granularity:{control:`select`,options:[`hour`,`minute`,`second`],description:`The granularity of the time input`,table:{defaultValue:{summary:`"minute"`}}},hideTimeZone:{description:`Hides the timezone`},shouldForceLeadingZeros:{control:`boolean`,description:`Forces leading zeros on the time input. If this is not set it is determined by the user's locale`},maxValue:{...m,description:"The maximum value of the time input. Accepts a value from `@internationalized/date` library"},minValue:{...m,description:"The minimum value of the time input. Accepts a value from `@internationalized/date` library"},hourCycle:{control:`select`,options:[12,24],description:`Use a 12 or 24 hour cycle`,table:{defaultValue:{summary:`the hour cycle of the user's locale`}}}}},g={args:{defaultValue:f,label:`Time input`,hideTimeZone:!0}},_={args:{...g.args,granularity:`second`}},v={args:{...g.args,label:`24-Hour Format`,hourCycle:24}},y={args:{...g.args,label:`Start Time`,isInvalid:!0,error:`Please enter a valid time`}},b=[`Primary`,`SecondGranularity`,`HourCycle24`,`WithError`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: date,
    label: "Time input",
    hideTimeZone: true
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    granularity: "second"
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    label: "24-Hour Format",
    hourCycle: 24
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    label: "Start Time",
    isInvalid: true,
    error: "Please enter a valid time"
  }
}`,...y.parameters?.docs?.source}}}})))()}x();export{v as HourCycle24,g as Primary,_ as SecondGranularity,y as WithError,b as __namedExportsOrder,h as default};