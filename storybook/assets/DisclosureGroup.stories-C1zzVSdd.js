import{j as e}from"./iframe-D0sFwd4Q.js";import{F as x}from"./Flex.component-qkjff6QG.js";import{R as g}from"./helpers-DzPrqJf5.js";import{a as f,D as r}from"./Disclosure.component-D1IJcGDB.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CVbAdm-P.js";import"./useObjectRef-B8wPKGbw.js";import"./SSRProvider-BapxASXZ.js";import"./useRenderProps-BpXcgCx_.js";import"./index-DbsiEl6S.js";import"./layout-Dd7m2B0D.js";import"./spacing-Bd-CIscW.js";import"./utils-DqmNl-Il.js";import"./scale-CqCDTNu0.js";import"./Collection-D5sVd7gR.js";import"./useFocusable-ACmZm6Qh.js";import"./displayName-CEXLPPBu.js";import"./useEvent-DAt_CJk_.js";import"./Button.component-BvKgRIaP.js";import"./BaseButton--MaDCgqN.js";import"./mixins-DOXUOub5.js";import"./useFocusRing-D4iHP4dN.js";import"./useFocusWithin-bE1tGCOZ.js";import"./usePress-B1nXpcjU.js";import"./useButton-DAo7xOF7.js";import"./filterDOMProps-CeZl_uWj.js";import"./useLink-DAmEzTMr.js";import"./Loading.context-CB0ZnGBr.js";import"./SpinnerLoader.component-CO_9HbZN.js";import"./Loader.component-BgWK-fUp.js";import"./Checkmark.component-C6ui6b9c.js";import"./Spinner.component-DNru7fmM.js";import"./ProgressCircle.component-Cegrz8g-.js";import"./useLabel-BP6BYAUm.js";import"./useLabels-DkTDneLt.js";import"./useNumberFormatter-DNDP1Tds.js";import"./context-AWuOsNBq.js";import"./NumberFormatter-DNR9MAW-.js";import"./colors-PU9nFmCW.js";import"./Provider-PDbhjlwx.js";import"./MaterialIcon.component-D5LmHG_A.js";import"./Icons.styles-DO8YejdD.js";const{fn:D}=__STORYBOOK_MODULE_TEST__,ae={title:"Content/Disclosure/DisclosureGroup",component:f,argTypes:{children:g.children,allowsMultipleExpanded:{type:"boolean",description:"Allow multiple panels to be expanded at once",table:{defaultValue:{summary:"false"}}},defaultExpandedKeys:{control:"multi-select",options:["d1","d2"],description:"Keys of the panels that are expanded by default (uncontrolled)"},expandedKeys:{control:"multi-select",options:["d1","d2"],description:"Keys of the panels that are expanded (controlled)"},onExpandedChange:{table:{category:"Events"}},isDisabled:{type:"boolean",description:"Disable all panels"}}},i={args:{onExpandedChange:D(),children:[e.jsxs(x,{$direction:"column",$gap:"10px",children:[e.jsxs(r,{id:"d1",children:[e.jsx(r.Trigger,{children:"First Disclosure"}),e.jsx(r.Panel,{children:e.jsx("p",{style:{fontSize:"25px"},children:"Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eos aliquid consequuntur expedita ratione sed ab fugiat laudantium. Porro expedita, voluptate aspernatur consequatur inventore corporis odio voluptatem quod, corrupti, iste tempora."})})]},"d1"),e.jsxs(r,{id:"d2",children:[e.jsx(r.Trigger,{children:"Second Disclosure"}),e.jsx(r.Panel,{children:e.jsx("p",{style:{fontSize:"25px"},children:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio nemo expedita officia quod, nihil molestiae voluptate vel laudantium facilis culpa debitis labore obcaecati temporibus ut repellendus, ab similique harum accusantium."})})]},"d2")]},"flex")]}},o={args:{...i.args,allowsMultipleExpanded:!0}},t={args:{...i.args,defaultExpandedKeys:["d2"]}},ne=["Primary","AllowsMultipleExpanded","DefaultExpandedKeys"];var s,a,n;i.parameters={...i.parameters,docs:{...(s=i.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {
    onExpandedChange: fn(),
    children: [<Flex key="flex" $direction="column" $gap="10px">
        <Disclosure key="d1" id="d1">
          <Disclosure.Trigger>First Disclosure</Disclosure.Trigger>
          <Disclosure.Panel>
            <p style={{
            fontSize: "25px"
          }}>
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eos
              aliquid consequuntur expedita ratione sed ab fugiat laudantium.
              Porro expedita, voluptate aspernatur consequatur inventore
              corporis odio voluptatem quod, corrupti, iste tempora.
            </p>
          </Disclosure.Panel>
        </Disclosure>
        <Disclosure key="d2" id="d2">
          <Disclosure.Trigger>Second Disclosure</Disclosure.Trigger>
          <Disclosure.Panel>
            <p style={{
            fontSize: "25px"
          }}>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio
              nemo expedita officia quod, nihil molestiae voluptate vel
              laudantium facilis culpa debitis labore obcaecati temporibus ut
              repellendus, ab similique harum accusantium.
            </p>
          </Disclosure.Panel>
        </Disclosure>
      </Flex>]
  }
}`,...(n=(a=i.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};var l,p,d;o.parameters={...o.parameters,docs:{...(l=o.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    allowsMultipleExpanded: true
  }
}`,...(d=(p=o.parameters)==null?void 0:p.docs)==null?void 0:d.source}}};var u,c,m;t.parameters={...t.parameters,docs:{...(u=t.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    defaultExpandedKeys: ["d2"]
  }
}`,...(m=(c=t.parameters)==null?void 0:c.docs)==null?void 0:m.source}}};export{o as AllowsMultipleExpanded,t as DefaultExpandedKeys,i as Primary,ne as __namedExportsOrder,ae as default};
