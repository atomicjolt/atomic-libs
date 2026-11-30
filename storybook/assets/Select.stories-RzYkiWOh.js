import{j as o}from"./iframe-Bo9xiwL-.js";import{I as e,d as m}from"./helpers-C4kCQ-u3.js";import{S as u}from"./Select.component-Bz5olKvp.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./Collection-C9Ob6ciQ.js";import"./useFocusable-DgXTnOD6.js";import"./useObjectRef-DiUC--kx.js";import"./SSRProvider-eu_FXDRm.js";import"./util-Bn0qYqpi.js";import"./mixins-CHsKzAQl.js";import"./SkeletonLoader.component-BmH0ZJBy.js";import"./index-B_9Z6Wt9.js";import"./context-Bv5OJANc.js";import"./useRenderProps-BnlTWYGw.js";import"./Loading.context-9rk1PD52.js";import"./Label.component-BGLzCBRp.js";import"./index-CqrU4GCL.js";import"./Label.context-DUudNa37.js";import"./filterDOMProps-CeZl_uWj.js";import"./Message.component-Dh13QLZR.js";import"./Message.context-BKN4OQi9.js";import"./ErrorMessage.component-weib-r9d.js";import"./ErrorMessage.context-CzYFuD4E.js";const{placeholder:L,isReadOnly:B,...d}=e,F={title:"Dropdowns/Selection/Select",component:u,parameters:{layout:"centered"},argTypes:{value:{control:"select",options:["value1","value2","value3"],description:"Value of the selected option (controlled). Passed to the native `<select>`."},...d,...m,size:{table:{defaultValue:{summary:'"medium"'}}},isDisabled:{...e.isDisabled,table:{...e.isDisabled.table,defaultValue:{summary:"false"}}},isRequired:{...e.isRequired,table:{...e.isRequired.table,defaultValue:{summary:"false"}}},isInvalid:{...e.isInvalid,table:{...e.isInvalid.table,defaultValue:{summary:"false"}}},id:{table:{defaultValue:{summary:"auto-generated"}}}}},a={args:{label:"Select label",children:[o.jsx("option",{value:"value1",children:"Option 1"},"1"),o.jsx("option",{value:"value2",children:"Option 2"},"2"),o.jsx("option",{value:"value3",children:"Option 3"},"3")]}},t={args:{...a.args,isInvalid:!0,error:"Please select an option"}},G=["Primary","Invalid"];var r,i,l;a.parameters={...a.parameters,docs:{...(r=a.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
