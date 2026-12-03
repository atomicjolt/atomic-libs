import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{dt as t,n,r}from"./iframe-C6lAKzM7.js";import{a as i,c as a,l as o,n as s,o as c,r as l,s as u,t as d}from"./FormStory-Djqw00im.js";var f,p,m,h,g;function _(){return(_=e((()=>{n(),o(),i(),f=t(),p=r.meta({title:`Composed Fields`,decorators:[u],parameters:{docs:{page:s,description:{component:`Every input comes in two styles. All-in-one inputs (\`Form.TextInput\`) take \`label\`, \`message\` and show errors themselves. Composed fields (\`Form.TextField\`) let you arrange \`Form.Label\`, \`Form.Input\`, \`Form.Message\` and \`Form.ErrorMessage\` yourself. See [Components](${d}/Components).`}}}}),m=p.story({render:function(){return(0,f.jsxs)(a,{onSubmit:c(),children:[(0,f.jsx)(a.TextInput,{name:`allInOne`,label:`All-in-one`,message:`Form.TextInput`,isRequired:`This field is required`}),(0,f.jsxs)(a.TextField,{name:`composed`,isRequired:`This field is required`,children:[(0,f.jsx)(a.Label,{children:`Composed`}),(0,f.jsx)(a.Message,{children:`Form.TextField, with the message above the input`}),(0,f.jsx)(a.Input,{}),(0,f.jsx)(a.ErrorMessage,{})]}),(0,f.jsx)(a.SubmitButton,{children:`Submit`})]})},parameters:{docs:l("The same required field both ways. Submit empty: inside a composed field, `<Form.ErrorMessage />` with no children shows the field's validation message.")}}),h=p.story({render:function(){return(0,f.jsxs)(a,{onSubmit:c(),children:[(0,f.jsxs)(a.NumberField,{name:`seats`,isRequired:`Seats is required`,minValue:{value:1,message:`At least 1`},children:[(0,f.jsx)(a.Label,{children:`Seats`}),(0,f.jsx)(a.Input,{}),(0,f.jsx)(a.ErrorMessage,{children:`Enter how many seats you need (1 or more)`})]}),(0,f.jsx)(a.SubmitButton,{children:`Submit`})]})},parameters:{docs:l("Children of `Form.ErrorMessage` replace the validation message.")}}),g=[`SideBySide`,`CustomErrorText`],m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  render: function Render() {
    return (
      <Form onSubmit={useStorySubmit()}>
        <Form.TextInput
          name="allInOne"
          label="All-in-one"
          message="Form.TextInput"
          isRequired="This field is required"
        />
        <Form.TextField name="composed" isRequired="This field is required">
          <Form.Label>Composed</Form.Label>
          <Form.Message>
            Form.TextField, with the message above the input
          </Form.Message>
          <Form.Input />
          <Form.ErrorMessage />
        </Form.TextField>
        <Form.SubmitButton>Submit</Form.SubmitButton>
      </Form>
    );
  },
  parameters: {
    docs: describe(
      "The same required field both ways. Submit empty: inside a composed field, \`<Form.ErrorMessage />\` with no children shows the field's validation message."
    ),
  },
})`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  render: function Render() {
    return (
      <Form onSubmit={useStorySubmit()}>
        <Form.NumberField
          name="seats"
          isRequired="Seats is required"
          minValue={{ value: 1, message: "At least 1" }}
        >
          <Form.Label>Seats</Form.Label>
          <Form.Input />
          <Form.ErrorMessage>
            Enter how many seats you need (1 or more)
          </Form.ErrorMessage>
        </Form.NumberField>
        <Form.SubmitButton>Submit</Form.SubmitButton>
      </Form>
    );
  },
  parameters: {
    docs: describe(
      "Children of \`Form.ErrorMessage\` replace the validation message."
    ),
  },
})`,...h.input.parameters?.docs?.source}}}})))()}_();export{h as CustomErrorText,m as SideBySide,g as __namedExportsOrder};