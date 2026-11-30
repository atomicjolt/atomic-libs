import{c as b,j as e}from"./iframe-BmxXzLjA.js";import{T as a}from"./Text.component-CJ6Wy1CK.js";import{I as o}from"./IconButton.component-NC7ePSfZ.js";import{F as f}from"./Flex.component-BNRMpBVI.js";import{C as r}from"./Card.component-1dlKLZJQ.js";import{D as W}from"./Divider.component-B-J__3CX.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DdSpldO2.js";import"./useObjectRef-CQGBXimw.js";import"./SSRProvider-C4EeiJzK.js";import"./useRenderProps-DfXVZoG_.js";import"./index-SUrrfnhQ.js";import"./typography-DqSTiArL.js";import"./scale-CqCDTNu0.js";import"./layout-Dd7m2B0D.js";import"./spacing-Bd-CIscW.js";import"./utils-DqmNl-Il.js";import"./colors-PU9nFmCW.js";import"./BaseButton-c5DGRfG4.js";import"./mixins-Barr6aQo.js";import"./useFocusRing-Dxz801rF.js";import"./useFocusable-Dk29lQ-w.js";import"./useFocusWithin-RYnZiRt7.js";import"./usePress-C4OWLSpL.js";import"./useButton-B9gm0zNa.js";import"./filterDOMProps-CeZl_uWj.js";import"./useLink-hfX5F6AU.js";import"./Loading.context-XOQ_jTL5.js";import"./SpinnerLoader.component-C3q-Ypbk.js";import"./Loader.component-CCwa-TX9.js";import"./Checkmark.component-BD7JNrhN.js";import"./Spinner.component-D91oQfaZ.js";import"./ProgressCircle.component-BkgeZs3a.js";import"./useLabel-BmyKd_4x.js";import"./useLabels-DHXi0b3v.js";import"./useNumberFormatter-C9pk7dwF.js";import"./context-BYfezJFk.js";import"./NumberFormatter-DNR9MAW-.js";import"./MaterialIcon.component-Dh0g0baU.js";import"./Icons.styles-5QjWkmnH.js";import"./displayName-CEXLPPBu.js";import"./Grid.component-DCqJ2rRQ.js";const je={title:"Content/Card",component:r,parameters:{cssprops:{card:b}},argTypes:{$bg:{table:{defaultValue:{summary:'"var(--card-bg-clr)"'}}},$p:{table:{defaultValue:{summary:'"var(--card-padding)"'}}}},subcomponents:{"Card.Header":r.Header,"Card.Title":r.Title,"Card.Panel":r.Panel,"Card.Columns":r.Columns,"Card.Stack":r.Stack,"Card.Grid":r.Grid}},n={args:{children:[e.jsx(r.Header,{children:e.jsx(r.Title,{children:"Card Title"})},"header"),e.jsx(r.Panel,{children:e.jsx(a,{$size:"3",children:"Here is some content within a panel"})},"panel")]}},i={args:{children:[e.jsx(r.Header,{children:e.jsx(r.Title,{children:"Card Title"})},"header"),e.jsxs(r.Columns,{children:[e.jsx(r.Panel,{children:e.jsx(a,{$size:"3",children:"Column 1"})}),e.jsx(r.Panel,{children:e.jsx(a,{$size:"3",children:"Column 2"})})]},"columns")]}},s={args:{children:[e.jsx(r.Header,{children:e.jsx(r.Title,{children:"Card Title"})},"header"),e.jsxs(r.Stack,{children:[e.jsx(r.Panel,{children:e.jsx(a,{$size:"3",children:"Stack 1"})}),e.jsx(r.Panel,{children:e.jsx(a,{$size:"3",children:"Stack 2"})})]},"stack")]}},t={args:{children:[e.jsx(r.Header,{children:e.jsx(r.Title,{children:"Card Title"})},"header"),e.jsxs(r.Grid,{$columns:"2",$rows:"2",children:[e.jsx(r.Panel,{children:e.jsx(a,{$size:"3",children:"Panel 1"})}),e.jsx(r.Panel,{children:e.jsx(a,{$size:"3",children:"Panel 2"})}),e.jsx(r.Panel,{children:e.jsx(a,{$size:"3",children:"Panel 3"})}),e.jsx(r.Panel,{children:e.jsx(a,{$size:"3",children:"Panel 4"})})]},"grid")]}},d={args:{...n.args,children:[e.jsx(r.Panel,{children:e.jsx(a,{$size:"3",children:"Here is some content within a panel"})},"panel1"),e.jsx(W,{},"divider"),e.jsx(r.Panel,{children:e.jsx(a,{$size:"3",children:"Here is some content within a panel"})},"panel2")]}},l={args:{...n.args,children:[e.jsxs(r.Header,{$justify:"space-between",children:[e.jsx(r.Title,{children:"Card Title"}),e.jsxs(f,{$gap:"2",children:[e.jsx(o,{icon:"add","aria-label":"Add"}),e.jsx(o,{icon:"delete","aria-label":"Delete"})]})]},"header"),e.jsx(r.Panel,{children:e.jsx(a,{$size:"3",children:"Here is some content within a panel"})},"panel")]}},$e=["Primary","WithColumns","WithStack","WithGrid","WithDivider","WithActions"];var c,m,p;n.parameters={...n.parameters,docs:{...(c=n.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    children: [<Card.Header key="header">
        <Card.Title>Card Title</Card.Title>
      </Card.Header>, <Card.Panel key="panel">
        <Text $size="3">Here is some content within a panel</Text>
      </Card.Panel>]
  }
}`,...(p=(m=n.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};var C,h,x;i.parameters={...i.parameters,docs:{...(C=i.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    children: [<Card.Header key="header">
        <Card.Title>Card Title</Card.Title>
      </Card.Header>, <Card.Columns key="columns">
        <Card.Panel>
          <Text $size="3">Column 1</Text>
        </Card.Panel>
        <Card.Panel>
          <Text $size="3">Column 2</Text>
        </Card.Panel>
      </Card.Columns>]
  }
}`,...(x=(h=i.parameters)==null?void 0:h.docs)==null?void 0:x.source}}};var T,P,u;s.parameters={...s.parameters,docs:{...(T=s.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    children: [<Card.Header key="header">
        <Card.Title>Card Title</Card.Title>
      </Card.Header>, <Card.Stack key="stack">
        <Card.Panel>
          <Text $size="3">Stack 1</Text>
        </Card.Panel>
        <Card.Panel>
          <Text $size="3">Stack 2</Text>
        </Card.Panel>
      </Card.Stack>]
  }
}`,...(u=(P=s.parameters)==null?void 0:P.docs)==null?void 0:u.source}}};var j,$,g;t.parameters={...t.parameters,docs:{...(j=t.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    children: [<Card.Header key="header">
        <Card.Title>Card Title</Card.Title>
      </Card.Header>, <Card.Grid key="grid" $columns="2" $rows="2">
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
      </Card.Grid>]
  }
}`,...(g=($=t.parameters)==null?void 0:$.docs)==null?void 0:g.source}}};var k,H,z;d.parameters={...d.parameters,docs:{...(k=d.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    children: [<Card.Panel key="panel1">
        <Text $size="3">Here is some content within a panel</Text>
      </Card.Panel>, <Divider key="divider" />, <Card.Panel key="panel2">
        <Text $size="3">Here is some content within a panel</Text>
      </Card.Panel>]
  }
}`,...(z=(H=d.parameters)==null?void 0:H.docs)==null?void 0:z.source}}};var y,S,w;l.parameters={...l.parameters,docs:{...(y=l.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    children: [<Card.Header key="header" $justify="space-between">
        <Card.Title>Card Title</Card.Title>
        <Flex $gap="2">
          <IconButton icon="add" aria-label="Add" />
          <IconButton icon="delete" aria-label="Delete" />
        </Flex>
      </Card.Header>, <Card.Panel key="panel">
        <Text $size="3">Here is some content within a panel</Text>
      </Card.Panel>]
  }
}`,...(w=(S=l.parameters)==null?void 0:S.docs)==null?void 0:w.source}}};export{n as Primary,l as WithActions,i as WithColumns,d as WithDivider,t as WithGrid,s as WithStack,$e as __namedExportsOrder,je as default};
