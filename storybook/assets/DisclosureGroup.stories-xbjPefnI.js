import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{lt as t}from"./iframe-sb4HCJml.js";import{n,t as r}from"./Flex.component-DTw3F0Bx.js";import{n as i,r as a,t as o}from"./Disclosure.component-DCEA0PMf.js";import{w as s,y as c}from"./helpers-BGzvtJ43.js";var l,u,d,f,p,m,h;function g(){return(g=e((()=>{a(),n(),s(),l=t(),{fn:u}=__STORYBOOK_MODULE_TEST__,d={title:`Content/Disclosure/DisclosureGroup`,component:i,argTypes:{children:c.children,allowsMultipleExpanded:{type:`boolean`,description:`Allow multiple panels to be expanded at once`,table:{defaultValue:{summary:`false`}}},defaultExpandedKeys:{control:`multi-select`,options:[`d1`,`d2`],description:`Keys of the panels that are expanded by default (uncontrolled)`},expandedKeys:{control:`multi-select`,options:[`d1`,`d2`],description:`Keys of the panels that are expanded (controlled)`},onExpandedChange:{table:{category:`Events`}},isDisabled:{type:`boolean`,description:`Disable all panels`}}},f={args:{onExpandedChange:u(),children:[(0,l.jsxs)(r,{$direction:`column`,$gap:`10px`,children:[(0,l.jsxs)(o,{id:`d1`,children:[(0,l.jsx)(o.Trigger,{children:`First Disclosure`}),(0,l.jsx)(o.Panel,{children:(0,l.jsx)(`p`,{style:{fontSize:`25px`},children:`Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eos aliquid consequuntur expedita ratione sed ab fugiat laudantium. Porro expedita, voluptate aspernatur consequatur inventore corporis odio voluptatem quod, corrupti, iste tempora.`})})]},`d1`),(0,l.jsxs)(o,{id:`d2`,children:[(0,l.jsx)(o.Trigger,{children:`Second Disclosure`}),(0,l.jsx)(o.Panel,{children:(0,l.jsx)(`p`,{style:{fontSize:`25px`},children:`Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio nemo expedita officia quod, nihil molestiae voluptate vel laudantium facilis culpa debitis labore obcaecati temporibus ut repellendus, ab similique harum accusantium.`})})]},`d2`)]},`flex`)]}},p={args:{...f.args,allowsMultipleExpanded:!0}},m={args:{...f.args,defaultExpandedKeys:[`d2`]}},h=[`Primary`,`AllowsMultipleExpanded`,`DefaultExpandedKeys`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    allowsMultipleExpanded: true
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    defaultExpandedKeys: ["d2"]
  }
}`,...m.parameters?.docs?.source}}}})))()}g();export{p as AllowsMultipleExpanded,m as DefaultExpandedKeys,f as Primary,h as __namedExportsOrder,d as default};