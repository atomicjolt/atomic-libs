import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{lt as t}from"./iframe-CiBAhhf8.js";import{a as n,c as r,f as i,i as a,n as o,o as s,p as c,s as l,t as u,u as d}from"./FormStory-BkSKSvDk.js";import{t as f}from"./lib-B7PzbHqN.js";async function p(e){return await new Promise(e=>setTimeout(e,500)),e.username===`admin`?{errors:[{field:`username`,message:`That username is taken`}]}:{errors:[]}}function m({onSubmit:e}){let t=c(),n=async n=>{let{errors:r}=await p(n);r.forEach(({field:e,message:n})=>t.setError(e,{message:n})),r.length===0&&e(n)};return(0,h.jsxs)(d,{...t,onSubmit:n,children:[(0,h.jsx)(r.TextInput,{name:`username`,label:`Username`,isRequired:`Pick a username`}),(0,h.jsx)(r.TextInput,{name:`email`,label:`Email`,type:`email`,isRequired:`Enter your email`}),(0,h.jsx)(r.SubmitButton,{children:`Sign up`})]})}var h;function g(){return(g=e((()=>{i(),f(),h=t()})))()}var _;function v(){return(v=e((()=>{_=`import { useForm } from "react-hook-form";
import { Form, FormProvider } from "@atomicjolt/forms";

interface Signup {
  username: string;
  email: string;
}

/** Pretends to call an API: the username "admin" is taken. */
async function signUp(data: Signup) {
  await new Promise((resolve) => setTimeout(resolve, 500));
  if (data.username === "admin") {
    return { errors: [{ field: "username" as const, message: "That username is taken" }] };
  }
  return { errors: [] };
}

export function ServerErrorsExample({ onSubmit }: { onSubmit: (data: Signup) => void }) {
  const methods = useForm<Signup>();

  const handleSubmit = async (data: Signup) => {
    const { errors } = await signUp(data);
    // Put each server error on its field; it clears when the field is edited.
    errors.forEach(({ field, message }) => methods.setError(field, { message }));
    if (errors.length === 0) onSubmit(data);
  };

  return (
    <FormProvider {...methods} onSubmit={handleSubmit}>
      <Form.TextInput name="username" label="Username" isRequired="Pick a username" />
      <Form.TextInput name="email" label="Email" type="email" isRequired="Enter your email" />
      <Form.SubmitButton>Sign up</Form.SubmitButton>
    </FormProvider>
  );
}
`})))()}var y,b,x,S;function C(){return(C=e((()=>{g(),v(),n(),y=t(),b={title:`Server Errors`,decorators:[l],parameters:{docs:{page:o,description:{component:`Errors from your API go on fields with \`setError\`, and clear when the field is edited and re-validated. Try the username \`admin\`, which this fake API says is taken. See [Usage](${u}/Usage).`}}}},x={render:function(){return(0,y.jsx)(m,{onSubmit:s()})},parameters:{docs:a(_)}},S=[`ServerErrors`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    return <ServerErrorsExample onSubmit={useStorySubmit()} />;
  },
  parameters: {
    docs: exampleSource(source)
  }
}`,...x.parameters?.docs?.source}}}})))()}C();export{x as ServerErrors,S as __namedExportsOrder,b as default};