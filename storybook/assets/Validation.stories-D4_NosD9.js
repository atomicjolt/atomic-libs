import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{dt as t,n,r}from"./iframe-CW8RFhQs.js";import{a as i,c as a,l as o,n as s,o as c,r as l,s as u,t as d}from"./FormStory-DrNOD_uj.js";var f,p,m,h,g,_;function v(){return(v=e((()=>{n(),o(),i(),f=t(),p=r.type().meta({title:`Validation`,args:{mode:`onSubmit`},argTypes:{mode:{control:`select`,options:[`onSubmit`,`onBlur`,`onChange`,`onTouched`,`all`],description:"react-hook-form's `mode`: when fields are validated (and errors appear)."}},decorators:[u,(e,{args:t})=>(0,f.jsx)(e,{},t.mode)],parameters:{docs:{page:s,description:{component:`Validation props go on each input. A string \`isRequired\` is the error message. Change \`mode\` in Controls to see when errors appear. Every rule is in the [Validations docs](${d}/Validations).`}}}}),m=p.story({render:function({mode:e}){return(0,f.jsxs)(a,{mode:e,onSubmit:c(),children:[(0,f.jsx)(a.TextInput,{name:`name`,label:`Name`,isRequired:`Name is required`}),(0,f.jsxs)(a.CustomSelect,{name:`role`,label:`Role`,placeholder:`Choose a role`,isRequired:`Pick a role`,children:[(0,f.jsx)(a.Item,{id:`teacher`,children:`Teacher`}),(0,f.jsx)(a.Item,{id:`student`,children:`Student`})]}),(0,f.jsx)(a.CheckBox,{name:`terms`,isRequired:`You must accept the terms`,children:`I accept the terms`}),(0,f.jsx)(a.SubmitButton,{children:`Submit`})]})},parameters:{docs:l("`isRequired` with a message. Submit empty to see the errors.")}}),h=p.story({render:function({mode:e}){return(0,f.jsxs)(a,{mode:e,onSubmit:c(),children:[(0,f.jsx)(a.TextInput,{name:`username`,label:`Username`,message:`3–16 lowercase letters or numbers`,minLength:{value:3,message:`At least 3 characters`},maxLength:{value:16,message:`At most 16 characters`},pattern:{value:/^[a-z0-9]*$/,message:`Only lowercase letters and numbers`}}),(0,f.jsx)(a.NumberInput,{name:`age`,label:`Age`,minValue:{value:13,message:`You must be 13 or older`},maxValue:{value:120,message:`That doesn't look right`}}),(0,f.jsx)(a.TextInput,{name:`email`,label:`Email`,validate:e=>!e||e.endsWith(`.edu`)||`Use your school email (ending in .edu)`}),(0,f.jsx)(a.SubmitButton,{children:`Submit`})]})},parameters:{jsx:{showFunctions:!0},docs:l("`minLength`, `maxLength`, `pattern`, `minValue` and `maxValue` take a value and a message. `validate` takes a function that returns `true` or an error message.")}}),g=p.story({render:function({mode:e}){return(0,f.jsxs)(a,{mode:e,onSubmit:c(),children:[(0,f.jsx)(a.TextInput,{name:`password`,label:`Password`,type:`password`,isRequired:`Enter a password`,deps:[`confirm`]}),(0,f.jsx)(a.TextInput,{name:`confirm`,label:`Confirm password`,type:`password`,validate:(e,t)=>e===t.password||`Passwords don't match`}),(0,f.jsx)(a.SubmitButton,{children:`Submit`})]})},parameters:{jsx:{showFunctions:!0},docs:l("`validate` receives every form value as its second argument. `deps` on the password re-validates the confirmation when the password changes.")}}),_=[`Required`,`Rules`,`CrossField`],m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  render: function Render({ mode }) {
    return (
      <Form mode={mode} onSubmit={useStorySubmit()}>
        <Form.TextInput
          name="name"
          label="Name"
          isRequired="Name is required"
        />
        <Form.CustomSelect
          name="role"
          label="Role"
          placeholder="Choose a role"
          isRequired="Pick a role"
        >
          <Form.Item id="teacher">Teacher</Form.Item>
          <Form.Item id="student">Student</Form.Item>
        </Form.CustomSelect>
        <Form.CheckBox name="terms" isRequired="You must accept the terms">
          I accept the terms
        </Form.CheckBox>
        <Form.SubmitButton>Submit</Form.SubmitButton>
      </Form>
    );
  },
  parameters: {
    docs: describe(
      "\`isRequired\` with a message. Submit empty to see the errors."
    ),
  },
})`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  render: function Render({ mode }) {
    return (
      <Form mode={mode} onSubmit={useStorySubmit()}>
        <Form.TextInput
          name="username"
          label="Username"
          message="3–16 lowercase letters or numbers"
          minLength={{ value: 3, message: "At least 3 characters" }}
          maxLength={{ value: 16, message: "At most 16 characters" }}
          pattern={{
            value: /^[a-z0-9]*$/,
            message: "Only lowercase letters and numbers",
          }}
        />
        <Form.NumberInput
          name="age"
          label="Age"
          minValue={{ value: 13, message: "You must be 13 or older" }}
          maxValue={{ value: 120, message: "That doesn't look right" }}
        />
        <Form.TextInput
          name="email"
          label="Email"
          validate={(value?: string) =>
            !value ||
            value.endsWith(".edu") ||
            "Use your school email (ending in .edu)"
          }
        />
        <Form.SubmitButton>Submit</Form.SubmitButton>
      </Form>
    );
  },
  parameters: {
    // Print \`validate\` functions in the snippet instead of a placeholder.
    jsx: { showFunctions: true },
    docs: describe(
      "\`minLength\`, \`maxLength\`, \`pattern\`, \`minValue\` and \`maxValue\` take a value and a message. \`validate\` takes a function that returns \`true\` or an error message."
    ),
  },
})`,...h.input.parameters?.docs?.source}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  render: function Render({ mode }) {
    return (
      <Form mode={mode} onSubmit={useStorySubmit()}>
        <Form.TextInput
          name="password"
          label="Password"
          type="password"
          isRequired="Enter a password"
          deps={["confirm"]}
        />
        <Form.TextInput
          name="confirm"
          label="Confirm password"
          type="password"
          validate={(value: string | undefined, values) =>
            value === values.password || "Passwords don't match"
          }
        />
        <Form.SubmitButton>Submit</Form.SubmitButton>
      </Form>
    );
  },
  parameters: {
    jsx: { showFunctions: true },
    docs: describe(
      "\`validate\` receives every form value as its second argument. \`deps\` on the password re-validates the confirmation when the password changes."
    ),
  },
})`,...g.input.parameters?.docs?.source}}}})))()}v();export{g as CrossField,m as Required,h as Rules,_ as __namedExportsOrder};