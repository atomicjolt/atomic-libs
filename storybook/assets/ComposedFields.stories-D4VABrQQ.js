import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{lt as t}from"./iframe-D2iqttqn.js";import{a as n,c as r,l as i,n as a,o,r as s,s as c,t as l}from"./FormStory-Cmp8lHWr.js";var u,d,f,p,m;function h(){return(h=e((()=>{i(),n(),u=t(),d={title:`Composed Fields`,decorators:[c],parameters:{docs:{page:a,description:{component:`Every input comes in two styles. All-in-one inputs (\`Form.TextInput\`) take \`label\`, \`message\` and show errors themselves. Composed fields (\`Form.TextField\`) let you arrange \`Form.Label\`, \`Form.Input\`, \`Form.Message\` and \`Form.ErrorMessage\` yourself. See [Components](${l}/Components).`}}}},f={render:function(){return(0,u.jsxs)(r,{onSubmit:o(),children:[(0,u.jsx)(r.TextInput,{name:`allInOne`,label:`All-in-one`,message:`Form.TextInput`,isRequired:`This field is required`}),(0,u.jsxs)(r.TextField,{name:`composed`,isRequired:`This field is required`,children:[(0,u.jsx)(r.Label,{children:`Composed`}),(0,u.jsx)(r.Message,{children:`Form.TextField, with the message above the input`}),(0,u.jsx)(r.Input,{}),(0,u.jsx)(r.ErrorMessage,{})]}),(0,u.jsx)(r.SubmitButton,{children:`Submit`})]})},parameters:{docs:s("The same required field both ways. Submit empty: inside a composed field, `<Form.ErrorMessage />` with no children shows the field's validation message.")}},p={render:function(){return(0,u.jsxs)(r,{onSubmit:o(),children:[(0,u.jsxs)(r.NumberField,{name:`seats`,isRequired:`Seats is required`,minValue:{value:1,message:`At least 1`},children:[(0,u.jsx)(r.Label,{children:`Seats`}),(0,u.jsx)(r.Input,{}),(0,u.jsx)(r.ErrorMessage,{children:`Enter how many seats you need (1 or more)`})]}),(0,u.jsx)(r.SubmitButton,{children:`Submit`})]})},parameters:{docs:s("Children of `Form.ErrorMessage` replace the validation message.")}},m=[`SideBySide`,`CustomErrorText`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    return <Form onSubmit={useStorySubmit()}>
        <Form.TextInput name="allInOne" label="All-in-one" message="Form.TextInput" isRequired="This field is required" />
        <Form.TextField name="composed" isRequired="This field is required">
          <Form.Label>Composed</Form.Label>
          <Form.Message>Form.TextField, with the message above the input</Form.Message>
          <Form.Input />
          <Form.ErrorMessage />
        </Form.TextField>
        <Form.SubmitButton>Submit</Form.SubmitButton>
      </Form>;
  },
  parameters: {
    docs: describe("The same required field both ways. Submit empty: inside a composed field, \`<Form.ErrorMessage />\` with no children shows the field's validation message.")
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    return <Form onSubmit={useStorySubmit()}>
        <Form.NumberField name="seats" isRequired="Seats is required" minValue={{
        value: 1,
        message: "At least 1"
      }}>
          <Form.Label>Seats</Form.Label>
          <Form.Input />
          <Form.ErrorMessage>Enter how many seats you need (1 or more)</Form.ErrorMessage>
        </Form.NumberField>
        <Form.SubmitButton>Submit</Form.SubmitButton>
      </Form>;
  },
  parameters: {
    docs: describe("Children of \`Form.ErrorMessage\` replace the validation message.")
  }
}`,...p.parameters?.docs?.source}}}})))()}h();export{p as CustomErrorText,f as SideBySide,m as __namedExportsOrder,d as default};