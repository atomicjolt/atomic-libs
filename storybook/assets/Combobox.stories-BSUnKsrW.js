import{p as K,i as F,q as z,j as e}from"./iframe-ec9B4GQv.js";import{d as E,e as q,I as H}from"./helpers-Bkjsamof.js";import{I as o}from"./Collection-DBNPPRSX.js";import{C as M}from"./ComboBox.component-CeQFy7RQ.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./useFocusable-kqOf9hCg.js";import"./useObjectRef-BWKPmz46.js";import"./SSRProvider-DOF0XmQ2.js";import"./IconButton.component-CAe5SA8p.js";import"./MaterialIcon.component-DIzBeq7t.js";import"./useRenderProps-Bc8VOaF3.js";import"./index-CBjKvOJ2.js";import"./Icons.styles-lAUpXTeI.js";import"./filterDOMProps-CeZl_uWj.js";import"./BaseButton-CfIOhegq.js";import"./mixins-hFhjTf_P.js";import"./index-BF9GtI8q.js";import"./useFocusRing-CNWKjXiJ.js";import"./useFocusWithin-Clk-oMPR.js";import"./usePress-CYHIjFyA.js";import"./useButton-Ogjlf_JQ.js";import"./useLink-BBvlQ6Mc.js";import"./Loading.context-DmqOMZp-.js";import"./SpinnerLoader.component-B9WfDeUf.js";import"./Loader.component-DEgh0XB8.js";import"./Flex.component-oSndixDD.js";import"./layout-Dd7m2B0D.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-D-ZhrqG3.js";import"./Spinner.component-Bl7NhJPV.js";import"./ProgressCircle.component-BnzjFWTs.js";import"./useLabel-CwEQBRol.js";import"./useLabels-BYAFS1HK.js";import"./useNumberFormatter-Co6uPhD7.js";import"./context-DbTLF7vv.js";import"./NumberFormatter-DNR9MAW-.js";import"./colors-PU9nFmCW.js";import"./FloatingFieldInputWrapper-DRWTp39q.js";import"./Label.component-CkySeA_g.js";import"./Label.context-C39nZnWs.js";import"./Message.component-CmEqvEoN.js";import"./Message.context-CibTWmU1.js";import"./ErrorMessage.component-BGMmORXH.js";import"./ErrorMessage.context-By2FGbH6.js";import"./Dropdowns.styles-Dks0Iut2.js";import"./SkeletonLoader.component-Bp3oBFxf.js";import"./ComboBoxField.component-DV8pLbTa.js";import"./useFilter-CkNWSei0.js";import"./useCollator-tYNEjfLU.js";import"./LiveAnnouncer-CAA6IyTk.js";import"./context-WCM19A6C.js";import"./FocusScope-B5l8jgnF.js";import"./getScrollParent-BL0kfGii.js";import"./isScrollable-BSEN4xi5.js";import"./ListBox.component-VkzJMsDF.js";import"./useSelectableList-CnKsMKEM.js";import"./useSelectableItem-DKPxnn6P.js";import"./useEvent-CuPcWaY2.js";import"./scrollIntoView-DuDju04b.js";import"./useDescription-wOjuRDig.js";import"./DOMLayoutDelegate-a6SKhEsw.js";import"./getItemCount-BR7BM8c-.js";import"./useHover-CNAeNfER.js";import"./useForwardedRef-PBrrOCZg.js";import"./useCollectionRenderer-DUIBmA2V.js";import"./Provider-C7jzY-D7.js";import"./useListState-Cqrl1dpD.js";import"./Divider.component-Cc4k_iiG.js";import"./useUpdateEffect-DQHqNKY7.js";import"./useFormValidationState-CVvstOyq.js";import"./useLocalizedStringFormatter-mjH2n0Qf.js";import"./useMenuTrigger-4hIBCpLI.js";import"./useOverlayTrigger-DG8e4tWX.js";import"./useCloseOnScroll-SHTsNr90.js";import"./useTextField-BUTaw4QC.js";import"./useFormReset-D3xQQA4i.js";import"./useField-Br0zVbKQ.js";import"./useFormValidation-DMRbl_rY.js";import"./Popover.context-CjU2XTDl.js";import"./useSingleSelectListState-BCh8DxjK.js";import"./useOverlayTriggerState-NBZLcmc8.js";import"./PressResponder-C9GUF_1_.js";import"./Input.context-C1rrh4ye.js";import"./ComboInput.context-Bf3raRbZ.js";import"./ComboInput.component-D5R0vSKG.js";import"./ComboInput.styles-DRQvl9Rq.js";import"./Input.component-CItJJhkD.js";import"./Popover.component-DJ-62m9l.js";import"./VisuallyHidden-BP0Tj2h0.js";import"./useOverlayPosition-CD5zFVF8.js";const To={title:"Dropdowns/Selection/ComboBox",component:M,parameters:{layout:"centered",cssprops:{dropdown:z,input:F,listbox:K}},argTypes:{...H,autoFocus:q.autoFocus,...E,children:{control:!1},allowsCustomValue:{control:"boolean",description:"Whether the ComboBox allows the user to enter a custom value. If true, the ComboBox will allow the user to enter a value that is not in the list of options. If false, the ComboBox will only allow the user to select from the list of options."},defaultInputValue:{control:"text",description:"The default value of the input field for an uncontrolled combobox"},inputValue:{control:"text",description:"The value of the input field for a controlled combobox."},defaultSelectedKey:{control:"select",options:["1","2","3"],description:"Key of the selected item for an uncontrolled component."},selectedKey:{control:"select",options:["1","2","3"],description:"Key of the selected item for a controlled component."},disabledKeys:{control:"multi-select",options:["1","2","3"],description:"Array of the disabled keys."},menuTrigger:{control:"select",options:["manual","input","focus"],description:"Controls when the dropdown menu is shown. `manual` will only show the dropdown when the user clicks the button. `input` will show the dropdown when the input is focused & the user enters input. `focus` will show the dropdown when the input is focused"},icon:{table:{defaultValue:{summary:'"search"'}}},variant:{control:"select",options:["default","floating"],table:{defaultValue:{summary:'"default"'}}},size:{table:{defaultValue:{summary:'"medium"'}}},maxHeight:{table:{defaultValue:{summary:"300"}}},dropdownPlacement:{table:{defaultValue:{summary:'"bottom start"'}}}}},t={args:{label:"Combobox label",menuTrigger:"focus",children:[e.jsx(o,{id:"1",children:"Option 1"},"1"),e.jsx(o,{id:"2",children:"Option 2"},"2"),e.jsx(o,{id:"3",children:"Option 3"},"3")]}},r={args:{...t.args,variant:"floating"}},i={args:{...t.args,isLoading:!0,loadingLabel:"Loading"}},n={args:{...t.args,prefixIcon:"search",icon:"arrow_drop_down",size:"large"}},a={args:{...t.args,children:[e.jsx(o,{id:"1",children:"Option 1"},"1"),e.jsx(o,{id:"2",children:"Option 2"},"2"),e.jsx(o,{id:"3",children:"Option 3"},"3"),e.jsx(o,{id:"4",children:"Option 4"},"4"),e.jsx(o,{id:"5",children:"Option 5"},"5"),e.jsx(o,{id:"6",children:"Option 6"},"6"),e.jsx(o,{id:"7",children:"Option 7"},"7"),e.jsx(o,{id:"8",children:"Option 8"},"8"),e.jsx(o,{id:"9",children:"Option 9"},"9"),e.jsx(o,{id:"10",children:"Option 10"},"10"),e.jsx(o,{id:"11",children:"Option 11"},"11"),e.jsx(o,{id:"12",children:"Option 12"},"12"),e.jsx(o,{id:"13",children:"Option 13"},"13"),e.jsx(o,{id:"14",children:"Option 14"},"14"),e.jsx(o,{id:"15",children:"Option 15"},"15"),e.jsx(o,{id:"16",children:"Option 16"},"16"),e.jsx(o,{id:"17",children:"Option 17"},"17"),e.jsx(o,{id:"18",children:"Option 18"},"18"),e.jsx(o,{id:"19",children:"Option 19"},"19"),e.jsx(o,{id:"20",children:"Option 20"},"20")]}},R=[{id:1,name:"Aerospace"},{id:2,name:"Mechanical"},{id:3,name:"Civil"}],s={render:_=>e.jsx(M,{..._,items:R,children:D=>e.jsx(o,{children:D.name})}),args:{label:"Pick an engineering major",menuTrigger:"focus"},parameters:{docs:{source:{language:"jsx",code:`
const options = [
  { id: 1, name: "Aerospace" },
  { id: 2, name: "Mechanical" },
  { id: 3, name: "Civil" },
];

<ComboBox label="Pick an engineering major" menuTrigger="focus" items={options}>
  {(item) => <Item>{item.name}</Item>}
</ComboBox>
        `}}}},m={args:{...t.args,allowsCustomValue:!0,message:"Pick an option or type your own"}},p={args:{...t.args,isInvalid:!0,error:"Please select an option"}},Vo=["Primary","Floating","Loading","PrefixIcon","ScrollingDropdown","DynamicCollection","AllowsCustomValue","Invalid"];var l,d,c;t.parameters={...t.parameters,docs:{...(l=t.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: {
    label: "Combobox label",
    menuTrigger: "focus",
    children: [<Item key="1" id="1">
        Option 1
      </Item>, <Item key="2" id="2">
        Option 2
      </Item>, <Item key="3" id="3">
        Option 3
      </Item>]
  }
}`,...(c=(d=t.parameters)==null?void 0:d.docs)==null?void 0:c.source}}};var u,g,h;r.parameters={...r.parameters,docs:{...(u=r.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    variant: "floating"
  }
}`,...(h=(g=r.parameters)==null?void 0:g.docs)==null?void 0:h.source}}};var I,x,y;i.parameters={...i.parameters,docs:{...(I=i.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    isLoading: true,
    loadingLabel: "Loading"
  }
}`,...(y=(x=i.parameters)==null?void 0:x.docs)==null?void 0:y.source}}};var f,O,b;n.parameters={...n.parameters,docs:{...(f=n.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    prefixIcon: "search",
    icon: "arrow_drop_down",
    size: "large"
  }
}`,...(b=(O=n.parameters)==null?void 0:O.docs)==null?void 0:b.source}}};var j,w,k;a.parameters={...a.parameters,docs:{...(j=a.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    children: [<Item key="1" id="1">
        Option 1
      </Item>, <Item key="2" id="2">
        Option 2
      </Item>, <Item key="3" id="3">
        Option 3
      </Item>, <Item key="4" id="4">
        Option 4
      </Item>, <Item key="5" id="5">
        Option 5
      </Item>, <Item key="6" id="6">
        Option 6
      </Item>, <Item key="7" id="7">
        Option 7
      </Item>, <Item key="8" id="8">
        Option 8
      </Item>, <Item key="9" id="9">
        Option 9
      </Item>, <Item key="10" id="10">
        Option 10
      </Item>, <Item key="11" id="11">
        Option 11
      </Item>, <Item key="12" id="12">
        Option 12
      </Item>, <Item key="13" id="13">
        Option 13
      </Item>, <Item key="14" id="14">
        Option 14
      </Item>, <Item key="15" id="15">
        Option 15
      </Item>, <Item key="16" id="16">
        Option 16
      </Item>, <Item key="17" id="17">
        Option 17
      </Item>, <Item key="18" id="18">
        Option 18
      </Item>, <Item key="19" id="19">
        Option 19
      </Item>, <Item key="20" id="20">
        Option 20
      </Item>]
  }
}`,...(k=(w=a.parameters)==null?void 0:w.docs)==null?void 0:k.source}}};var C,P,v;s.parameters={...s.parameters,docs:{...(C=s.parameters)==null?void 0:C.docs,source:{originalSource:`{
  render: args => <ComboBox {...args} items={engineeringMajors}>
      {item => <Item>{(item as (typeof engineeringMajors)[number]).name}</Item>}
    </ComboBox>,
  args: {
    label: "Pick an engineering major",
    menuTrigger: "focus"
  },
  parameters: {
    docs: {
      source: {
        language: "jsx",
        code: \`
const options = [
  { id: 1, name: "Aerospace" },
  { id: 2, name: "Mechanical" },
  { id: 3, name: "Civil" },
];

<ComboBox label="Pick an engineering major" menuTrigger="focus" items={options}>
  {(item) => <Item>{item.name}</Item>}
</ComboBox>
        \`
      }
    }
  }
}`,...(v=(P=s.parameters)==null?void 0:P.docs)==null?void 0:v.source}}};var S,T,V;m.parameters={...m.parameters,docs:{...(S=m.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    allowsCustomValue: true,
    message: "Pick an option or type your own"
  }
}`,...(V=(T=m.parameters)==null?void 0:T.docs)==null?void 0:V.source}}};var B,L,A;p.parameters={...p.parameters,docs:{...(B=p.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    isInvalid: true,
    error: "Please select an option"
  }
}`,...(A=(L=p.parameters)==null?void 0:L.docs)==null?void 0:A.source}}};export{m as AllowsCustomValue,s as DynamicCollection,r as Floating,p as Invalid,i as Loading,n as PrefixIcon,t as Primary,a as ScrollingDropdown,Vo as __namedExportsOrder,To as default};
