import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{St as t,n,r}from"./iframe-DUNBFU4O.js";import{d as i,f as a,n as o,o as s,r as c}from"./helpers-CEMSm09r.js";import{n as l,t as u}from"./Text.component-Cql-PtDO.js";import{n as d,t as f}from"./View.component-BopvdEs-.js";import{n as p,t as m}from"./Link.component-n-JU6gRO.js";var h,g,_,v,y,b,x;function S(){return(S=e((()=>{n(),l(),a(),p(),d(),h=t(),g=r.meta({title:`Typography/Text`,component:u,parameters:{primaryStyleProps:[`$size`,`$weight`,`$color`,`$align`,`$lineHeight`,`$letterSpacing`,`$wrap`,`$truncate`,`$clamp`,`$decoration`,`$transform`]},argTypes:{...s,...i,...o,...c,$color:{...o.$color,table:{...o.$color?.table,defaultValue:{summary:`"text-clr"`}}},$align:{...i.$align,description:`Horizontal text alignment.`},as:{control:`select`,options:[`div`,`span`,`p`,`label`]}}}),_=g.story({args:{as:`div`,$size:`3`,children:`The quick brown fox jumps over the lazy dog`}}),v=g.story({render:e=>(0,h.jsxs)(u,{...e,children:[`The quick brown fox jumps over the`,` `,(0,h.jsx)(m,{target:`_blank`,href:`https://example.com`,children:`lazy dog`})]}),args:{as:`p`,$size:`3`}}),y=g.story({render:e=>(0,h.jsx)(f,{$maxWidth:`250px`,children:(0,h.jsx)(u,{...e,children:`The quick brown fox jumps over the lazy dog`})}),args:{..._.input.args,$truncate:!0}}),b=g.story({args:{..._.input.args,children:`Lorem ipsum dolor sit, amet consectetur adipisicing elit. Laudantium distinctio eius nesciunt eveniet sint ad dicta suscipit, quod ipsum facere laboriosam adipisci excepturi quia deserunt, aperiam maxime neque dignissimos atque!`,$clamp:`2`,$maxWidth:`250px`}}),x=[`Primary`,`WithLink`,`Truncated`,`Clamped`],_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    as: "div",
    $size: "3",
    children: "The quick brown fox jumps over the lazy dog",
  },
})`,..._.input.parameters?.docs?.source}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...v.input.parameters?.docs?.source}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...y.input.parameters?.docs?.source}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    children: \`Lorem ipsum dolor sit, amet consectetur adipisicing elit. Laudantium distinctio eius nesciunt eveniet sint ad dicta suscipit, quod ipsum facere laboriosam adipisci excepturi quia deserunt, aperiam maxime neque dignissimos atque!\`,
    $clamp: "2",
    $maxWidth: "250px",
  },
})`,...b.input.parameters?.docs?.source}}}})))()}S();export{b as Clamped,_ as Primary,y as Truncated,v as WithLink,x as __namedExportsOrder};