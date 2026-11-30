import{j as o}from"./iframe-BmxXzLjA.js";import{I as e,d as m}from"./helpers-bINrIqMt.js";import{S as u}from"./Select.component-DbQyN8Si.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./Collection-CtVnpjB8.js";import"./useFocusable-Dk29lQ-w.js";import"./useObjectRef-CQGBXimw.js";import"./SSRProvider-C4EeiJzK.js";import"./util-CZWQ6QbE.js";import"./mixins-Barr6aQo.js";import"./SkeletonLoader.component-Bvx70x6W.js";import"./index-SUrrfnhQ.js";import"./context-BYfezJFk.js";import"./useRenderProps-DfXVZoG_.js";import"./Loading.context-XOQ_jTL5.js";import"./Label.component-Dzhie5dO.js";import"./index-DdSpldO2.js";import"./Label.context-CYg4k1GA.js";import"./filterDOMProps-CeZl_uWj.js";import"./Message.component-C2UYzW3H.js";import"./Message.context-CrPUzt6h.js";import"./ErrorMessage.component-BdX3QZl9.js";import"./ErrorMessage.context-CtBO6fZA.js";const{placeholder:L,isReadOnly:B,...d}=e,F={title:"Dropdowns/Selection/Select",component:u,parameters:{layout:"centered"},argTypes:{value:{control:"select",options:["value1","value2","value3"],description:"Value of the selected option (controlled). Passed to the native `<select>`."},...d,...m,size:{table:{defaultValue:{summary:'"medium"'}}},isDisabled:{...e.isDisabled,table:{...e.isDisabled.table,defaultValue:{summary:"false"}}},isRequired:{...e.isRequired,table:{...e.isRequired.table,defaultValue:{summary:"false"}}},isInvalid:{...e.isInvalid,table:{...e.isInvalid.table,defaultValue:{summary:"false"}}},id:{table:{defaultValue:{summary:"auto-generated"}}}}},a={args:{label:"Select label",children:[o.jsx("option",{value:"value1",children:"Option 1"},"1"),o.jsx("option",{value:"value2",children:"Option 2"},"2"),o.jsx("option",{value:"value3",children:"Option 3"},"3")]}},t={args:{...a.args,isInvalid:!0,error:"Please select an option"}},G=["Primary","Invalid"];var r,i,l;a.parameters={...a.parameters,docs:{...(r=a.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
