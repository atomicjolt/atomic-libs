import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{lt as t}from"./iframe-D2iqttqn.js";import{n,t as r}from"./View.component-XGIvAEn8.js";import{n as i,t as a}from"./Text.component-Cgjfg5NB.js";import{n as o,t as s}from"./Link.component-BHx7wchR.js";import{C as c,d as l,i as u,r as d,w as f,y as p}from"./helpers-wzDJOMcT.js";var m,h,g,_,v,y,b;function x(){return(x=e((()=>{i(),f(),o(),n(),m=t(),h={title:`Typography/Text`,component:a,parameters:{primaryStyleProps:[`$size`,`$weight`,`$color`,`$align`,`$lineHeight`,`$letterSpacing`,`$wrap`,`$truncate`,`$clamp`,`$decoration`,`$transform`]},argTypes:{...l,...p,...c,...d,...u,$color:{...d.$color,table:{...d.$color?.table,defaultValue:{summary:`"text-clr"`}}},$align:{...c.$align,description:`Horizontal text alignment.`},as:{control:`select`,options:[`div`,`span`,`p`,`label`]}}},g={args:{as:`div`,$size:`3`,children:`The quick brown fox jumps over the lazy dog`}},_={args:{as:`p`,$size:`3`,children:[`The quick brown fox jumps over the `,(0,m.jsx)(s,{target:`_blank`,href:`https://example.com`,children:`lazy dog`})]}},v={render:e=>(0,m.jsx)(r,{$maxWidth:`250px`,children:(0,m.jsx)(a,{...e,children:`The quick brown fox jumps over the lazy dog`})}),args:{...g.args,$truncate:!0}},y={args:{...g.args,children:`Lorem ipsum dolor sit, amet consectetur adipisicing elit. Laudantium distinctio eius nesciunt eveniet sint ad dicta suscipit, quod ipsum facere laboriosam adipisci excepturi quia deserunt, aperiam maxime neque dignissimos atque!`,$clamp:`2`,$maxWidth:`250px`}},b=[`Primary`,`WithLink`,`Truncated`,`Clamped`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    as: "div",
    $size: "3",
    children: "The quick brown fox jumps over the lazy dog"
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    as: "p",
    $size: "3",
    children: ["The quick brown fox jumps over the ", <Link target="_blank" href="https://example.com">
        lazy dog
      </Link>]
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: args => {
    return <View $maxWidth="250px">
        <Text {...args}>The quick brown fox jumps over the lazy dog</Text>
      </View>;
  },
  args: {
    ...Primary.args,
    $truncate: true
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    children: \`Lorem ipsum dolor sit, amet consectetur adipisicing elit. Laudantium distinctio eius nesciunt eveniet sint ad dicta suscipit, quod ipsum facere laboriosam adipisci excepturi quia deserunt, aperiam maxime neque dignissimos atque!\`,
    $clamp: "2",
    $maxWidth: "250px"
  }
}`,...y.parameters?.docs?.source}}}})))()}x();export{y as Clamped,g as Primary,v as Truncated,_ as WithLink,b as __namedExportsOrder,h as default};