import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Ot as t,dt as n,kt as r,n as i,r as a}from"./iframe-Dr8HJHax.js";import{n as o,t as s}from"./Flex.component-BCFKrwZe.js";import{n as c,r as l,t as u}from"./Disclosure.component-pyjOXyN3.js";import{C as d,v as f}from"./helpers-Bw3aO825.js";var p,m,h,g,_,v,y;function b(){return(b=e((()=>{t(),i(),l(),o(),d(),p=n(),r(),{fn:m}=__STORYBOOK_MODULE_TEST__,h=a.meta({title:`Content/Disclosure/DisclosureGroup`,component:c,args:{children:void 0},argTypes:{children:f.children,allowsMultipleExpanded:{type:`boolean`,description:`Allow multiple panels to be expanded at once`,table:{defaultValue:{summary:`false`}}},defaultExpandedKeys:{control:`multi-select`,options:[`d1`,`d2`],description:`Keys of the panels that are expanded by default (uncontrolled)`},expandedKeys:{control:`multi-select`,options:[`d1`,`d2`],description:`Keys of the panels that are expanded (controlled)`},onExpandedChange:{table:{category:`Events`}},isDisabled:{type:`boolean`,description:`Disable all panels`}}}),g=h.story({render:e=>(0,p.jsx)(c,{...e,children:(0,p.jsxs)(s,{$direction:`column`,$gap:`10px`,children:[(0,p.jsxs)(u,{id:`d1`,children:[(0,p.jsx)(u.Trigger,{children:`First Disclosure`}),(0,p.jsx)(u.Panel,{children:(0,p.jsx)(`p`,{style:{fontSize:`25px`},children:`Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eos aliquid consequuntur expedita ratione sed ab fugiat laudantium. Porro expedita, voluptate aspernatur consequatur inventore corporis odio voluptatem quod, corrupti, iste tempora.`})})]}),(0,p.jsxs)(u,{id:`d2`,children:[(0,p.jsx)(u.Trigger,{children:`Second Disclosure`}),(0,p.jsx)(u.Panel,{children:(0,p.jsx)(`p`,{style:{fontSize:`25px`},children:`Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio nemo expedita officia quod, nihil molestiae voluptate vel laudantium facilis culpa debitis labore obcaecati temporibus ut repellendus, ab similique harum accusantium.`})})]})]})}),args:{onExpandedChange:m()}}),_=h.story({...g.input,args:{...g.input.args,allowsMultipleExpanded:!0}}),v=h.story({...g.input,args:{...g.input.args,defaultExpandedKeys:[`d2`]}}),y=[`Primary`,`AllowsMultipleExpanded`,`DefaultExpandedKeys`],g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...g.input.parameters?.docs?.source}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    allowsMultipleExpanded: true,
  },
})`,..._.input.parameters?.docs?.source}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    defaultExpandedKeys: ["d2"],
  },
})`,...v.input.parameters?.docs?.source}}}})))()}b();export{_ as AllowsMultipleExpanded,v as DefaultExpandedKeys,g as Primary,y as __namedExportsOrder};