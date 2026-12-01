import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{lt as t}from"./iframe-CiBAhhf8.js";import{i as n,s as r}from"./CalendarDate-DDfo8Lyt.js";import{n as i,t as a}from"./Button.component-CGXtizLT.js";import{a as o,c as s,f as c,i as l,n as u,o as d,p as f,s as p,t as m,u as h}from"./FormStory-BkSKSvDk.js";import{t as g}from"./lib-B7PzbHqN.js";function _({onSubmit:e}){let t=f({defaultValues:y}),{isDirty:n}=t.formState;return(0,v.jsxs)(h,{...t,onSubmit:e,children:[(0,v.jsx)(s.TextInput,{name:`name`,label:`Name`}),(0,v.jsxs)(s.CustomSelect,{name:`role`,label:`Role`,children:[(0,v.jsx)(s.Item,{id:`teacher`,children:`Teacher`}),(0,v.jsx)(s.Item,{id:`student`,children:`Student`})]}),(0,v.jsxs)(s.MultiSelect,{name:`topics`,label:`Topics`,children:[(0,v.jsx)(s.Item,{id:`news`,children:`News`}),(0,v.jsx)(s.Item,{id:`sports`,children:`Sports`}),(0,v.jsx)(s.Item,{id:`music`,children:`Music`})]}),(0,v.jsx)(s.DatePicker,{name:`startDate`,label:`Start date`}),(0,v.jsx)(s.ToggleSwitch,{name:`newsletter`,children:`Newsletter`}),(0,v.jsxs)(`div`,{style:{display:`flex`,gap:`0.8rem`},children:[(0,v.jsx)(s.SubmitButton,{children:`Save`}),(0,v.jsx)(a,{variant:`secondary`,isDisabled:!n,onPress:()=>t.reset(),children:`Reset`})]})]})}var v,y;function b(){return(b=e((()=>{c(),r(),i(),g(),v=t(),y={name:`Ada Lovelace`,role:`teacher`,topics:[`news`,`music`],startDate:n(`2026-01-12`),newsletter:!0}})))()}var x;function S(){return(S=e((()=>{x=`import { useForm } from "react-hook-form";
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
`})))()}var C,w,T,E;function D(){return(D=e((()=>{b(),S(),o(),C=t(),w={title:`Defaults And Reset`,decorators:[p],parameters:{docs:{page:u,description:{component:`\`defaultValues\` on \`Form\` (or \`useForm\`) fills every input, including dates and selections. Call \`useForm\` yourself and use \`FormProvider\` when you need \`reset\` or other form methods outside the form's children. See [Usage](${m}/Usage).`}}}},T={render:function(){return(0,C.jsx)(_,{onSubmit:d()})},parameters:{docs:l(x)}},E=[`DefaultsAndReset`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    return <DefaultsAndResetExample onSubmit={useStorySubmit()} />;
  },
  parameters: {
    docs: exampleSource(source)
  }
}`,...T.parameters?.docs?.source}}}})))()}D();export{T as DefaultsAndReset,E as __namedExportsOrder,w as default};