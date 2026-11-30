import{g as z,r as k,j as e,a3 as V}from"./iframe-Bo9xiwL-.js";import{M,R as D}from"./helpers-C4kCQ-u3.js";import{V as r}from"./View.component-DNu87DBU.js";import{I as s}from"./IconButton.component-VFNqY6e1.js";import{s as N}from"./displayName-CEXLPPBu.js";import{c as G,u as R}from"./index-CqrU4GCL.js";import{u as P}from"./useRenderProps-BnlTWYGw.js";import{m as C}from"./mixins-CHsKzAQl.js";import{m as F,p as _}from"./layout-Dd7m2B0D.js";import{T as t}from"./Text.component-BU8uQ5jF.js";import{F as a}from"./Flex.component-B_mOAHkw.js";import{C as f}from"./CheckBox.component-CQOjQ1Tl.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./Collection-C9Ob6ciQ.js";import"./useFocusable-DgXTnOD6.js";import"./useObjectRef-DiUC--kx.js";import"./SSRProvider-eu_FXDRm.js";import"./colors-PU9nFmCW.js";import"./BaseButton-DMq3r57k.js";import"./useFocusRing-aqU-DO8j.js";import"./useFocusWithin-CjccIMhh.js";import"./usePress-DRtqilon.js";import"./useButton-DXLq_q2O.js";import"./filterDOMProps-CeZl_uWj.js";import"./useLink-B405196K.js";import"./Loading.context-9rk1PD52.js";import"./SpinnerLoader.component-DMevpmd9.js";import"./Spinner.component-Cz9Dkhn1.js";import"./ProgressCircle.component-iLrzvzYu.js";import"./useLabel-CFEzDy-f.js";import"./useLabels-UgNW6Qir.js";import"./useNumberFormatter-Bv5cI3Hx.js";import"./context-Bv5OJANc.js";import"./NumberFormatter-DNR9MAW-.js";import"./Loader.component-CZAx7Zis.js";import"./Checkmark.component-C4JLrpVy.js";import"./index-B_9Z6Wt9.js";import"./MaterialIcon.component-CCYJj4ZX.js";import"./Icons.styles-BvoOCAlB.js";import"./utils-DqmNl-Il.js";import"./typography-DqSTiArL.js";import"./useFormValidationState-CLVGCD1-.js";import"./useFormValidation-jEfbY4dS.js";import"./useToggle-DY2ylvt-.js";import"./useFormReset-Q-bRZBJ6.js";import"./Inputs.styles-BXyGmBeD.js";import"./ComboInput.styles-CJ1o71UP.js";import"./SkeletonLoader.component-BmH0ZJBy.js";import"./TextField.component-U0t2scLp.js";import"./useTextField-CQ8NgYi8.js";import"./useField-SfFFnUxJ.js";import"./Field.styles-C5bpNeyC.js";import"./Provider-CbXv9H5K.js";import"./Label.context-DUudNa37.js";import"./Message.context-BKN4OQi9.js";import"./ErrorMessage.context-CzYFuD4E.js";import"./ComboInput.context-D9fESPdS.js";import"./Input.context-CnXCntrJ.js";import"./TextArea.context-Bcxj6dlK.js";import"./NumberField.component-BlqIksoV.js";import"./useEvent-ClQgNHFx.js";import"./useLocalizedStringFormatter-BjNPL43o.js";import"./useSpinButton-D97Di1PG.js";import"./LiveAnnouncer-CAA6IyTk.js";import"./RequiredMarker-CPMAB5E_.js";import"./Message.component-Dh13QLZR.js";import"./ErrorMessage.component-weib-r9d.js";const B=G(),q=z.ul`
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
`,i=k.forwardRef(function(n,o){[n,o]=R(B,n,o);const{children:d,className:g,style:u,as:x,...$}=n,l=P({componentClassName:"aje-list",children:d,className:g,style:u});return e.jsx(q,{as:x,ref:o,...l,...$,children:l.children})});N(i,"List");const W=k.forwardRef(function(n,o){const{children:d,className:g,style:u,showDivider:x=!0,...$}=n,l=P({componentClassName:"aje-list__item",children:d,className:g,style:u,selectors:{"data-divider":x}});return e.jsx(E,{ref:o,...l,...$,children:l.children})});i.Item=W;N(i.Item,"List.Item");try{i.displayName="List",i.__docgenInfo={description:"Displays a list of items in a vertical layout",displayName:"List",filePath:"/home/runner/work/atomic-libs/atomic-libs/packages/atomic-elements/src/components/Content/List/List.component.tsx",methods:[],props:{as:{defaultValue:{value:'"ul"'},declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/components/Content/List/List.component.tsx",name:"ListProps"}],description:"",name:"as",parent:{fileName:"atomic-libs/packages/atomic-elements/src/components/Content/List/List.component.tsx",name:"ListProps"},required:!1,tags:{default:'"ul"'},type:{name:"enum",raw:'"ol" | "ul"',value:[{value:'"ol"'},{value:'"ul"'}]}},className:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/render.ts",name:"RenderStyleProps"}],description:"",name:"className",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/render.ts",name:"RenderStyleProps"},required:!1,tags:{},type:{name:"RenderClassName<never>"}},style:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/types/render.ts",name:"RenderStyleProps"}],description:"",name:"style",parent:{fileName:"atomic-libs/packages/atomic-elements/src/types/render.ts",name:"RenderStyleProps"},required:!1,tags:{},type:{name:"RenderStyle<never>"}},$m:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/styles/layout.ts",name:"MarginProps"}],description:"",name:"$m",parent:{fileName:"atomic-libs/packages/atomic-elements/src/styles/layout.ts",name:"MarginProps"},required:!1,tags:{},type:{name:"SuggestStrings<Spacing>"}},$mx:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/styles/layout.ts",name:"MarginProps"}],description:"",name:"$mx",parent:{fileName:"atomic-libs/packages/atomic-elements/src/styles/layout.ts",name:"MarginProps"},required:!1,tags:{},type:{name:"SuggestStrings<Spacing>"}},$my:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/styles/layout.ts",name:"MarginProps"}],description:"",name:"$my",parent:{fileName:"atomic-libs/packages/atomic-elements/src/styles/layout.ts",name:"MarginProps"},required:!1,tags:{},type:{name:"SuggestStrings<Spacing>"}},$mt:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/styles/layout.ts",name:"MarginProps"}],description:"",name:"$mt",parent:{fileName:"atomic-libs/packages/atomic-elements/src/styles/layout.ts",name:"MarginProps"},required:!1,tags:{},type:{name:"SuggestStrings<Spacing>"}},$mr:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/styles/layout.ts",name:"MarginProps"}],description:"",name:"$mr",parent:{fileName:"atomic-libs/packages/atomic-elements/src/styles/layout.ts",name:"MarginProps"},required:!1,tags:{},type:{name:"SuggestStrings<Spacing>"}},$mb:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/styles/layout.ts",name:"MarginProps"}],description:"",name:"$mb",parent:{fileName:"atomic-libs/packages/atomic-elements/src/styles/layout.ts",name:"MarginProps"},required:!1,tags:{},type:{name:"SuggestStrings<Spacing>"}},$ml:{defaultValue:null,declarations:[{fileName:"atomic-libs/packages/atomic-elements/src/styles/layout.ts",name:"MarginProps"}],description:"",name:"$ml",parent:{fileName:"atomic-libs/packages/atomic-elements/src/styles/layout.ts",name:"MarginProps"},required:!1,tags:{},type:{name:"SuggestStrings<Spacing>"}}},tags:{}}}catch{}const at={title:"Content/List",component:i,subcomponents:{"List.Item":i.Item},parameters:{cssprops:{list:V}},argTypes:{...D,...M}},m={args:{children:[e.jsxs(i.Item,{children:[e.jsx(t,{as:"div",$size:"3",$weight:"bold",children:"Medicine"}),e.jsx(t,{$size:"2",$color:"neutral500",children:"Description for medicine. Lorem ipsum dolor sit amet, consectetur adipiscing elit."})]},"4"),e.jsxs(i.Item,{children:[e.jsx(t,{as:"div",$size:"3",$weight:"bold",children:"Travelling"}),e.jsx(t,{$size:"2",$color:"neutral500",children:"Description for travelling. Lorem ipsum dolor sit amet, consectetur adipiscing elit."})]},"5"),e.jsxs(i.Item,{children:[e.jsx(t,{as:"div",$size:"3",$weight:"bold",children:"Gaming"}),e.jsx(t,{$size:"2",$color:"neutral500",children:"Description for gaming. Lorem ipsum dolor sit amet, consectetur adipiscing elit."})]},"6")]}},c={args:{children:[e.jsx(i.Item,{children:e.jsxs(a,{$gap:"2",$align:"center",children:[e.jsxs(r,{$flexGrow:"1",children:[e.jsx(t,{as:"div",$size:"3",$weight:"bold",children:"Medicine"}),e.jsx(t,{$size:"2",$color:"neutral500",children:"Description for medicine. Lorem ipsum dolor sit amet, consectetur adipiscing elit."})]}),e.jsx(s,{icon:"edit",variant:"ghost","aria-label":"Edit"}),e.jsx(s,{icon:"close",variant:"ghost","aria-label":"Remove"})]})},"4"),e.jsx(i.Item,{children:e.jsxs(a,{$gap:"2",$align:"center",children:[e.jsxs(r,{$flexGrow:"1",children:[e.jsx(t,{as:"div",$size:"3",$weight:"bold",children:"Travelling"}),e.jsx(t,{$size:"2",$color:"neutral500",children:"Description for travelling. Lorem ipsum dolor sit amet, consectetur adipiscing elit."})]}),e.jsx(s,{icon:"edit",variant:"ghost","aria-label":"Edit"}),e.jsx(s,{icon:"close",variant:"ghost","aria-label":"Remove"})]})},"5"),e.jsx(i.Item,{children:e.jsxs(a,{$gap:"2",$align:"center",children:[e.jsxs(r,{$flexGrow:"1",children:[e.jsx(t,{as:"div",$size:"3",$weight:"bold",children:"Gaming"}),e.jsx(t,{$size:"2",$color:"neutral500",children:"Description for gaming. Lorem ipsum dolor sit amet, consectetur adipiscing elit."})]}),e.jsx(s,{icon:"edit",variant:"ghost","aria-label":"Edit"}),e.jsx(s,{icon:"close",variant:"ghost","aria-label":"Remove"})]})},"6")]}},p={args:{children:[e.jsx(i.Item,{children:e.jsxs(a,{$gap:"2",$align:"center",children:[e.jsx(f,{"aria-label":"Select medicine",defaultSelected:!0}),e.jsxs(r,{$flexGrow:"1",children:[e.jsx(t,{as:"div",$size:"3",$weight:"bold",children:"Medicine"}),e.jsx(t,{$size:"2",$color:"neutral500",children:"Description for medicine. Lorem ipsum dolor sit amet, consectetur adipiscing elit."})]})]})},"4"),e.jsx(i.Item,{children:e.jsxs(a,{$gap:"2",$align:"center",children:[e.jsx(f,{"aria-label":"Select travelling"}),e.jsxs(r,{$flexGrow:"1",children:[e.jsx(t,{as:"div",$size:"3",$weight:"bold",children:"Travelling"}),e.jsx(t,{$size:"2",$color:"neutral500",children:"Description for travelling. Lorem ipsum dolor sit amet, consectetur adipiscing elit."})]})]})},"5"),e.jsx(i.Item,{children:e.jsxs(a,{$gap:"2",$align:"center",children:[e.jsx(f,{"aria-label":"Select gaming",defaultSelected:!0}),e.jsxs(r,{$flexGrow:"1",children:[e.jsx(t,{as:"div",$size:"3",$weight:"bold",children:"Gaming"}),e.jsx(t,{$size:"2",$color:"neutral500",children:"Description for gaming. Lorem ipsum dolor sit amet, consectetur adipiscing elit."})]})]})},"6")]}},nt=["Primary","WithActions","WithSelection"];var y,b,v;m.parameters={...m.parameters,docs:{...(y=m.parameters)==null?void 0:y.docs,source:{originalSource:`{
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
