import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{lt as t}from"./iframe-sb4HCJml.js";import{n,t as r}from"./Flex.component-DTw3F0Bx.js";import{n as i,t as a}from"./Heading.component-bi9oszfa.js";import{C as o,d as s,i as c,r as l,w as u,y as d}from"./helpers-BGzvtJ43.js";var f,p,m,h,g,_;function v(){return(v=e((()=>{i(),n(),u(),f=t(),p={title:`Typography/Heading`,component:a,parameters:{primaryStyleProps:[`$size`,`$weight`,`$color`,`$align`,`$lineHeight`,`$letterSpacing`,`$wrap`,`$truncate`,`$clamp`,`$decoration`,`$transform`]},argTypes:{...d,...s,...o,...l,...c,$size:{...o.$size,table:{...o.$size?.table,defaultValue:{summary:`"6"`}}},$m:{...s.$m,table:{...s.$m?.table,defaultValue:{summary:`"0"`}}},$color:{...l.$color,table:{...l.$color?.table,defaultValue:{summary:`"text-clr"`}}},$align:{...o.$align,description:`Horizontal text alignment.`},as:{control:`select`,options:[`h1`,`h2`,`h3`,`h4`,`h5`,`h6`],description:`The semantic element to use for the heading. Does not affect styling.`}}},m={args:{children:`Heading`}},h={render:e=>(0,f.jsx)(r,{$direction:`column`,$gap:`2`,children:[`9`,`8`,`7`,`6`,`5`,`4`,`3`,`2`,`1`].map(t=>(0,f.jsxs)(a,{...e,$size:t,children:[`Size `,t]},t))})},g={render:e=>(0,f.jsx)(r,{$direction:`column`,$gap:`2`,children:[`h1`,`h2`,`h3`,`h4`,`h5`,`h6`].map(t=>(0,f.jsxs)(a,{...e,as:t,children:[`Heading `,t]},t))})},_=[`Primary`,`Sizes`,`Levels`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    children: "Heading"
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: args => <Flex $direction="column" $gap="2">
      {(["9", "8", "7", "6", "5", "4", "3", "2", "1"] as const).map(size => <Heading key={size} {...args} $size={size}>
          Size {size}
        </Heading>)}
    </Flex>
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: args => <Flex $direction="column" $gap="2">
      {(["h1", "h2", "h3", "h4", "h5", "h6"] as const).map(level => <Heading key={level} {...args} as={level}>
          Heading {level}
        </Heading>)}
    </Flex>
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as Levels,m as Primary,h as Sizes,_ as __namedExportsOrder,p as default};