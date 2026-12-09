import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Ct as t,n,r}from"./iframe-FIEQ12dw.js";import{n as i,t as a}from"./View.component-DRsbpscw.js";import{n as o,t as s}from"./Text.component-BMqhL-SI.js";import{n as c,t as l}from"./Link.component-D6cbL-7z.js";import{C as u,S as d,d as f,i as p,r as m,v as h}from"./helpers-B5OrYhd_.js";var g,_,v,y,b,x,S;function C(){return(C=e((()=>{n(),o(),u(),c(),i(),g=t(),_=r.meta({title:`Typography/Text`,component:s,parameters:{primaryStyleProps:[`$size`,`$weight`,`$color`,`$align`,`$lineHeight`,`$letterSpacing`,`$wrap`,`$truncate`,`$clamp`,`$decoration`,`$transform`]},argTypes:{...f,...h,...d,...m,...p,$color:{...m.$color,table:{...m.$color?.table,defaultValue:{summary:`"text-clr"`}}},$align:{...d.$align,description:`Horizontal text alignment.`},as:{control:`select`,options:[`div`,`span`,`p`,`label`]}}}),v=_.story({args:{as:`div`,$size:`3`,children:`The quick brown fox jumps over the lazy dog`}}),y=_.story({render:e=>(0,g.jsxs)(s,{...e,children:[`The quick brown fox jumps over the`,` `,(0,g.jsx)(l,{target:`_blank`,href:`https://example.com`,children:`lazy dog`})]}),args:{as:`p`,$size:`3`}}),b=_.story({render:e=>(0,g.jsx)(a,{$maxWidth:`250px`,children:(0,g.jsx)(s,{...e,children:`The quick brown fox jumps over the lazy dog`})}),args:{...v.input.args,$truncate:!0}}),x=_.story({args:{...v.input.args,children:`Lorem ipsum dolor sit, amet consectetur adipisicing elit. Laudantium distinctio eius nesciunt eveniet sint ad dicta suscipit, quod ipsum facere laboriosam adipisci excepturi quia deserunt, aperiam maxime neque dignissimos atque!`,$clamp:`2`,$maxWidth:`250px`}}),S=[`Primary`,`WithLink`,`Truncated`,`Clamped`],v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    as: "div",
    $size: "3",
    children: "The quick brown fox jumps over the lazy dog",
  },
})`,...v.input.parameters?.docs?.source}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <Text {...args}>
      The quick brown fox jumps over the{" "}
      <Link target="_blank" href="https://example.com">
        lazy dog
      </Link>
    </Text>
  ),
  args: {
    as: "p",
    $size: "3",
  },
})`,...y.input.parameters?.docs?.source}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => {
    return (
      <View $maxWidth="250px">
        <Text {...args}>The quick brown fox jumps over the lazy dog</Text>
      </View>
    );
  },
  args: {
    ...Primary.input.args,
    $truncate: true,
  },
})`,...b.input.parameters?.docs?.source}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    children: \`Lorem ipsum dolor sit, amet consectetur adipisicing elit. Laudantium distinctio eius nesciunt eveniet sint ad dicta suscipit, quod ipsum facere laboriosam adipisci excepturi quia deserunt, aperiam maxime neque dignissimos atque!\`,
    $clamp: "2",
    $maxWidth: "250px",
  },
})`,...x.input.parameters?.docs?.source}}}})))()}C();export{x as Clamped,v as Primary,b as Truncated,y as WithLink,S as __namedExportsOrder};