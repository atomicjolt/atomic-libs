import{p as K,i as F,q as z,j as e}from"./iframe-BmxXzLjA.js";import{d as E,e as q,I as H}from"./helpers-bINrIqMt.js";import{I as o}from"./Collection-CtVnpjB8.js";import{C as M}from"./ComboBox.component-B6RjUbVA.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./useFocusable-Dk29lQ-w.js";import"./useObjectRef-CQGBXimw.js";import"./SSRProvider-C4EeiJzK.js";import"./IconButton.component-NC7ePSfZ.js";import"./BaseButton-c5DGRfG4.js";import"./mixins-Barr6aQo.js";import"./index-DdSpldO2.js";import"./useRenderProps-DfXVZoG_.js";import"./index-SUrrfnhQ.js";import"./useFocusRing-Dxz801rF.js";import"./useFocusWithin-RYnZiRt7.js";import"./usePress-C4OWLSpL.js";import"./useButton-B9gm0zNa.js";import"./filterDOMProps-CeZl_uWj.js";import"./useLink-hfX5F6AU.js";import"./Loading.context-XOQ_jTL5.js";import"./SpinnerLoader.component-C3q-Ypbk.js";import"./Loader.component-CCwa-TX9.js";import"./Flex.component-BNRMpBVI.js";import"./layout-Dd7m2B0D.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-BD7JNrhN.js";import"./Spinner.component-D91oQfaZ.js";import"./ProgressCircle.component-BkgeZs3a.js";import"./useLabel-BmyKd_4x.js";import"./useLabels-DHXi0b3v.js";import"./useNumberFormatter-C9pk7dwF.js";import"./context-BYfezJFk.js";import"./NumberFormatter-DNR9MAW-.js";import"./colors-PU9nFmCW.js";import"./MaterialIcon.component-Dh0g0baU.js";import"./Icons.styles-5QjWkmnH.js";import"./ListBox.component-CfMzZ1eL.js";import"./useSelectableList-DT03cQPs.js";import"./useSelectableItem-y_q_jzwQ.js";import"./useEvent-B5l1rQIz.js";import"./scrollIntoView-DuDju04b.js";import"./isScrollable-BSEN4xi5.js";import"./FocusScope-DUK3F2RS.js";import"./useDescription-BJ1LTGd3.js";import"./DOMLayoutDelegate-CDl6t064.js";import"./useCollator-DgK3aUb6.js";import"./getItemCount-BUwkC-YS.js";import"./useHover-CGcr3uBQ.js";import"./useForwardedRef-OO917c1V.js";import"./useCollectionRenderer-DdfzzFCy.js";import"./Provider-Uyn0DCoq.js";import"./Label.component-Dzhie5dO.js";import"./Label.context-CYg4k1GA.js";import"./useListState-Cn522Lg4.js";import"./Divider.component-B-J__3CX.js";import"./FloatingFieldInputWrapper-BzplDX39.js";import"./Message.component-C2UYzW3H.js";import"./Message.context-CrPUzt6h.js";import"./ErrorMessage.component-BdX3QZl9.js";import"./ErrorMessage.context-CtBO6fZA.js";import"./Dropdowns.styles-B6evcoJX.js";import"./SkeletonLoader.component-Bvx70x6W.js";import"./ComboBoxField.component-C9i7aVQD.js";import"./useFilter-DrLue40c.js";import"./LiveAnnouncer-CAA6IyTk.js";import"./context-CDG99Dwb.js";import"./getScrollParent-BL0kfGii.js";import"./useUpdateEffect-B3S_YbWc.js";import"./useFormValidationState-CND9Q5h4.js";import"./useLocalizedStringFormatter-BVVXrs4I.js";import"./useMenuTrigger-Cm-bd5ou.js";import"./useOverlayTrigger-MQue0t9a.js";import"./useCloseOnScroll-D_oXMDZN.js";import"./useTextField-ByTrSx62.js";import"./useFormReset-DmGtoM70.js";import"./useField-DR_Z6emy.js";import"./useFormValidation-ExLGNcQ_.js";import"./Popover.context-C5uhvOyP.js";import"./useSingleSelectListState-Bn6r6Lle.js";import"./useOverlayTriggerState-BYzGsRIK.js";import"./PressResponder-B7w_jvDO.js";import"./Input.context-COBz_fB8.js";import"./ComboInput.context-Cb49U7Pl.js";import"./ComboInput.component-Bvi344kC.js";import"./ComboInput.styles-Dc0m6uMF.js";import"./Input.component-BeMy49A2.js";import"./Popover.component-B5Bw7PTe.js";import"./VisuallyHidden-D2XIvKrz.js";import"./useOverlayPosition-w3L3e9gK.js";const To={title:"Dropdowns/Selection/ComboBox",component:M,parameters:{layout:"centered",cssprops:{dropdown:z,input:F,listbox:K}},argTypes:{...H,autoFocus:q.autoFocus,...E,children:{control:!1},allowsCustomValue:{control:"boolean",description:"Whether the ComboBox allows the user to enter a custom value. If true, the ComboBox will allow the user to enter a value that is not in the list of options. If false, the ComboBox will only allow the user to select from the list of options."},defaultInputValue:{control:"text",description:"The default value of the input field for an uncontrolled combobox"},inputValue:{control:"text",description:"The value of the input field for a controlled combobox."},defaultSelectedKey:{control:"select",options:["1","2","3"],description:"Key of the selected item for an uncontrolled component."},selectedKey:{control:"select",options:["1","2","3"],description:"Key of the selected item for a controlled component."},disabledKeys:{control:"multi-select",options:["1","2","3"],description:"Array of the disabled keys."},menuTrigger:{control:"select",options:["manual","input","focus"],description:"Controls when the dropdown menu is shown. `manual` will only show the dropdown when the user clicks the button. `input` will show the dropdown when the input is focused & the user enters input. `focus` will show the dropdown when the input is focused"},icon:{table:{defaultValue:{summary:'"search"'}}},variant:{control:"select",options:["default","floating"],table:{defaultValue:{summary:'"default"'}}},size:{table:{defaultValue:{summary:'"medium"'}}},maxHeight:{table:{defaultValue:{summary:"300"}}},dropdownPlacement:{table:{defaultValue:{summary:'"bottom start"'}}}}},t={args:{label:"Combobox label",menuTrigger:"focus",children:[e.jsx(o,{id:"1",children:"Option 1"},"1"),e.jsx(o,{id:"2",children:"Option 2"},"2"),e.jsx(o,{id:"3",children:"Option 3"},"3")]}},r={args:{...t.args,variant:"floating"}},i={args:{...t.args,isLoading:!0,loadingLabel:"Loading"}},n={args:{...t.args,prefixIcon:"search",icon:"arrow_drop_down",size:"large"}},a={args:{...t.args,children:[e.jsx(o,{id:"1",children:"Option 1"},"1"),e.jsx(o,{id:"2",children:"Option 2"},"2"),e.jsx(o,{id:"3",children:"Option 3"},"3"),e.jsx(o,{id:"4",children:"Option 4"},"4"),e.jsx(o,{id:"5",children:"Option 5"},"5"),e.jsx(o,{id:"6",children:"Option 6"},"6"),e.jsx(o,{id:"7",children:"Option 7"},"7"),e.jsx(o,{id:"8",children:"Option 8"},"8"),e.jsx(o,{id:"9",children:"Option 9"},"9"),e.jsx(o,{id:"10",children:"Option 10"},"10"),e.jsx(o,{id:"11",children:"Option 11"},"11"),e.jsx(o,{id:"12",children:"Option 12"},"12"),e.jsx(o,{id:"13",children:"Option 13"},"13"),e.jsx(o,{id:"14",children:"Option 14"},"14"),e.jsx(o,{id:"15",children:"Option 15"},"15"),e.jsx(o,{id:"16",children:"Option 16"},"16"),e.jsx(o,{id:"17",children:"Option 17"},"17"),e.jsx(o,{id:"18",children:"Option 18"},"18"),e.jsx(o,{id:"19",children:"Option 19"},"19"),e.jsx(o,{id:"20",children:"Option 20"},"20")]}},R=[{id:1,name:"Aerospace"},{id:2,name:"Mechanical"},{id:3,name:"Civil"}],s={render:_=>e.jsx(M,{..._,items:R,children:D=>e.jsx(o,{children:D.name})}),args:{label:"Pick an engineering major",menuTrigger:"focus"},parameters:{docs:{source:{language:"jsx",code:`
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
