import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Bt as t,St as n,n as r,r as i,zt as a}from"./iframe-DUNBFU4O.js";import{n as o,t as s}from"./Flex.component-CwVP8LBA.js";import{n as c,r as l,t as u}from"./Disclosure.component-BWFStLNx.js";var d,f,p,m,h,g,_;function v(){return(v=e((()=>{a(),r(),l(),o(),d=n(),t(),{fn:f}=__STORYBOOK_MODULE_TEST__,p=i.meta({title:`Content/Disclosure/DisclosureGroup`,component:c,args:{children:void 0},argTypes:{allowsMultipleExpanded:{type:`boolean`,description:`Allow multiple panels to be expanded at once`,table:{defaultValue:{summary:`false`}}},defaultExpandedKeys:{control:`multi-select`,options:[`d1`,`d2`],description:`Keys of the panels that are expanded by default (uncontrolled)`},expandedKeys:{control:`multi-select`,options:[`d1`,`d2`],description:`Keys of the panels that are expanded (controlled)`},onExpandedChange:{table:{category:`Events`}},isDisabled:{type:`boolean`,description:`Disable all panels`}}}),m=p.story({render:e=>(0,d.jsx)(c,{...e,children:(0,d.jsxs)(s,{$direction:`column`,$gap:`10px`,children:[(0,d.jsxs)(u,{id:`d1`,children:[(0,d.jsx)(u.Trigger,{children:`First Disclosure`}),(0,d.jsx)(u.Panel,{children:(0,d.jsx)(`p`,{style:{fontSize:`25px`},children:`Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eos aliquid consequuntur expedita ratione sed ab fugiat laudantium. Porro expedita, voluptate aspernatur consequatur inventore corporis odio voluptatem quod, corrupti, iste tempora.`})})]}),(0,d.jsxs)(u,{id:`d2`,children:[(0,d.jsx)(u.Trigger,{children:`Second Disclosure`}),(0,d.jsx)(u.Panel,{children:(0,d.jsx)(`p`,{style:{fontSize:`25px`},children:`Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio nemo expedita officia quod, nihil molestiae voluptate vel laudantium facilis culpa debitis labore obcaecati temporibus ut repellendus, ab similique harum accusantium.`})})]})]})}),args:{onExpandedChange:f()}}),h=p.story({...m.input,args:{...m.input.args,allowsMultipleExpanded:!0}}),g=p.story({...m.input,args:{...m.input.args,defaultExpandedKeys:[`d2`]}}),_=[`Primary`,`AllowsMultipleExpanded`,`DefaultExpandedKeys`],m.input.parameters={...m.input.parameters,docs:{...m.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <DisclosureGroup {...args}>
      <Flex $direction="column" $gap="10px">
        <Disclosure id="d1">
          <Disclosure.Trigger>First Disclosure</Disclosure.Trigger>
          <Disclosure.Panel>
            <p style={{ fontSize: "25px" }}>
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eos
              aliquid consequuntur expedita ratione sed ab fugiat laudantium.
              Porro expedita, voluptate aspernatur consequatur inventore
              corporis odio voluptatem quod, corrupti, iste tempora.
            </p>
          </Disclosure.Panel>
        </Disclosure>
        <Disclosure id="d2">
          <Disclosure.Trigger>Second Disclosure</Disclosure.Trigger>
          <Disclosure.Panel>
            <p style={{ fontSize: "25px" }}>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio
              nemo expedita officia quod, nihil molestiae voluptate vel
              laudantium facilis culpa debitis labore obcaecati temporibus ut
              repellendus, ab similique harum accusantium.
            </p>
          </Disclosure.Panel>
        </Disclosure>
      </Flex>
    </DisclosureGroup>
  ),
  args: {
    onExpandedChange: fn(),
  },
})`,...m.input.parameters?.docs?.source}}},h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    allowsMultipleExpanded: true,
  },
})`,...h.input.parameters?.docs?.source}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    defaultExpandedKeys: ["d2"],
  },
})`,...g.input.parameters?.docs?.source}}}})))()}v();export{h as AllowsMultipleExpanded,g as DefaultExpandedKeys,m as Primary,_ as __namedExportsOrder};