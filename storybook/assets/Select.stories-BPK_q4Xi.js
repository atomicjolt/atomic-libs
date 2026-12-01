import{j as o}from"./iframe-D0sFwd4Q.js";import{I as e,d as m}from"./helpers-DzPrqJf5.js";import{S as u}from"./Select.component-BDxxNrb7.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./Collection-D5sVd7gR.js";import"./useFocusable-ACmZm6Qh.js";import"./useObjectRef-B8wPKGbw.js";import"./SSRProvider-BapxASXZ.js";import"./util-CD6HlC61.js";import"./mixins-DOXUOub5.js";import"./SkeletonLoader.component-0VMIsDgx.js";import"./index-DbsiEl6S.js";import"./context-AWuOsNBq.js";import"./useRenderProps-BpXcgCx_.js";import"./Loading.context-CB0ZnGBr.js";import"./Label.component-D27nUpTN.js";import"./index-CVbAdm-P.js";import"./Label.context-CnfxrhC7.js";import"./filterDOMProps-CeZl_uWj.js";import"./Message.component-DHu9VfZ5.js";import"./Message.context-Cdkonz1G.js";import"./ErrorMessage.component-Du_z71DU.js";import"./ErrorMessage.context-BgKAmOe7.js";const{placeholder:L,isReadOnly:B,...d}=e,F={title:"Dropdowns/Selection/Select",component:u,parameters:{layout:"centered"},argTypes:{value:{control:"select",options:["value1","value2","value3"],description:"Value of the selected option (controlled). Passed to the native `<select>`."},...d,...m,size:{table:{defaultValue:{summary:'"medium"'}}},isDisabled:{...e.isDisabled,table:{...e.isDisabled.table,defaultValue:{summary:"false"}}},isRequired:{...e.isRequired,table:{...e.isRequired.table,defaultValue:{summary:"false"}}},isInvalid:{...e.isInvalid,table:{...e.isInvalid.table,defaultValue:{summary:"false"}}},id:{table:{defaultValue:{summary:"auto-generated"}}}}},a={args:{label:"Select label",children:[o.jsx("option",{value:"value1",children:"Option 1"},"1"),o.jsx("option",{value:"value2",children:"Option 2"},"2"),o.jsx("option",{value:"value3",children:"Option 3"},"3")]}},t={args:{...a.args,isInvalid:!0,error:"Please select an option"}},G=["Primary","Invalid"];var r,i,l;a.parameters={...a.parameters,docs:{...(r=a.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
