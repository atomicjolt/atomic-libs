import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{lt as t}from"./iframe-D2iqttqn.js";import{n,t as r}from"./MaterialIcon.component-C8BI1JCr.js";import{n as i,t as a}from"./Button.component-B3twPqUc.js";import{n as o,t as s}from"./Popover.component-D-BvT5oO.js";import{n as c,t as l}from"./SelectField.component-CN7k7Gaf.js";import{n as u,t as d}from"./ListBox.component-B0XLR5eq.js";import{n as f,t as p}from"./ComboInput.component-BsG9AWca.js";import{n as m,t as h}from"./DateField-5LRYp-9L.js";import{n as g,t as _}from"./ChipGroupField.component-Dob2NW4I.js";import{a as v,c as y,i as b,n as x,o as S,s as C,t as w}from"./FormStory-Cmp8lHWr.js";import{t as T}from"./lib-B3LZHG_M.js";function E({onSubmit:e}){return(0,D.jsxs)(y,{onSubmit:e,defaultValues:{plan:`free`},children:[(0,D.jsx)(y.TextInput,{name:`name`,label:`Text input`}),(0,D.jsx)(y.TextAreaInput,{name:`bio`,label:`Text area`}),(0,D.jsx)(y.NumberInput,{name:`age`,label:`Number input`}),(0,D.jsx)(y.SearchInput,{name:`search`,label:`Search input`}),(0,D.jsx)(y.CheckBox,{name:`terms`,children:`Checkbox`}),(0,D.jsx)(y.ToggleSwitch,{name:`newsletter`,children:`Toggle switch`}),(0,D.jsxs)(y.RadioGroup,{name:`plan`,label:`Radio group`,children:[(0,D.jsx)(y.Radio,{value:`free`,children:`Free`}),(0,D.jsx)(y.Radio,{value:`pro`,children:`Pro`})]}),(0,D.jsxs)(y.CustomSelect,{name:`role`,label:`Custom select`,placeholder:`Choose a role`,children:[(0,D.jsx)(y.Item,{id:`teacher`,children:`Teacher`}),(0,D.jsx)(y.Item,{id:`student`,children:`Student`})]}),(0,D.jsxs)(y.ComboBox,{name:`country`,label:`Combo box`,children:[(0,D.jsx)(y.Item,{id:`ca`,children:`Canada`}),(0,D.jsx)(y.Item,{id:`mx`,children:`Mexico`}),(0,D.jsx)(y.Item,{id:`us`,children:`United States`})]}),(0,D.jsxs)(y.MultiSelect,{name:`topics`,label:`Multi select`,children:[(0,D.jsx)(y.Item,{id:`news`,children:`News`}),(0,D.jsx)(y.Item,{id:`sports`,children:`Sports`}),(0,D.jsx)(y.Item,{id:`music`,children:`Music`})]}),(0,D.jsxs)(y.ChipGroup,{name:`interests`,label:`Chip group`,children:[(0,D.jsx)(y.Item,{id:`art`,children:`Art`}),(0,D.jsx)(y.Item,{id:`science`,children:`Science`})]}),(0,D.jsx)(y.DatePicker,{name:`startDate`,label:`Date picker`}),(0,D.jsx)(y.DateInput,{name:`birthday`,label:`Date input`}),(0,D.jsx)(y.TimeInput,{name:`meetingTime`,label:`Time input`}),(0,D.jsx)(y.FileInput,{name:`avatar`,label:`File input`,acceptedFileTypes:[`image/*`]}),(0,D.jsxs)(y.DateField,{name:`dueDate`,children:[(0,D.jsx)(y.Label,{children:`Date field`}),(0,D.jsx)(p,{padding:`both`,children:(0,D.jsx)(h.Segments,{children:(e,t)=>(0,D.jsx)(h.Segment,{index:t},t)})})]}),(0,D.jsxs)(y.SelectField,{name:`color`,children:[(0,D.jsx)(y.Label,{children:`Select field`}),(0,D.jsxs)(a,{variant:`dropdown`,children:[(0,D.jsx)(l.Value,{placeholder:`Choose a color`}),(0,D.jsx)(r,{icon:`arrow_drop_down`,style:{marginLeft:`auto`}})]}),(0,D.jsx)(s,{children:(0,D.jsxs)(d,{children:[(0,D.jsx)(y.Item,{id:`red`,children:`Red`}),(0,D.jsx)(y.Item,{id:`blue`,children:`Blue`})]})})]}),(0,D.jsxs)(y.ChipGroupField,{name:`tags`,selectionMode:`single`,children:[(0,D.jsx)(y.Label,{children:`Chip group field`}),(0,D.jsxs)(_.List,{children:[(0,D.jsx)(y.Item,{id:`bug`,children:`Bug`}),(0,D.jsx)(y.Item,{id:`feature`,children:`Feature`})]})]}),(0,D.jsx)(y.SubmitButton,{children:`Submit`})]})}var D;function O(){return(O=e((()=>{i(),g(),f(),m(),u(),n(),o(),c(),T(),D=t()})))()}var k;function A(){return(A=e((()=>{k=`import {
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
`})))()}var j,M,N,P;function F(){return(F=e((()=>{O(),A(),v(),j=t(),M={title:`All Inputs`,decorators:[C],parameters:{docs:{page:x,description:{component:`Every \`Form.*\` input in one form. Submit to see what each stores: text and numbers as-is, dates and times as \`@internationalized/date\` values, single selections as a key, multiple selections as an array of keys, and files as a \`File\`. See [Components](${w}/Components).`}}}},N={render:function(){return(0,j.jsx)(E,{onSubmit:S()})},parameters:{docs:b(k)}},P=[`AllInputs`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    return <AllInputsExample onSubmit={useStorySubmit()} />;
  },
  parameters: {
    docs: exampleSource(source)
  }
}`,...N.parameters?.docs?.source}}}})))()}F();export{N as AllInputs,P as __namedExportsOrder,M as default};