import{p as K,i as F,q as z,j as e}from"./iframe-DgEIgRJL.js";import{d as E,e as q,I as H}from"./helpers-DY66x9ht.js";import{I as o}from"./Collection-XTs81Cnz.js";import{C as M}from"./ComboBox.component-Dmh0x8Lf.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./useFocusable-BuTTYO6D.js";import"./useObjectRef-Cymapdz8.js";import"./SSRProvider-DD5VVKJU.js";import"./IconButton.component-DDZkRKxl.js";import"./MaterialIcon.component-I3-mJHvq.js";import"./useRenderProps-iztx6gid.js";import"./index-Biy0CUoC.js";import"./Icons.styles-ic8cRInP.js";import"./filterDOMProps-CeZl_uWj.js";import"./BaseButton-yrWz_9zZ.js";import"./mixins-DwVyx3XF.js";import"./index-B3MjBKOG.js";import"./useFocusRing-BGbkkkuE.js";import"./useFocusWithin-DIW6wNL4.js";import"./usePress-BwDkhkxs.js";import"./useButton-DJxzHwCK.js";import"./useLink-B-5lFmx0.js";import"./Loading.context-CtSbd-3c.js";import"./SpinnerLoader.component-dTSh5ciI.js";import"./Loader.component-B99t_0s7.js";import"./Flex.component-DnI0BI93.js";import"./layout-Dd7m2B0D.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-CInm2FMM.js";import"./Spinner.component-BrFlUGtV.js";import"./ProgressCircle.component-CTdLpa3O.js";import"./useLabel-C-7vBHBj.js";import"./useLabels-DIVqcXgp.js";import"./useNumberFormatter-DZILMUMk.js";import"./context-EXcZGYq1.js";import"./NumberFormatter-DNR9MAW-.js";import"./colors-PU9nFmCW.js";import"./ListBox.component-D0SlJ5j2.js";import"./useSelectableList-WoQ4il3X.js";import"./useSelectableItem-71VwbIvQ.js";import"./useEvent-BJNsTYCQ.js";import"./scrollIntoView-DuDju04b.js";import"./isScrollable-BSEN4xi5.js";import"./FocusScope-BwKq_1OF.js";import"./useDescription-V1Qi_xcy.js";import"./DOMLayoutDelegate-D4fxJCyC.js";import"./useCollator-LNMnIoWq.js";import"./getItemCount-BH_bRvhb.js";import"./useHover-741yKCJZ.js";import"./useForwardedRef-DGEZx_LS.js";import"./useCollectionRenderer-DcwtReUH.js";import"./Provider-CM1m_3Po.js";import"./Label.component-Bp5D33U1.js";import"./Label.context-C-fp9Scu.js";import"./useListState-CVfC2UCZ.js";import"./Divider.component-DEF4f3yT.js";import"./FloatingFieldInputWrapper-CbalMNfv.js";import"./Message.component-Bj26TXOr.js";import"./Message.context-DgfoOAMw.js";import"./ErrorMessage.component-B3JiHyTY.js";import"./ErrorMessage.context-CLPxMDh4.js";import"./Dropdowns.styles-FY4YXY5F.js";import"./SkeletonLoader.component-DHinwNLD.js";import"./ComboBoxField.component-DHgnAfgs.js";import"./useFilter-2jp9YxVQ.js";import"./LiveAnnouncer-CAA6IyTk.js";import"./context-2J632TEA.js";import"./getScrollParent-BL0kfGii.js";import"./useUpdateEffect-5UyKhAbr.js";import"./useFormValidationState-BntFNwru.js";import"./useLocalizedStringFormatter-CCvumRy5.js";import"./useMenuTrigger-B0LfUIZ0.js";import"./useOverlayTrigger-DL1U9Mvh.js";import"./useCloseOnScroll-OyitY4D-.js";import"./useTextField-DlwjZZY4.js";import"./useFormReset-DX5yk4RW.js";import"./useField-BLmb3nYo.js";import"./useFormValidation-NJeEYETr.js";import"./Popover.context-DYXUkVpA.js";import"./useSingleSelectListState-C8DbMZJm.js";import"./useOverlayTriggerState-BYC_zjod.js";import"./PressResponder-ByAJyko8.js";import"./Input.context-DfqBIkHu.js";import"./ComboInput.context-D6X7VxHr.js";import"./ComboInput.component-BK8S7Yi_.js";import"./ComboInput.styles-C0e6pS3d.js";import"./Input.component-DoX1M9ge.js";import"./Popover.component-iilTS05v.js";import"./VisuallyHidden-CO8s4oM6.js";import"./useOverlayPosition-CnQHBlyc.js";const To={title:"Dropdowns/Selection/ComboBox",component:M,parameters:{layout:"centered",cssprops:{dropdown:z,input:F,listbox:K}},argTypes:{...H,autoFocus:q.autoFocus,...E,children:{control:!1},allowsCustomValue:{control:"boolean",description:"Whether the ComboBox allows the user to enter a custom value. If true, the ComboBox will allow the user to enter a value that is not in the list of options. If false, the ComboBox will only allow the user to select from the list of options."},defaultInputValue:{control:"text",description:"The default value of the input field for an uncontrolled combobox"},inputValue:{control:"text",description:"The value of the input field for a controlled combobox."},defaultSelectedKey:{control:"select",options:["1","2","3"],description:"Key of the selected item for an uncontrolled component."},selectedKey:{control:"select",options:["1","2","3"],description:"Key of the selected item for a controlled component."},disabledKeys:{control:"multi-select",options:["1","2","3"],description:"Array of the disabled keys."},menuTrigger:{control:"select",options:["manual","input","focus"],description:"Controls when the dropdown menu is shown. `manual` will only show the dropdown when the user clicks the button. `input` will show the dropdown when the input is focused & the user enters input. `focus` will show the dropdown when the input is focused"},icon:{table:{defaultValue:{summary:'"search"'}}},variant:{control:"select",options:["default","floating"],table:{defaultValue:{summary:'"default"'}}},size:{table:{defaultValue:{summary:'"medium"'}}},maxHeight:{table:{defaultValue:{summary:"300"}}},dropdownPlacement:{table:{defaultValue:{summary:'"bottom start"'}}}}},t={args:{label:"Combobox label",menuTrigger:"focus",children:[e.jsx(o,{id:"1",children:"Option 1"},"1"),e.jsx(o,{id:"2",children:"Option 2"},"2"),e.jsx(o,{id:"3",children:"Option 3"},"3")]}},r={args:{...t.args,variant:"floating"}},i={args:{...t.args,isLoading:!0,loadingLabel:"Loading"}},n={args:{...t.args,prefixIcon:"search",icon:"arrow_drop_down",size:"large"}},a={args:{...t.args,children:[e.jsx(o,{id:"1",children:"Option 1"},"1"),e.jsx(o,{id:"2",children:"Option 2"},"2"),e.jsx(o,{id:"3",children:"Option 3"},"3"),e.jsx(o,{id:"4",children:"Option 4"},"4"),e.jsx(o,{id:"5",children:"Option 5"},"5"),e.jsx(o,{id:"6",children:"Option 6"},"6"),e.jsx(o,{id:"7",children:"Option 7"},"7"),e.jsx(o,{id:"8",children:"Option 8"},"8"),e.jsx(o,{id:"9",children:"Option 9"},"9"),e.jsx(o,{id:"10",children:"Option 10"},"10"),e.jsx(o,{id:"11",children:"Option 11"},"11"),e.jsx(o,{id:"12",children:"Option 12"},"12"),e.jsx(o,{id:"13",children:"Option 13"},"13"),e.jsx(o,{id:"14",children:"Option 14"},"14"),e.jsx(o,{id:"15",children:"Option 15"},"15"),e.jsx(o,{id:"16",children:"Option 16"},"16"),e.jsx(o,{id:"17",children:"Option 17"},"17"),e.jsx(o,{id:"18",children:"Option 18"},"18"),e.jsx(o,{id:"19",children:"Option 19"},"19"),e.jsx(o,{id:"20",children:"Option 20"},"20")]}},R=[{id:1,name:"Aerospace"},{id:2,name:"Mechanical"},{id:3,name:"Civil"}],s={render:_=>e.jsx(M,{..._,items:R,children:D=>e.jsx(o,{children:D.name})}),args:{label:"Pick an engineering major",menuTrigger:"focus"},parameters:{docs:{source:{language:"jsx",code:`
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
