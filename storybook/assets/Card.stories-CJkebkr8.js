import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{dt as t,n,p as r,r as i,v as a}from"./iframe-C6lAKzM7.js";import{n as o,t as s}from"./IconButton.component-B2jAlznL.js";import{n as c,t as l}from"./Flex.component-CD1qE-wt.js";import{n as u,t as d}from"./Divider.component-YzC4JXBb.js";import{n as f,t as p}from"./Text.component-BH66g-zf.js";import{n as m,t as h}from"./Card.component-7tDwNU5f.js";var g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{n(),a(),u(),f(),o(),c(),m(),g=t(),_=i.meta({title:`Content/Card`,component:h,parameters:{cssprops:{card:r}},argTypes:{$bg:{table:{defaultValue:{summary:`"var(--card-bg-clr)"`}}},$p:{table:{defaultValue:{summary:`"var(--card-padding)"`}}}},subcomponents:{"Card.Header":h.Header,"Card.Title":h.Title,"Card.Panel":h.Panel,"Card.Columns":h.Columns,"Card.Stack":h.Stack,"Card.Grid":h.Grid}}),v=_.story({render:e=>(0,g.jsxs)(h,{...e,children:[(0,g.jsx)(h.Header,{children:(0,g.jsx)(h.Title,{children:`Card Title`})}),(0,g.jsx)(h.Panel,{children:(0,g.jsx)(p,{$size:`3`,children:`Here is some content within a panel`})})]})}),y=_.story({render:e=>(0,g.jsxs)(h,{...e,children:[(0,g.jsx)(h.Header,{children:(0,g.jsx)(h.Title,{children:`Card Title`})}),(0,g.jsxs)(h.Columns,{children:[(0,g.jsx)(h.Panel,{children:(0,g.jsx)(p,{$size:`3`,children:`Column 1`})}),(0,g.jsx)(h.Panel,{children:(0,g.jsx)(p,{$size:`3`,children:`Column 2`})})]})]})}),b=_.story({render:e=>(0,g.jsxs)(h,{...e,children:[(0,g.jsx)(h.Header,{children:(0,g.jsx)(h.Title,{children:`Card Title`})}),(0,g.jsxs)(h.Stack,{children:[(0,g.jsx)(h.Panel,{children:(0,g.jsx)(p,{$size:`3`,children:`Stack 1`})}),(0,g.jsx)(h.Panel,{children:(0,g.jsx)(p,{$size:`3`,children:`Stack 2`})})]})]})}),x=_.story({render:e=>(0,g.jsxs)(h,{...e,children:[(0,g.jsx)(h.Header,{children:(0,g.jsx)(h.Title,{children:`Card Title`})}),(0,g.jsxs)(h.Grid,{$columns:`2`,$rows:`2`,children:[(0,g.jsx)(h.Panel,{children:(0,g.jsx)(p,{$size:`3`,children:`Panel 1`})}),(0,g.jsx)(h.Panel,{children:(0,g.jsx)(p,{$size:`3`,children:`Panel 2`})}),(0,g.jsx)(h.Panel,{children:(0,g.jsx)(p,{$size:`3`,children:`Panel 3`})}),(0,g.jsx)(h.Panel,{children:(0,g.jsx)(p,{$size:`3`,children:`Panel 4`})})]})]})}),S=_.story({render:e=>(0,g.jsxs)(h,{...e,children:[(0,g.jsx)(h.Panel,{children:(0,g.jsx)(p,{$size:`3`,children:`Here is some content within a panel`})}),(0,g.jsx)(d,{}),(0,g.jsx)(h.Panel,{children:(0,g.jsx)(p,{$size:`3`,children:`Here is some content within a panel`})})]})}),C=_.story({render:e=>(0,g.jsxs)(h,{...e,children:[(0,g.jsxs)(h.Header,{$justify:`space-between`,children:[(0,g.jsx)(h.Title,{children:`Card Title`}),(0,g.jsxs)(l,{$gap:`2`,children:[(0,g.jsx)(s,{icon:`add`,"aria-label":`Add`}),(0,g.jsx)(s,{icon:`delete`,"aria-label":`Delete`})]})]}),(0,g.jsx)(h.Panel,{children:(0,g.jsx)(p,{$size:`3`,children:`Here is some content within a panel`})})]})}),w=[`Primary`,`WithColumns`,`WithStack`,`WithGrid`,`WithDivider`,`WithActions`],v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <Card {...args}>
      <Card.Header>
        <Card.Title>Card Title</Card.Title>
      </Card.Header>
      <Card.Panel>
        <Text $size="3">Here is some content within a panel</Text>
      </Card.Panel>
    </Card>
  ),
})`,...v.input.parameters?.docs?.source}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <Card {...args}>
      <Card.Header>
        <Card.Title>Card Title</Card.Title>
      </Card.Header>
      <Card.Columns>
        <Card.Panel>
          <Text $size="3">Column 1</Text>
        </Card.Panel>
        <Card.Panel>
          <Text $size="3">Column 2</Text>
        </Card.Panel>
      </Card.Columns>
    </Card>
  ),
})`,...y.input.parameters?.docs?.source}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <Card {...args}>
      <Card.Header>
        <Card.Title>Card Title</Card.Title>
      </Card.Header>
      <Card.Stack>
        <Card.Panel>
          <Text $size="3">Stack 1</Text>
        </Card.Panel>
        <Card.Panel>
          <Text $size="3">Stack 2</Text>
        </Card.Panel>
      </Card.Stack>
    </Card>
  ),
})`,...b.input.parameters?.docs?.source}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <Card {...args}>
      <Card.Header>
        <Card.Title>Card Title</Card.Title>
      </Card.Header>
      <Card.Grid $columns="2" $rows="2">
        <Card.Panel>
          <Text $size="3">Panel 1</Text>
        </Card.Panel>
        <Card.Panel>
          <Text $size="3">Panel 2</Text>
        </Card.Panel>
        <Card.Panel>
          <Text $size="3">Panel 3</Text>
        </Card.Panel>
        <Card.Panel>
          <Text $size="3">Panel 4</Text>
        </Card.Panel>
      </Card.Grid>
    </Card>
  ),
})`,...x.input.parameters?.docs?.source}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <Card {...args}>
      <Card.Panel>
        <Text $size="3">Here is some content within a panel</Text>
      </Card.Panel>
      <Divider />
      <Card.Panel>
        <Text $size="3">Here is some content within a panel</Text>
      </Card.Panel>
    </Card>
  ),
})`,...S.input.parameters?.docs?.source}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <Card {...args}>
      <Card.Header $justify="space-between">
        <Card.Title>Card Title</Card.Title>
        <Flex $gap="2">
          <IconButton icon="add" aria-label="Add" />
          <IconButton icon="delete" aria-label="Delete" />
        </Flex>
      </Card.Header>
      <Card.Panel>
        <Text $size="3">Here is some content within a panel</Text>
      </Card.Panel>
    </Card>
  ),
})`,...C.input.parameters?.docs?.source}}}})))()}T();export{v as Primary,C as WithActions,y as WithColumns,S as WithDivider,x as WithGrid,b as WithStack,w as __namedExportsOrder};