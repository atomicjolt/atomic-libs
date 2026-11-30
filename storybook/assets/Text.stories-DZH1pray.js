import{j as t}from"./iframe-BmxXzLjA.js";import{T as f}from"./Text.component-CJ6Wy1CK.js";import{T as o,C as s,D as b,R as k,M as z}from"./helpers-bINrIqMt.js";import{V as j}from"./View.component-DxLPDeFK.js";import{L as v}from"./Link.component-Cu5WP7dO.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DdSpldO2.js";import"./useObjectRef-CQGBXimw.js";import"./SSRProvider-C4EeiJzK.js";import"./useRenderProps-DfXVZoG_.js";import"./index-SUrrfnhQ.js";import"./typography-DqSTiArL.js";import"./scale-CqCDTNu0.js";import"./layout-Dd7m2B0D.js";import"./spacing-Bd-CIscW.js";import"./utils-DqmNl-Il.js";import"./colors-PU9nFmCW.js";import"./Collection-CtVnpjB8.js";import"./useFocusable-Dk29lQ-w.js";import"./useLink-hfX5F6AU.js";import"./filterDOMProps-CeZl_uWj.js";import"./usePress-C4OWLSpL.js";var n;const Q={title:"Typography/Text",component:f,parameters:{primaryStyleProps:["$size","$weight","$color","$align","$lineHeight","$letterSpacing","$wrap","$truncate","$clamp","$decoration","$transform"]},argTypes:{...z,...k,...o,...s,...b,$color:{...s.$color,table:{...(n=s.$color)==null?void 0:n.table,defaultValue:{summary:'"text-clr"'}}},$align:{...o.$align,description:"Horizontal text alignment."},as:{control:"select",options:["div","span","p","label"]}}},r={args:{as:"div",$size:"3",children:"The quick brown fox jumps over the lazy dog"}},e={args:{as:"p",$size:"3",children:["The quick brown fox jumps over the ",t.jsx(v,{target:"_blank",href:"https://example.com",children:"lazy dog"})]}},i={render:q=>t.jsx(j,{$maxWidth:"250px",children:t.jsx(f,{...q,children:"The quick brown fox jumps over the lazy dog"})}),args:{...r.args,$truncate:!0}},a={args:{...r.args,children:"Lorem ipsum dolor sit, amet consectetur adipisicing elit. Laudantium distinctio eius nesciunt eveniet sint ad dicta suscipit, quod ipsum facere laboriosam adipisci excepturi quia deserunt, aperiam maxime neque dignissimos atque!",$clamp:"2",$maxWidth:"250px"}},U=["Primary","WithLink","Truncated","Clamped"];var p,m,c;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    as: "div",
    $size: "3",
    children: "The quick brown fox jumps over the lazy dog"
  }
}`,...(c=(m=r.parameters)==null?void 0:m.docs)==null?void 0:c.source}}};var d,u,l;e.parameters={...e.parameters,docs:{...(d=e.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    as: "p",
    $size: "3",
    children: ["The quick brown fox jumps over the ", <Link target="_blank" href="https://example.com">
        lazy dog
      </Link>]
  }
}`,...(l=(u=e.parameters)==null?void 0:u.docs)==null?void 0:l.source}}};var g,h,x;i.parameters={...i.parameters,docs:{...(g=i.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: args => {
    return <View $maxWidth="250px">
        <Text {...args}>The quick brown fox jumps over the lazy dog</Text>
      </View>;
  },
  args: {
    ...Primary.args,
    $truncate: true
  }
}`,...(x=(h=i.parameters)==null?void 0:h.docs)==null?void 0:x.source}}};var $,y,T;a.parameters={...a.parameters,docs:{...($=a.parameters)==null?void 0:$.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    children: \`Lorem ipsum dolor sit, amet consectetur adipisicing elit. Laudantium distinctio eius nesciunt eveniet sint ad dicta suscipit, quod ipsum facere laboriosam adipisci excepturi quia deserunt, aperiam maxime neque dignissimos atque!\`,
    $clamp: "2",
    $maxWidth: "250px"
  }
}`,...(T=(y=a.parameters)==null?void 0:y.docs)==null?void 0:T.source}}};export{a as Clamped,r as Primary,i as Truncated,e as WithLink,U as __namedExportsOrder,Q as default};
