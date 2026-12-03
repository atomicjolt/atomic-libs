import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{dt as t,n,r}from"./iframe-C6lAKzM7.js";import{a as i,c as a,f as o,i as s,n as c,o as l,p as u,s as d,t as f,u as p}from"./FormStory-Djqw00im.js";import{t as m}from"./lib-BuwqYAnm.js";async function h(e){return await new Promise(e=>setTimeout(e,500)),e.username===`admin`?{errors:[{field:`username`,message:`That username is taken`}]}:{errors:[]}}function g({onSubmit:e}){let t=u(),n=async n=>{let{errors:r}=await h(n);r.forEach(({field:e,message:n})=>t.setError(e,{message:n})),r.length===0&&e(n)};return(0,_.jsxs)(p,{...t,onSubmit:n,children:[(0,_.jsx)(a.TextInput,{name:`username`,label:`Username`,isRequired:`Pick a username`}),(0,_.jsx)(a.TextInput,{name:`email`,label:`Email`,type:`email`,isRequired:`Enter your email`}),(0,_.jsx)(a.SubmitButton,{children:`Sign up`})]})}var _;function v(){return(v=e((()=>{o(),m(),_=t()})))()}var y;function b(){return(b=e((()=>{y=`import { useForm } from "react-hook-form";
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
`})))()}var x,S,C,w;function T(){return(T=e((()=>{n(),v(),b(),i(),x=t(),S=r.meta({title:`Server Errors`,decorators:[d],parameters:{docs:{page:c,description:{component:`Errors from your API go on fields with \`setError\`, and clear when the field is edited and re-validated. Try the username \`admin\`, which this fake API says is taken. See [Usage](${f}/Usage).`}}}}),C=S.story({render:function(){return(0,x.jsx)(g,{onSubmit:l()})},parameters:{docs:s(y)}}),w=[`ServerErrors`],C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  render: function Render() {
    return <ServerErrorsExample onSubmit={useStorySubmit()} />;
  },
  parameters: { docs: exampleSource(source) },
})`,...C.input.parameters?.docs?.source}}}})))()}T();export{C as ServerErrors,w as __namedExportsOrder};