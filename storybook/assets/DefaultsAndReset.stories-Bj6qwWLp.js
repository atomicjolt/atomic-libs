import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Ct as t,n,r}from"./iframe-okUocIUP.js";import{c as i,i as a}from"./CalendarDate-C-eTvaQd.js";import{n as o,t as s}from"./Button.component-Bt-tkC4C.js";import{a as c,c as l,f as u,i as d,n as f,o as p,p as m,s as h,t as g,u as _}from"./FormStory-gN7GRfwQ.js";import{t as v}from"./lib-lL355rXY.js";function y({onSubmit:e}){let t=m({defaultValues:x}),{isDirty:n}=t.formState;return(0,b.jsxs)(_,{...t,onSubmit:e,children:[(0,b.jsx)(l.TextInput,{name:`name`,label:`Name`}),(0,b.jsxs)(l.CustomSelect,{name:`role`,label:`Role`,children:[(0,b.jsx)(l.Item,{id:`teacher`,children:`Teacher`}),(0,b.jsx)(l.Item,{id:`student`,children:`Student`})]}),(0,b.jsxs)(l.MultiSelect,{name:`topics`,label:`Topics`,children:[(0,b.jsx)(l.Item,{id:`news`,children:`News`}),(0,b.jsx)(l.Item,{id:`sports`,children:`Sports`}),(0,b.jsx)(l.Item,{id:`music`,children:`Music`})]}),(0,b.jsx)(l.DatePicker,{name:`startDate`,label:`Start date`}),(0,b.jsx)(l.ToggleSwitch,{name:`newsletter`,children:`Newsletter`}),(0,b.jsxs)(`div`,{style:{display:`flex`,gap:`0.8rem`},children:[(0,b.jsx)(l.SubmitButton,{children:`Save`}),(0,b.jsx)(s,{variant:`secondary`,isDisabled:!n,onPress:()=>t.reset(),children:`Reset`})]})]})}var b,x;function S(){return(S=e((()=>{u(),i(),o(),v(),b=t(),x={name:`Ada Lovelace`,role:`teacher`,topics:[`news`,`music`],startDate:a(`2026-01-12`),newsletter:!0}})))()}var C;function w(){return(w=e((()=>{C=`import { useForm } from "react-hook-form";
import { parseDate, type CalendarDate } from "@internationalized/date";
import { Button } from "@atomicjolt/atomic-elements";
import { Form, FormProvider } from "@atomicjolt/forms";

interface Profile {
  name: string;
  role: string;
  topics: string[];
  startDate: CalendarDate;
  newsletter: boolean;
}

const profile: Profile = {
  name: "Ada Lovelace",
  role: "teacher",
  topics: ["news", "music"],
  startDate: parseDate("2026-01-12"),
  newsletter: true,
};

export function DefaultsAndResetExample({ onSubmit }: { onSubmit: (data: Profile) => void }) {
  // Call useForm yourself (with FormProvider) to use reset, formState, etc.
  const methods = useForm<Profile>({ defaultValues: profile });
  const { isDirty } = methods.formState;

  return (
    <FormProvider {...methods} onSubmit={onSubmit}>
      <Form.TextInput name="name" label="Name" />
      <Form.CustomSelect name="role" label="Role">
        <Form.Item id="teacher">Teacher</Form.Item>
        <Form.Item id="student">Student</Form.Item>
      </Form.CustomSelect>
      <Form.MultiSelect name="topics" label="Topics">
        <Form.Item id="news">News</Form.Item>
        <Form.Item id="sports">Sports</Form.Item>
        <Form.Item id="music">Music</Form.Item>
      </Form.MultiSelect>
      <Form.DatePicker name="startDate" label="Start date" />
      <Form.ToggleSwitch name="newsletter">Newsletter</Form.ToggleSwitch>
      <div style={{ display: "flex", gap: "0.8rem" }}>
        <Form.SubmitButton>Save</Form.SubmitButton>
        <Button variant="secondary" isDisabled={!isDirty} onPress={() => methods.reset()}>
          Reset
        </Button>
      </div>
    </FormProvider>
  );
}
`})))()}var T,E,D,O;function k(){return(k=e((()=>{n(),S(),w(),c(),T=t(),E=r.meta({title:`Defaults And Reset`,decorators:[h],parameters:{docs:{page:f,description:{component:`\`defaultValues\` on \`Form\` (or \`useForm\`) fills every input, including dates and selections. Call \`useForm\` yourself and use \`FormProvider\` when you need \`reset\` or other form methods outside the form's children. See [Usage](${g}/Usage).`}}}}),D=E.story({render:function(){return(0,T.jsx)(y,{onSubmit:p()})},parameters:{docs:d(C)}}),O=[`DefaultsAndReset`],D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
  render: function Render() {
    return <DefaultsAndResetExample onSubmit={useStorySubmit()} />;
  },
  parameters: { docs: exampleSource(source) },
})`,...D.input.parameters?.docs?.source}}}})))()}k();export{D as DefaultsAndReset,O as __namedExportsOrder};