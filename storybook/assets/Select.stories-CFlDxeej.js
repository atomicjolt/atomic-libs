import{j as o}from"./iframe-ec9B4GQv.js";import{I as e,d as m}from"./helpers-Bkjsamof.js";import{S as u}from"./Select.component-DU7mXKIE.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./Collection-DBNPPRSX.js";import"./useFocusable-kqOf9hCg.js";import"./useObjectRef-BWKPmz46.js";import"./SSRProvider-DOF0XmQ2.js";import"./util-BHW5dmH4.js";import"./mixins-hFhjTf_P.js";import"./SkeletonLoader.component-Bp3oBFxf.js";import"./index-CBjKvOJ2.js";import"./context-DbTLF7vv.js";import"./useRenderProps-Bc8VOaF3.js";import"./Loading.context-DmqOMZp-.js";import"./Label.component-CkySeA_g.js";import"./index-BF9GtI8q.js";import"./Label.context-C39nZnWs.js";import"./filterDOMProps-CeZl_uWj.js";import"./Message.component-CmEqvEoN.js";import"./Message.context-CibTWmU1.js";import"./ErrorMessage.component-BGMmORXH.js";import"./ErrorMessage.context-By2FGbH6.js";const{placeholder:L,isReadOnly:B,...d}=e,F={title:"Dropdowns/Selection/Select",component:u,parameters:{layout:"centered"},argTypes:{value:{control:"select",options:["value1","value2","value3"],description:"Value of the selected option (controlled). Passed to the native `<select>`."},...d,...m,size:{table:{defaultValue:{summary:'"medium"'}}},isDisabled:{...e.isDisabled,table:{...e.isDisabled.table,defaultValue:{summary:"false"}}},isRequired:{...e.isRequired,table:{...e.isRequired.table,defaultValue:{summary:"false"}}},isInvalid:{...e.isInvalid,table:{...e.isInvalid.table,defaultValue:{summary:"false"}}},id:{table:{defaultValue:{summary:"auto-generated"}}}}},a={args:{label:"Select label",children:[o.jsx("option",{value:"value1",children:"Option 1"},"1"),o.jsx("option",{value:"value2",children:"Option 2"},"2"),o.jsx("option",{value:"value3",children:"Option 3"},"3")]}},t={args:{...a.args,isInvalid:!0,error:"Please select an option"}},G=["Primary","Invalid"];var r,i,l;a.parameters={...a.parameters,docs:{...(r=a.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
