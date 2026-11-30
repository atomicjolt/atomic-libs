import{g as z,r as k,j as e,a3 as V}from"./iframe-BmxXzLjA.js";import{M,R as D}from"./helpers-bINrIqMt.js";import{T as t}from"./Text.component-CJ6Wy1CK.js";import{F as r}from"./Flex.component-BNRMpBVI.js";import{I as s}from"./IconButton.component-NC7ePSfZ.js";import{s as N}from"./displayName-CEXLPPBu.js";import{c as G,u as R}from"./index-DdSpldO2.js";import{u as P}from"./useRenderProps-DfXVZoG_.js";import{m as C}from"./mixins-Barr6aQo.js";import{m as F,p as _}from"./layout-Dd7m2B0D.js";import{V as a}from"./View.component-DxLPDeFK.js";import{C as f}from"./CheckBox.component-Bl32Rjeo.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./Collection-CtVnpjB8.js";import"./useFocusable-Dk29lQ-w.js";import"./useObjectRef-CQGBXimw.js";import"./SSRProvider-C4EeiJzK.js";import"./typography-DqSTiArL.js";import"./colors-PU9nFmCW.js";import"./BaseButton-c5DGRfG4.js";import"./useFocusRing-Dxz801rF.js";import"./useFocusWithin-RYnZiRt7.js";import"./usePress-C4OWLSpL.js";import"./useButton-B9gm0zNa.js";import"./filterDOMProps-CeZl_uWj.js";import"./useLink-hfX5F6AU.js";import"./Loading.context-XOQ_jTL5.js";import"./SpinnerLoader.component-C3q-Ypbk.js";import"./Loader.component-CCwa-TX9.js";import"./Checkmark.component-BD7JNrhN.js";import"./Spinner.component-D91oQfaZ.js";import"./ProgressCircle.component-BkgeZs3a.js";import"./useLabel-BmyKd_4x.js";import"./useLabels-DHXi0b3v.js";import"./useNumberFormatter-C9pk7dwF.js";import"./context-BYfezJFk.js";import"./NumberFormatter-DNR9MAW-.js";import"./index-SUrrfnhQ.js";import"./MaterialIcon.component-Dh0g0baU.js";import"./Icons.styles-5QjWkmnH.js";import"./utils-DqmNl-Il.js";import"./useFormValidationState-CND9Q5h4.js";import"./useFormValidation-ExLGNcQ_.js";import"./useToggle-DlCKqRVy.js";import"./useFormReset-DmGtoM70.js";import"./Inputs.styles-DDzFOODA.js";import"./ComboInput.styles-Dc0m6uMF.js";import"./SkeletonLoader.component-Bvx70x6W.js";import"./TextField.component-RGX1INNe.js";import"./useTextField-ByTrSx62.js";import"./useField-DR_Z6emy.js";import"./Field.styles-B1Ki8z6f.js";import"./Provider-Uyn0DCoq.js";import"./Label.context-CYg4k1GA.js";import"./Message.context-CrPUzt6h.js";import"./ErrorMessage.context-CtBO6fZA.js";import"./ComboInput.context-Cb49U7Pl.js";import"./Input.context-COBz_fB8.js";import"./TextArea.context-BwN8EQIF.js";import"./NumberField.component-DSMOOobM.js";import"./useEvent-B5l1rQIz.js";import"./useLocalizedStringFormatter-BVVXrs4I.js";import"./useSpinButton-D-E7dm27.js";import"./LiveAnnouncer-CAA6IyTk.js";import"./RequiredMarker-BikYfL0u.js";import"./Message.component-C2UYzW3H.js";import"./ErrorMessage.component-BdX3QZl9.js";const B=G(),q=z.ul`
  ${C.Border("list")}
  ${F.defaults({$m:"0"})}
  padding: 0;
  list-style-type: none;
`,E=z.li`
  ${_.defaults({$p:"var(--list-item-padding)"})}

  &[data-divider]:not(:last-child) {
    border-bottom-color: var(--list-divider-border-clr);
    border-bottom-width: var(--list-divider-border-width);
    border-bottom-style: var(--list-divider-border-style);
  }
`,i=k.forwardRef(function(n,o){[n,o]=R(B,n,o);const{children:d,className:g,style:u,as:x,...$}=n,l=P({componentClassName:"aje-list",children:d,className:g,style:u});return e.jsx(q,{as:x,ref:o,...l,...$,children:l.children})});N(i,"List");const W=k.forwardRef(function(n,o){const{children:d,className:g,style:u,showDivider:x=!0,...$}=n,l=P({componentClassName:"aje-list__item",children:d,className:g,style:u,selectors:{"data-divider":x}});return e.jsx(E,{ref:o,...l,...$,children:l.children})});i.Item=W;N(i.Item,"List.Item");try{i.displayName="List",i.__docgenInfo={description:"Displays a list of items in a vertical layout",displayName:"List",filePath:"/home/runner/work/atomic-libs/atomic-libs/packages/atomic-elements/src/components/Content/List/List.component.tsx",methods:[],props:{as:{defaultValue:{value:'"ul"'},declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/components/Content/List/List.component.tsx",name:"ListProps"}],description:"",name:"as",parent:{fileName:"atomic-libs/packages/atomic-elements/src/components/Content/List/List.component.tsx",name:"ListProps"},required:!1,tags:{default:'"ul"'},type:{name:"enum",raw:'"ol" | "ul"',value:[{value:'"ol"'},{value:'"ul"'}]}},className:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/render.ts",name:"RenderStyleProps"}],description:"",name:"className",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/render.ts",name:"RenderStyleProps"},required:!1,tags:{},type:{name:"RenderClassName<never>"}},style:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/render.ts",name:"RenderStyleProps"}],description:"",name:"style",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/render.ts",name:"RenderStyleProps"},required:!1,tags:{},type:{name:"RenderStyle<never>"}},$m:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/styles/layout.ts",name:"MarginProps"}],description:"",name:"$m",parent:{fileName:"atomic-libs/packages/atomic-elements/src/styles/layout.ts",name:"MarginProps"},required:!1,tags:{},type:{name:"SuggestStrings<Spacing>"}},$mx:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/styles/layout.ts",name:"MarginProps"}],description:"",name:"$mx",parent:{fileName:"atomic-libs/packages/atomic-elements/src/styles/layout.ts",name:"MarginProps"},required:!1,tags:{},type:{name:"SuggestStrings<Spacing>"}},$my:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/styles/layout.ts",name:"MarginProps"}],description:"",name:"$my",parent:{fileName:"atomic-libs/packages/atomic-elements/src/styles/layout.ts",name:"MarginProps"},required:!1,tags:{},type:{name:"SuggestStrings<Spacing>"}},$mt:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/styles/layout.ts",name:"MarginProps"}],description:"",name:"$mt",parent:{fileName:"atomic-libs/packages/atomic-elements/src/styles/layout.ts",name:"MarginProps"},required:!1,tags:{},type:{name:"SuggestStrings<Spacing>"}},$mr:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/styles/layout.ts",name:"MarginProps"}],description:"",name:"$mr",parent:{fileName:"atomic-libs/packages/atomic-elements/src/styles/layout.ts",name:"MarginProps"},required:!1,tags:{},type:{name:"SuggestStrings<Spacing>"}},$mb:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/styles/layout.ts",name:"MarginProps"}],description:"",name:"$mb",parent:{fileName:"atomic-libs/packages/atomic-elements/src/styles/layout.ts",name:"MarginProps"},required:!1,tags:{},type:{name:"SuggestStrings<Spacing>"}},$ml:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/styles/layout.ts",name:"MarginProps"}],description:"",name:"$ml",parent:{fileName:"atomic-libs/packages/atomic-elements/src/styles/layout.ts",name:"MarginProps"},required:!1,tags:{},type:{name:"SuggestStrings<Spacing>"}}},tags:{}}}catch{}const at={title:"Content/List",component:i,subcomponents:{"List.Item":i.Item},parameters:{cssprops:{list:V}},argTypes:{...D,...M}},m={args:{children:[e.jsxs(i.Item,{children:[e.jsx(t,{as:"div",$size:"3",$weight:"bold",children:"Medicine"}),e.jsx(t,{$size:"2",$color:"neutral500",children:"Description for medicine. Lorem ipsum dolor sit amet, consectetur adipiscing elit."})]},"4"),e.jsxs(i.Item,{children:[e.jsx(t,{as:"div",$size:"3",$weight:"bold",children:"Travelling"}),e.jsx(t,{$size:"2",$color:"neutral500",children:"Description for travelling. Lorem ipsum dolor sit amet, consectetur adipiscing elit."})]},"5"),e.jsxs(i.Item,{children:[e.jsx(t,{as:"div",$size:"3",$weight:"bold",children:"Gaming"}),e.jsx(t,{$size:"2",$color:"neutral500",children:"Description for gaming. Lorem ipsum dolor sit amet, consectetur adipiscing elit."})]},"6")]}},c={args:{children:[e.jsx(i.Item,{children:e.jsxs(r,{$gap:"2",$align:"center",children:[e.jsxs(a,{$flexGrow:"1",children:[e.jsx(t,{as:"div",$size:"3",$weight:"bold",children:"Medicine"}),e.jsx(t,{$size:"2",$color:"neutral500",children:"Description for medicine. Lorem ipsum dolor sit amet, consectetur adipiscing elit."})]}),e.jsx(s,{icon:"edit",variant:"ghost","aria-label":"Edit"}),e.jsx(s,{icon:"close",variant:"ghost","aria-label":"Remove"})]})},"4"),e.jsx(i.Item,{children:e.jsxs(r,{$gap:"2",$align:"center",children:[e.jsxs(a,{$flexGrow:"1",children:[e.jsx(t,{as:"div",$size:"3",$weight:"bold",children:"Travelling"}),e.jsx(t,{$size:"2",$color:"neutral500",children:"Description for travelling. Lorem ipsum dolor sit amet, consectetur adipiscing elit."})]}),e.jsx(s,{icon:"edit",variant:"ghost","aria-label":"Edit"}),e.jsx(s,{icon:"close",variant:"ghost","aria-label":"Remove"})]})},"5"),e.jsx(i.Item,{children:e.jsxs(r,{$gap:"2",$align:"center",children:[e.jsxs(a,{$flexGrow:"1",children:[e.jsx(t,{as:"div",$size:"3",$weight:"bold",children:"Gaming"}),e.jsx(t,{$size:"2",$color:"neutral500",children:"Description for gaming. Lorem ipsum dolor sit amet, consectetur adipiscing elit."})]}),e.jsx(s,{icon:"edit",variant:"ghost","aria-label":"Edit"}),e.jsx(s,{icon:"close",variant:"ghost","aria-label":"Remove"})]})},"6")]}},p={args:{children:[e.jsx(i.Item,{children:e.jsxs(r,{$gap:"2",$align:"center",children:[e.jsx(f,{"aria-label":"Select medicine",defaultSelected:!0}),e.jsxs(a,{$flexGrow:"1",children:[e.jsx(t,{as:"div",$size:"3",$weight:"bold",children:"Medicine"}),e.jsx(t,{$size:"2",$color:"neutral500",children:"Description for medicine. Lorem ipsum dolor sit amet, consectetur adipiscing elit."})]})]})},"4"),e.jsx(i.Item,{children:e.jsxs(r,{$gap:"2",$align:"center",children:[e.jsx(f,{"aria-label":"Select travelling"}),e.jsxs(a,{$flexGrow:"1",children:[e.jsx(t,{as:"div",$size:"3",$weight:"bold",children:"Travelling"}),e.jsx(t,{$size:"2",$color:"neutral500",children:"Description for travelling. Lorem ipsum dolor sit amet, consectetur adipiscing elit."})]})]})},"5"),e.jsx(i.Item,{children:e.jsxs(r,{$gap:"2",$align:"center",children:[e.jsx(f,{"aria-label":"Select gaming",defaultSelected:!0}),e.jsxs(a,{$flexGrow:"1",children:[e.jsx(t,{as:"div",$size:"3",$weight:"bold",children:"Gaming"}),e.jsx(t,{$size:"2",$color:"neutral500",children:"Description for gaming. Lorem ipsum dolor sit amet, consectetur adipiscing elit."})]})]})},"6")]}},nt=["Primary","WithActions","WithSelection"];var y,b,v;m.parameters={...m.parameters,docs:{...(y=m.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    children: [<List.Item key="4">
        <Text as="div" $size="3" $weight="bold">
          Medicine
        </Text>
        <Text $size="2" $color="neutral500">
          Description for medicine. Lorem ipsum dolor sit amet, consectetur
          adipiscing elit.
        </Text>
      </List.Item>, <List.Item key="5">
        <Text as="div" $size="3" $weight="bold">
          Travelling
        </Text>
        <Text $size="2" $color="neutral500">
          Description for travelling. Lorem ipsum dolor sit amet, consectetur
          adipiscing elit.
        </Text>
      </List.Item>, <List.Item key="6">
        <Text as="div" $size="3" $weight="bold">
          Gaming
        </Text>
        <Text $size="2" $color="neutral500">
          Description for gaming. Lorem ipsum dolor sit amet, consectetur
          adipiscing elit.
        </Text>
      </List.Item>]
  }
}`,...(v=(b=m.parameters)==null?void 0:b.docs)==null?void 0:v.source}}};var L,j,w;c.parameters={...c.parameters,docs:{...(L=c.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    children: [<List.Item key="4">
        <Flex $gap="2" $align="center">
          <View $flexGrow="1">
            <Text as="div" $size="3" $weight="bold">
              Medicine
            </Text>
            <Text $size="2" $color="neutral500">
              Description for medicine. Lorem ipsum dolor sit amet, consectetur
              adipiscing elit.
            </Text>
          </View>
          <IconButton icon="edit" variant="ghost" aria-label="Edit" />
          <IconButton icon="close" variant="ghost" aria-label="Remove" />
        </Flex>
      </List.Item>, <List.Item key="5">
        <Flex $gap="2" $align="center">
          <View $flexGrow="1">
            <Text as="div" $size="3" $weight="bold">
              Travelling
            </Text>
            <Text $size="2" $color="neutral500">
              Description for travelling. Lorem ipsum dolor sit amet,
              consectetur adipiscing elit.
            </Text>
          </View>
          <IconButton icon="edit" variant="ghost" aria-label="Edit" />
          <IconButton icon="close" variant="ghost" aria-label="Remove" />
        </Flex>
      </List.Item>, <List.Item key="6">
        <Flex $gap="2" $align="center">
          <View $flexGrow="1">
            <Text as="div" $size="3" $weight="bold">
              Gaming
            </Text>
            <Text $size="2" $color="neutral500">
              Description for gaming. Lorem ipsum dolor sit amet, consectetur
              adipiscing elit.
            </Text>
          </View>
          <IconButton icon="edit" variant="ghost" aria-label="Edit" />
          <IconButton icon="close" variant="ghost" aria-label="Remove" />
        </Flex>
      </List.Item>]
  }
}`,...(w=(j=c.parameters)==null?void 0:j.docs)==null?void 0:w.source}}};var T,I,S;p.parameters={...p.parameters,docs:{...(T=p.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    children: [<List.Item key="4">
        <Flex $gap="2" $align="center">
          <CheckBox aria-label="Select medicine" defaultSelected />
          <View $flexGrow="1">
            <Text as="div" $size="3" $weight="bold">
              Medicine
            </Text>
            <Text $size="2" $color="neutral500">
              Description for medicine. Lorem ipsum dolor sit amet, consectetur
              adipiscing elit.
            </Text>
          </View>
        </Flex>
      </List.Item>, <List.Item key="5">
        <Flex $gap="2" $align="center">
          <CheckBox aria-label="Select travelling" />
          <View $flexGrow="1">
            <Text as="div" $size="3" $weight="bold">
              Travelling
            </Text>
            <Text $size="2" $color="neutral500">
              Description for travelling. Lorem ipsum dolor sit amet,
              consectetur adipiscing elit.
            </Text>
          </View>
        </Flex>
      </List.Item>, <List.Item key="6">
        <Flex $gap="2" $align="center">
          <CheckBox aria-label="Select gaming" defaultSelected />
          <View $flexGrow="1">
            <Text as="div" $size="3" $weight="bold">
              Gaming
            </Text>
            <Text $size="2" $color="neutral500">
              Description for gaming. Lorem ipsum dolor sit amet, consectetur
              adipiscing elit.
            </Text>
          </View>
        </Flex>
      </List.Item>]
  }
}`,...(S=(I=p.parameters)==null?void 0:I.docs)==null?void 0:S.source}}};export{m as Primary,c as WithActions,p as WithSelection,nt as __namedExportsOrder,at as default};
