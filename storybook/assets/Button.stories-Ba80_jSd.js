import{k as cr,j as e}from"./iframe-DgEIgRJL.js";import{d as b,R as v,A as dr,P as lr}from"./helpers-DY66x9ht.js";import{M as mr}from"./MaterialIcon.component-I3-mJHvq.js";import{F as pr}from"./Flex.component-DnI0BI93.js";import{B as h}from"./Button.component-DamaHZlo.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./Collection-XTs81Cnz.js";import"./useFocusable-BuTTYO6D.js";import"./useObjectRef-Cymapdz8.js";import"./SSRProvider-DD5VVKJU.js";import"./useRenderProps-iztx6gid.js";import"./index-Biy0CUoC.js";import"./Icons.styles-ic8cRInP.js";import"./filterDOMProps-CeZl_uWj.js";import"./index-B3MjBKOG.js";import"./layout-Dd7m2B0D.js";import"./utils-DqmNl-Il.js";import"./BaseButton-yrWz_9zZ.js";import"./mixins-DwVyx3XF.js";import"./useFocusRing-BGbkkkuE.js";import"./useFocusWithin-DIW6wNL4.js";import"./usePress-BwDkhkxs.js";import"./useButton-DJxzHwCK.js";import"./useLink-B-5lFmx0.js";import"./Loading.context-CtSbd-3c.js";import"./SpinnerLoader.component-dTSh5ciI.js";import"./Loader.component-B99t_0s7.js";import"./Checkmark.component-CInm2FMM.js";import"./Spinner.component-BrFlUGtV.js";import"./ProgressCircle.component-CTdLpa3O.js";import"./useLabel-C-7vBHBj.js";import"./useLabels-DIVqcXgp.js";import"./useNumberFormatter-DZILMUMk.js";import"./context-EXcZGYq1.js";import"./NumberFormatter-DNR9MAW-.js";import"./colors-PU9nFmCW.js";var f;const Xr={title:"Buttons/Button",component:h,parameters:{layout:"centered",cssprops:{button:cr}},argTypes:{...lr,...v,...dr,children:{...v.children,control:"text",description:"Content of the button. Can also be a function that receives the button's render state."},variant:{control:"select",description:"Button variant controls the presentation of the button.",options:["primary","secondary","link","error","success","inverted","content","border","ghost"],table:{defaultValue:{summary:'"primary"'}}},size:{control:"select",options:["small","medium","large","full","auto"],description:"Width of the button. `auto` fits the content and `full` fills the container.",table:{defaultValue:{summary:'"auto"'}}},as:{control:"select",options:["button","a"],description:"The element to render the button as.",table:{defaultValue:{summary:'"a" when `href` is set, otherwise "button"'}}},href:{control:"text",description:"URL to link to. When set, the button renders as an `<a>` element."},slot:{control:"text",description:"Slot name, used to pick up props from a parent component (for example `previous-month` inside a Calendar)."},isDisabled:{control:"boolean",description:"If true, the button will not be clickable.",table:{category:"State"}},isLoading:{...b.isLoading,description:"Shows a loading spinner in place of the content. The button stays pressable.",table:{...(f=b.isLoading)==null?void 0:f.table,defaultValue:{summary:"false"}}},loadingLabel:{...b.loadingLabel,description:"Label announced to screen readers while loading. Replaces the button's `aria-label` while `isLoading` is true."},loadingComplete:{control:"boolean",description:"Transitions the loading spinner to a checkmark. Use with `isLoading`.",table:{category:"State",defaultValue:{summary:"false"}}},type:{control:"select",description:"The type of button.",options:["button","submit","reset"],table:{defaultValue:{summary:'"button"'}}},excludeFromTabOrder:{control:"boolean",description:"If true, the button will be excluded from the tab order and will not be focusable via keyboard navigation."}}},r={args:{children:"Primary",variant:"primary"}},a={args:{...r.args,children:"Secondary",variant:"secondary"}},n={args:{...r.args,children:"Link",variant:"link"}},t={args:{...r.args,children:"Error",variant:"error"}},o={args:{...r.args,children:"Success",variant:"success"}},s={args:{...r.args,children:"Inverted",variant:"inverted"}},i={args:{...r.args,children:"Content",variant:"content"}},c={args:{...r.args,children:"Border",variant:"border"}},d={args:{...r.args,children:"Ghost",variant:"ghost"}},l={args:{...r.args,children:"Disabled",isDisabled:!0}},m={render:y=>e.jsxs(pr,{$gap:"8px",$align:"center",children:[e.jsx(h,{...y,size:"small",children:"Small"}),e.jsx(h,{...y,size:"medium",children:"Medium"}),e.jsx(h,{...y,size:"large",children:"Large"})]}),args:{...r.args}},p={args:{...r.args,children:"Primary",variant:"primary",isLoading:!0,loadingLabel:"Now Loading"}},u={args:{...r.args,children:"Primary",variant:"primary",isLoading:!0,loadingLabel:"Now Loading",loadingComplete:!0}},g={argTypes:{children:{control:!1}},args:{...r.args,children:[e.jsx(mr,{icon:"add"},"add"),"Primary"],variant:"primary"}},Yr=["Primary","Secondary","Link","Error","Success","Inverted","Content","Border","Ghost","Disabled","Sizes","Loading","LoadingComplete","WithIcon"];var L,S,P;r.parameters={...r.parameters,docs:{...(L=r.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    children: "Primary",
    variant: "primary"
  }
}`,...(P=(S=r.parameters)==null?void 0:S.docs)==null?void 0:P.source}}};var x,k,B;a.parameters={...a.parameters,docs:{...(x=a.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    children: "Secondary",
    variant: "secondary"
  }
}`,...(B=(k=a.parameters)==null?void 0:k.docs)==null?void 0:B.source}}};var w,C,T;n.parameters={...n.parameters,docs:{...(w=n.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    children: "Link",
    variant: "link"
  }
}`,...(T=(C=n.parameters)==null?void 0:C.docs)==null?void 0:T.source}}};var I,z,j;t.parameters={...t.parameters,docs:{...(I=t.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    children: "Error",
    variant: "error"
  }
}`,...(j=(z=t.parameters)==null?void 0:z.docs)==null?void 0:j.source}}};var D,A,E;o.parameters={...o.parameters,docs:{...(D=o.parameters)==null?void 0:D.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    children: "Success",
    variant: "success"
  }
}`,...(E=(A=o.parameters)==null?void 0:A.docs)==null?void 0:E.source}}};var V,F,M;s.parameters={...s.parameters,docs:{...(V=s.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    children: "Inverted",
    variant: "inverted"
  }
}`,...(M=(F=s.parameters)==null?void 0:F.docs)==null?void 0:M.source}}};var R,G,N;i.parameters={...i.parameters,docs:{...(R=i.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    children: "Content",
    variant: "content"
  }
}`,...(N=(G=i.parameters)==null?void 0:G.docs)==null?void 0:N.source}}};var W,$,O;c.parameters={...c.parameters,docs:{...(W=c.parameters)==null?void 0:W.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    children: "Border",
    variant: "border"
  }
}`,...(O=($=c.parameters)==null?void 0:$.docs)==null?void 0:O.source}}};var U,_,q;d.parameters={...d.parameters,docs:{...(U=d.parameters)==null?void 0:U.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    children: "Ghost",
    variant: "ghost"
  }
}`,...(q=(_=d.parameters)==null?void 0:_.docs)==null?void 0:q.source}}};var H,J,K;l.parameters={...l.parameters,docs:{...(H=l.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    children: "Disabled",
    isDisabled: true
  }
}`,...(K=(J=l.parameters)==null?void 0:J.docs)==null?void 0:K.source}}};var Q,X,Y;m.parameters={...m.parameters,docs:{...(Q=m.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  render: args => <Flex $gap="8px" $align="center">
      <Button {...args} size="small">
        Small
      </Button>
      <Button {...args} size="medium">
        Medium
      </Button>
      <Button {...args} size="large">
        Large
      </Button>
    </Flex>,
  args: {
    ...Primary.args
  }
}`,...(Y=(X=m.parameters)==null?void 0:X.docs)==null?void 0:Y.source}}};var Z,rr,er;p.parameters={...p.parameters,docs:{...(Z=p.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    children: "Primary",
    variant: "primary",
    isLoading: true,
    loadingLabel: "Now Loading"
  }
}`,...(er=(rr=p.parameters)==null?void 0:rr.docs)==null?void 0:er.source}}};var ar,nr,tr;u.parameters={...u.parameters,docs:{...(ar=u.parameters)==null?void 0:ar.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    children: "Primary",
    variant: "primary",
    isLoading: true,
    loadingLabel: "Now Loading",
    loadingComplete: true
  }
}`,...(tr=(nr=u.parameters)==null?void 0:nr.docs)==null?void 0:tr.source}}};var or,sr,ir;g.parameters={...g.parameters,docs:{...(or=g.parameters)==null?void 0:or.docs,source:{originalSource:`{
  argTypes: {
    children: {
      control: false
    }
  },
  args: {
    ...Primary.args,
    children: [<MaterialIcon icon="add" key="add" />, "Primary"],
    variant: "primary"
  }
}`,...(ir=(sr=g.parameters)==null?void 0:sr.docs)==null?void 0:ir.source}}};export{c as Border,i as Content,l as Disabled,t as Error,d as Ghost,s as Inverted,n as Link,p as Loading,u as LoadingComplete,r as Primary,a as Secondary,m as Sizes,o as Success,g as WithIcon,Yr as __namedExportsOrder,Xr as default};
