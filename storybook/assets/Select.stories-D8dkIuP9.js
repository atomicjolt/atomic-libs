import{j as o}from"./iframe-DgEIgRJL.js";import{I as e,d as m}from"./helpers-DY66x9ht.js";import{S as u}from"./Select.component-BK7xFb_q.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./Collection-XTs81Cnz.js";import"./useFocusable-BuTTYO6D.js";import"./useObjectRef-Cymapdz8.js";import"./SSRProvider-DD5VVKJU.js";import"./util-D0yzfvtK.js";import"./mixins-DwVyx3XF.js";import"./SkeletonLoader.component-DHinwNLD.js";import"./index-Biy0CUoC.js";import"./context-EXcZGYq1.js";import"./useRenderProps-iztx6gid.js";import"./Loading.context-CtSbd-3c.js";import"./Label.component-Bp5D33U1.js";import"./index-B3MjBKOG.js";import"./Label.context-C-fp9Scu.js";import"./filterDOMProps-CeZl_uWj.js";import"./Message.component-Bj26TXOr.js";import"./Message.context-DgfoOAMw.js";import"./ErrorMessage.component-B3JiHyTY.js";import"./ErrorMessage.context-CLPxMDh4.js";const{placeholder:L,isReadOnly:B,...d}=e,F={title:"Dropdowns/Selection/Select",component:u,parameters:{layout:"centered"},argTypes:{value:{control:"select",options:["value1","value2","value3"],description:"Value of the selected option (controlled). Passed to the native `<select>`."},...d,...m,size:{table:{defaultValue:{summary:'"medium"'}}},isDisabled:{...e.isDisabled,table:{...e.isDisabled.table,defaultValue:{summary:"false"}}},isRequired:{...e.isRequired,table:{...e.isRequired.table,defaultValue:{summary:"false"}}},isInvalid:{...e.isInvalid,table:{...e.isInvalid.table,defaultValue:{summary:"false"}}},id:{table:{defaultValue:{summary:"auto-generated"}}}}},a={args:{label:"Select label",children:[o.jsx("option",{value:"value1",children:"Option 1"},"1"),o.jsx("option",{value:"value2",children:"Option 2"},"2"),o.jsx("option",{value:"value3",children:"Option 3"},"3")]}},t={args:{...a.args,isInvalid:!0,error:"Please select an option"}},G=["Primary","Invalid"];var r,i,l;a.parameters={...a.parameters,docs:{...(r=a.parameters)==null?void 0:r.docs,source:{originalSource:`{
  args: {
    label: "Select label",
    children: [<option value="value1" key="1">
        Option 1
      </option>, <option value="value2" key="2">
        Option 2
      </option>, <option value="value3" key="3">
        Option 3
      </option>]
  }
}`,...(l=(i=a.parameters)==null?void 0:i.docs)==null?void 0:l.source}}};var s,n,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    isInvalid: true,
    error: "Please select an option"
  }
}`,...(p=(n=t.parameters)==null?void 0:n.docs)==null?void 0:p.source}}};export{t as Invalid,a as Primary,G as __namedExportsOrder,F as default};
