import{j as e}from"./iframe-DgEIgRJL.js";import{F as x}from"./Flex.component-DnI0BI93.js";import{R as g}from"./helpers-DY66x9ht.js";import{a as f,D as r}from"./Disclosure.component-CyHDqZy6.js";import"./preload-helper-Dp1pzeXC.js";import"./index-B3MjBKOG.js";import"./useObjectRef-Cymapdz8.js";import"./SSRProvider-DD5VVKJU.js";import"./useRenderProps-iztx6gid.js";import"./index-Biy0CUoC.js";import"./layout-Dd7m2B0D.js";import"./spacing-Bd-CIscW.js";import"./utils-DqmNl-Il.js";import"./scale-CqCDTNu0.js";import"./Collection-XTs81Cnz.js";import"./useFocusable-BuTTYO6D.js";import"./displayName-CEXLPPBu.js";import"./useEvent-BJNsTYCQ.js";import"./Button.component-DamaHZlo.js";import"./BaseButton-yrWz_9zZ.js";import"./mixins-DwVyx3XF.js";import"./useFocusRing-BGbkkkuE.js";import"./useFocusWithin-DIW6wNL4.js";import"./usePress-BwDkhkxs.js";import"./useButton-DJxzHwCK.js";import"./filterDOMProps-CeZl_uWj.js";import"./useLink-B-5lFmx0.js";import"./Loading.context-CtSbd-3c.js";import"./SpinnerLoader.component-dTSh5ciI.js";import"./Loader.component-B99t_0s7.js";import"./Checkmark.component-CInm2FMM.js";import"./Spinner.component-BrFlUGtV.js";import"./ProgressCircle.component-CTdLpa3O.js";import"./useLabel-C-7vBHBj.js";import"./useLabels-DIVqcXgp.js";import"./useNumberFormatter-DZILMUMk.js";import"./context-EXcZGYq1.js";import"./NumberFormatter-DNR9MAW-.js";import"./colors-PU9nFmCW.js";import"./Provider-CM1m_3Po.js";import"./MaterialIcon.component-I3-mJHvq.js";import"./Icons.styles-ic8cRInP.js";const{fn:D}=__STORYBOOK_MODULE_TEST__,ae={title:"Content/Disclosure/DisclosureGroup",component:f,argTypes:{children:g.children,allowsMultipleExpanded:{type:"boolean",description:"Allow multiple panels to be expanded at once",table:{defaultValue:{summary:"false"}}},defaultExpandedKeys:{control:"multi-select",options:["d1","d2"],description:"Keys of the panels that are expanded by default (uncontrolled)"},expandedKeys:{control:"multi-select",options:["d1","d2"],description:"Keys of the panels that are expanded (controlled)"},onExpandedChange:{table:{category:"Events"}},isDisabled:{type:"boolean",description:"Disable all panels"}}},i={args:{onExpandedChange:D(),children:[e.jsxs(x,{$direction:"column",$gap:"10px",children:[e.jsxs(r,{id:"d1",children:[e.jsx(r.Trigger,{children:"First Disclosure"}),e.jsx(r.Panel,{children:e.jsx("p",{style:{fontSize:"25px"},children:"Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eos aliquid consequuntur expedita ratione sed ab fugiat laudantium. Porro expedita, voluptate aspernatur consequatur inventore corporis odio voluptatem quod, corrupti, iste tempora."})})]},"d1"),e.jsxs(r,{id:"d2",children:[e.jsx(r.Trigger,{children:"Second Disclosure"}),e.jsx(r.Panel,{children:e.jsx("p",{style:{fontSize:"25px"},children:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio nemo expedita officia quod, nihil molestiae voluptate vel laudantium facilis culpa debitis labore obcaecati temporibus ut repellendus, ab similique harum accusantium."})})]},"d2")]},"flex")]}},o={args:{...i.args,allowsMultipleExpanded:!0}},t={args:{...i.args,defaultExpandedKeys:["d2"]}},ne=["Primary","AllowsMultipleExpanded","DefaultExpandedKeys"];var s,a,n;i.parameters={...i.parameters,docs:{...(s=i.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
