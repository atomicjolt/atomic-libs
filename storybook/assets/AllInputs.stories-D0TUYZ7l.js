import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{dt as t,n,r}from"./iframe-C6lAKzM7.js";import{n as i,t as a}from"./MaterialIcon.component-BbQ5YXTE.js";import{n as o,t as s}from"./Button.component-BGBG2Jmo.js";import{n as c,t as l}from"./Popover.component-DqxPjkd5.js";import{n as u,t as d}from"./SelectField.component-Dln2TQ3U.js";import{n as f,t as p}from"./ListBox.component-C0izQeH6.js";import{n as m,t as h}from"./ComboInput.component-DnBgJyj8.js";import{n as g,t as _}from"./DateField-jMQ7Fava.js";import{n as v,t as y}from"./ChipGroupField.component-CNKD8Rmk.js";import{a as b,c as x,i as S,n as C,o as w,s as T,t as E}from"./FormStory-Djqw00im.js";import{t as D}from"./lib-BuwqYAnm.js";function O({onSubmit:e}){return(0,k.jsxs)(x,{onSubmit:e,defaultValues:{plan:`free`},children:[(0,k.jsx)(x.TextInput,{name:`name`,label:`Text input`}),(0,k.jsx)(x.TextAreaInput,{name:`bio`,label:`Text area`}),(0,k.jsx)(x.NumberInput,{name:`age`,label:`Number input`}),(0,k.jsx)(x.SearchInput,{name:`search`,label:`Search input`}),(0,k.jsx)(x.CheckBox,{name:`terms`,children:`Checkbox`}),(0,k.jsx)(x.ToggleSwitch,{name:`newsletter`,children:`Toggle switch`}),(0,k.jsxs)(x.RadioGroup,{name:`plan`,label:`Radio group`,children:[(0,k.jsx)(x.Radio,{value:`free`,children:`Free`}),(0,k.jsx)(x.Radio,{value:`pro`,children:`Pro`})]}),(0,k.jsxs)(x.CustomSelect,{name:`role`,label:`Custom select`,placeholder:`Choose a role`,children:[(0,k.jsx)(x.Item,{id:`teacher`,children:`Teacher`}),(0,k.jsx)(x.Item,{id:`student`,children:`Student`})]}),(0,k.jsxs)(x.ComboBox,{name:`country`,label:`Combo box`,children:[(0,k.jsx)(x.Item,{id:`ca`,children:`Canada`}),(0,k.jsx)(x.Item,{id:`mx`,children:`Mexico`}),(0,k.jsx)(x.Item,{id:`us`,children:`United States`})]}),(0,k.jsxs)(x.MultiSelect,{name:`topics`,label:`Multi select`,children:[(0,k.jsx)(x.Item,{id:`news`,children:`News`}),(0,k.jsx)(x.Item,{id:`sports`,children:`Sports`}),(0,k.jsx)(x.Item,{id:`music`,children:`Music`})]}),(0,k.jsxs)(x.ChipGroup,{name:`interests`,label:`Chip group`,children:[(0,k.jsx)(x.Item,{id:`art`,children:`Art`}),(0,k.jsx)(x.Item,{id:`science`,children:`Science`})]}),(0,k.jsx)(x.DatePicker,{name:`startDate`,label:`Date picker`}),(0,k.jsx)(x.DateInput,{name:`birthday`,label:`Date input`}),(0,k.jsx)(x.TimeInput,{name:`meetingTime`,label:`Time input`}),(0,k.jsx)(x.FileInput,{name:`avatar`,label:`File input`,acceptedFileTypes:[`image/*`]}),(0,k.jsxs)(x.DateField,{name:`dueDate`,children:[(0,k.jsx)(x.Label,{children:`Date field`}),(0,k.jsx)(h,{padding:`both`,children:(0,k.jsx)(_.Segments,{children:(e,t)=>(0,k.jsx)(_.Segment,{index:t},t)})})]}),(0,k.jsxs)(x.SelectField,{name:`color`,children:[(0,k.jsx)(x.Label,{children:`Select field`}),(0,k.jsxs)(s,{variant:`dropdown`,children:[(0,k.jsx)(d.Value,{placeholder:`Choose a color`}),(0,k.jsx)(a,{icon:`arrow_drop_down`,style:{marginLeft:`auto`}})]}),(0,k.jsx)(l,{children:(0,k.jsxs)(p,{children:[(0,k.jsx)(x.Item,{id:`red`,children:`Red`}),(0,k.jsx)(x.Item,{id:`blue`,children:`Blue`})]})})]}),(0,k.jsxs)(x.ChipGroupField,{name:`tags`,selectionMode:`single`,children:[(0,k.jsx)(x.Label,{children:`Chip group field`}),(0,k.jsxs)(y.List,{children:[(0,k.jsx)(x.Item,{id:`bug`,children:`Bug`}),(0,k.jsx)(x.Item,{id:`feature`,children:`Feature`})]})]}),(0,k.jsx)(x.SubmitButton,{children:`Submit`})]})}var k;function A(){return(A=e((()=>{o(),v(),m(),g(),f(),i(),c(),u(),D(),k=t()})))()}var j;function M(){return(M=e((()=>{j=`import {
  Button,
  ChipGroupField,
  ComboInput,
  DateField,
  ListBox,
  MaterialIcon,
  Popover,
  SelectField,
} from "@atomicjolt/atomic-elements";
import { Form } from "@atomicjolt/forms";

export function AllInputsExample({ onSubmit }: { onSubmit: (data: object) => void }) {
  return (
    <Form onSubmit={onSubmit} defaultValues={{ plan: "free" }}>
      <Form.TextInput name="name" label="Text input" />
      <Form.TextAreaInput name="bio" label="Text area" />
      <Form.NumberInput name="age" label="Number input" />
      <Form.SearchInput name="search" label="Search input" />
      <Form.CheckBox name="terms">Checkbox</Form.CheckBox>
      <Form.ToggleSwitch name="newsletter">Toggle switch</Form.ToggleSwitch>
      <Form.RadioGroup name="plan" label="Radio group">
        <Form.Radio value="free">Free</Form.Radio>
        <Form.Radio value="pro">Pro</Form.Radio>
      </Form.RadioGroup>
      <Form.CustomSelect name="role" label="Custom select" placeholder="Choose a role">
        <Form.Item id="teacher">Teacher</Form.Item>
        <Form.Item id="student">Student</Form.Item>
      </Form.CustomSelect>
      <Form.ComboBox name="country" label="Combo box">
        <Form.Item id="ca">Canada</Form.Item>
        <Form.Item id="mx">Mexico</Form.Item>
        <Form.Item id="us">United States</Form.Item>
      </Form.ComboBox>
      <Form.MultiSelect name="topics" label="Multi select">
        <Form.Item id="news">News</Form.Item>
        <Form.Item id="sports">Sports</Form.Item>
        <Form.Item id="music">Music</Form.Item>
      </Form.MultiSelect>
      <Form.ChipGroup name="interests" label="Chip group">
        <Form.Item id="art">Art</Form.Item>
        <Form.Item id="science">Science</Form.Item>
      </Form.ChipGroup>
      <Form.DatePicker name="startDate" label="Date picker" />
      <Form.DateInput name="birthday" label="Date input" />
      <Form.TimeInput name="meetingTime" label="Time input" />
      <Form.FileInput name="avatar" label="File input" acceptedFileTypes={["image/*"]} />

      {/* Composed fields: arrange the parts yourself */}
      <Form.DateField name="dueDate">
        <Form.Label>Date field</Form.Label>
        <ComboInput padding="both">
          <DateField.Segments>
            {(_, index) => <DateField.Segment key={index} index={index} />}
          </DateField.Segments>
        </ComboInput>
      </Form.DateField>
      <Form.SelectField name="color">
        <Form.Label>Select field</Form.Label>
        <Button variant="dropdown">
          <SelectField.Value placeholder="Choose a color" />
          <MaterialIcon icon="arrow_drop_down" style={{ marginLeft: "auto" }} />
        </Button>
        <Popover>
          <ListBox>
            <Form.Item id="red">Red</Form.Item>
            <Form.Item id="blue">Blue</Form.Item>
          </ListBox>
        </Popover>
      </Form.SelectField>
      <Form.ChipGroupField name="tags" selectionMode="single">
        <Form.Label>Chip group field</Form.Label>
        <ChipGroupField.List>
          <Form.Item id="bug">Bug</Form.Item>
          <Form.Item id="feature">Feature</Form.Item>
        </ChipGroupField.List>
      </Form.ChipGroupField>

      <Form.SubmitButton>Submit</Form.SubmitButton>
    </Form>
  );
}
`})))()}var N,P,F,I;function L(){return(L=e((()=>{n(),A(),M(),b(),N=t(),P=r.meta({title:`All Inputs`,decorators:[T],parameters:{docs:{page:C,description:{component:`Every \`Form.*\` input in one form. Submit to see what each stores: text and numbers as-is, dates and times as \`@internationalized/date\` values, single selections as a key, multiple selections as an array of keys, and files as a \`File\`. See [Components](${E}/Components).`}}}}),F=P.story({render:function(){return(0,N.jsx)(O,{onSubmit:w()})},parameters:{docs:S(j)}}),I=[`AllInputs`],F.input.parameters={...F.input.parameters,docs:{...F.input.parameters?.docs,source:{originalSource:`meta.story({
  render: function Render() {
    return <AllInputsExample onSubmit={useStorySubmit()} />;
  },
  parameters: { docs: exampleSource(source) },
})`,...F.input.parameters?.docs?.source}}}})))()}L();export{F as AllInputs,I as __namedExportsOrder};