import{g as z,r as k,j as e,a3 as V}from"./iframe-D0sFwd4Q.js";import{M,R as D}from"./helpers-DzPrqJf5.js";import{F as r}from"./Flex.component-qkjff6QG.js";import{I as s}from"./IconButton.component-CaM8X-rQ.js";import{s as N}from"./displayName-CEXLPPBu.js";import{c as G,u as R}from"./index-CVbAdm-P.js";import{u as P}from"./useRenderProps-BpXcgCx_.js";import{m as C}from"./mixins-DOXUOub5.js";import{m as F,p as _}from"./layout-Dd7m2B0D.js";import{T as t}from"./Text.component-BO2vw686.js";import{V as a}from"./View.component-D23_T1gj.js";import{C as f}from"./CheckBox.component-vz1NkqOj.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./Collection-D5sVd7gR.js";import"./useFocusable-ACmZm6Qh.js";import"./useObjectRef-B8wPKGbw.js";import"./SSRProvider-BapxASXZ.js";import"./BaseButton--MaDCgqN.js";import"./useFocusRing-D4iHP4dN.js";import"./useFocusWithin-bE1tGCOZ.js";import"./usePress-B1nXpcjU.js";import"./useButton-DAo7xOF7.js";import"./filterDOMProps-CeZl_uWj.js";import"./useLink-DAmEzTMr.js";import"./Loading.context-CB0ZnGBr.js";import"./SpinnerLoader.component-CO_9HbZN.js";import"./Loader.component-BgWK-fUp.js";import"./Checkmark.component-C6ui6b9c.js";import"./Spinner.component-DNru7fmM.js";import"./ProgressCircle.component-Cegrz8g-.js";import"./useLabel-BP6BYAUm.js";import"./useLabels-DkTDneLt.js";import"./useNumberFormatter-DNDP1Tds.js";import"./context-AWuOsNBq.js";import"./NumberFormatter-DNR9MAW-.js";import"./colors-PU9nFmCW.js";import"./index-DbsiEl6S.js";import"./MaterialIcon.component-D5LmHG_A.js";import"./Icons.styles-DO8YejdD.js";import"./utils-DqmNl-Il.js";import"./typography-DqSTiArL.js";import"./useFormValidationState-BPG-OeRm.js";import"./useFormValidation-DEEmrAoZ.js";import"./useToggle-CkHZMhHv.js";import"./useFormReset-BvMsyUND.js";import"./Inputs.styles-CITBURL7.js";import"./ComboInput.styles-Bc1ZifMS.js";import"./SkeletonLoader.component-0VMIsDgx.js";import"./TextField.component-Bkvc1wKO.js";import"./useTextField-Bve5lzxG.js";import"./useField-B5HMPDi_.js";import"./Field.styles-GdYqUbjY.js";import"./Provider-PDbhjlwx.js";import"./Label.context-CnfxrhC7.js";import"./Message.context-Cdkonz1G.js";import"./ErrorMessage.context-BgKAmOe7.js";import"./ComboInput.context-BrsZ5B29.js";import"./Input.context-DT1mUpsd.js";import"./TextArea.context-BFAP78eW.js";import"./NumberField.component-B6PWuqVV.js";import"./useEvent-DAt_CJk_.js";import"./useLocalizedStringFormatter-DZIVTt4G.js";import"./useSpinButton-D3IWPaid.js";import"./LiveAnnouncer-CAA6IyTk.js";import"./RequiredMarker-CcNWZN9P.js";import"./Message.component-DHu9VfZ5.js";import"./ErrorMessage.component-Du_z71DU.js";const B=G(),q=z.ul`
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
