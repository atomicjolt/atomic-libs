import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{lt as t}from"./iframe-CBLuKBTp.js";import{a as n,c as r,l as i,n as a,o,r as s,s as c,t as l}from"./FormStory-WY911JLg.js";var u,d,f,p,m,h;function g(){return(g=e((()=>{i(),n(),u=t(),d={title:`Validation`,args:{mode:`onSubmit`},argTypes:{mode:{control:`select`,options:[`onSubmit`,`onBlur`,`onChange`,`onTouched`,`all`],description:"react-hook-form's `mode`: when fields are validated (and errors appear)."}},decorators:[c,(e,{args:t})=>(0,u.jsx)(e,{},t.mode)],parameters:{docs:{page:a,description:{component:`Validation props go on each input. A string \`isRequired\` is the error message. Change \`mode\` in Controls to see when errors appear. Every rule is in the [Validations docs](${l}/Validations).`}}}},f={render:function({mode:e}){return(0,u.jsxs)(r,{mode:e,onSubmit:o(),children:[(0,u.jsx)(r.TextInput,{name:`name`,label:`Name`,isRequired:`Name is required`}),(0,u.jsxs)(r.CustomSelect,{name:`role`,label:`Role`,placeholder:`Choose a role`,isRequired:`Pick a role`,children:[(0,u.jsx)(r.Item,{id:`teacher`,children:`Teacher`}),(0,u.jsx)(r.Item,{id:`student`,children:`Student`})]}),(0,u.jsx)(r.CheckBox,{name:`terms`,isRequired:`You must accept the terms`,children:`I accept the terms`}),(0,u.jsx)(r.SubmitButton,{children:`Submit`})]})},parameters:{docs:s("`isRequired` with a message. Submit empty to see the errors.")}},p={render:function({mode:e}){return(0,u.jsxs)(r,{mode:e,onSubmit:o(),children:[(0,u.jsx)(r.TextInput,{name:`username`,label:`Username`,message:`3–16 lowercase letters or numbers`,minLength:{value:3,message:`At least 3 characters`},maxLength:{value:16,message:`At most 16 characters`},pattern:{value:/^[a-z0-9]*$/,message:`Only lowercase letters and numbers`}}),(0,u.jsx)(r.NumberInput,{name:`age`,label:`Age`,minValue:{value:13,message:`You must be 13 or older`},maxValue:{value:120,message:`That doesn't look right`}}),(0,u.jsx)(r.TextInput,{name:`email`,label:`Email`,validate:e=>!e||e.endsWith(`.edu`)||`Use your school email (ending in .edu)`}),(0,u.jsx)(r.SubmitButton,{children:`Submit`})]})},parameters:{jsx:{showFunctions:!0},docs:s("`minLength`, `maxLength`, `pattern`, `minValue` and `maxValue` take a value and a message. `validate` takes a function that returns `true` or an error message.")}},m={render:function({mode:e}){return(0,u.jsxs)(r,{mode:e,onSubmit:o(),children:[(0,u.jsx)(r.TextInput,{name:`password`,label:`Password`,type:`password`,isRequired:`Enter a password`,deps:[`confirm`]}),(0,u.jsx)(r.TextInput,{name:`confirm`,label:`Confirm password`,type:`password`,validate:(e,t)=>e===t.password||`Passwords don't match`}),(0,u.jsx)(r.SubmitButton,{children:`Submit`})]})},parameters:{jsx:{showFunctions:!0},docs:s("`validate` receives every form value as its second argument. `deps` on the password re-validates the confirmation when the password changes.")}},h=[`Required`,`Rules`,`CrossField`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: function Render({
    mode
  }) {
    return <Form mode={mode} onSubmit={useStorySubmit()}>
        <Form.TextInput name="name" label="Name" isRequired="Name is required" />
        <Form.CustomSelect name="role" label="Role" placeholder="Choose a role" isRequired="Pick a role">
          <Form.Item id="teacher">Teacher</Form.Item>
          <Form.Item id="student">Student</Form.Item>
        </Form.CustomSelect>
        <Form.CheckBox name="terms" isRequired="You must accept the terms">
          I accept the terms
        </Form.CheckBox>
        <Form.SubmitButton>Submit</Form.SubmitButton>
      </Form>;
  },
  parameters: {
    docs: describe("\`isRequired\` with a message. Submit empty to see the errors.")
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: function Render({
    mode
  }) {
    return <Form mode={mode} onSubmit={useStorySubmit()}>
        <Form.TextInput name="username" label="Username" message="3–16 lowercase letters or numbers" minLength={{
        value: 3,
        message: "At least 3 characters"
      }} maxLength={{
        value: 16,
        message: "At most 16 characters"
      }} pattern={{
        value: /^[a-z0-9]*$/,
        message: "Only lowercase letters and numbers"
      }} />
        <Form.NumberInput name="age" label="Age" minValue={{
        value: 13,
        message: "You must be 13 or older"
      }} maxValue={{
        value: 120,
        message: "That doesn't look right"
      }} />
        <Form.TextInput name="email" label="Email" validate={(value?: string) => !value || value.endsWith(".edu") || "Use your school email (ending in .edu)"} />
        <Form.SubmitButton>Submit</Form.SubmitButton>
      </Form>;
  },
  parameters: {
    // Print \`validate\` functions in the snippet instead of a placeholder.
    jsx: {
      showFunctions: true
    },
    docs: describe("\`minLength\`, \`maxLength\`, \`pattern\`, \`minValue\` and \`maxValue\` take a value and a message. \`validate\` takes a function that returns \`true\` or an error message.")
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: function Render({
    mode
  }) {
    return <Form mode={mode} onSubmit={useStorySubmit()}>
        <Form.TextInput name="password" label="Password" type="password" isRequired="Enter a password" deps={["confirm"]} />
        <Form.TextInput name="confirm" label="Confirm password" type="password" validate={(value: string | undefined, values) => value === values.password || "Passwords don't match"} />
        <Form.SubmitButton>Submit</Form.SubmitButton>
      </Form>;
  },
  parameters: {
    jsx: {
      showFunctions: true
    },
    docs: describe("\`validate\` receives every form value as its second argument. \`deps\` on the password re-validates the confirmation when the password changes.")
  }
}`,...m.parameters?.docs?.source}}}})))()}g();export{m as CrossField,f as Required,p as Rules,h as __namedExportsOrder,d as default};