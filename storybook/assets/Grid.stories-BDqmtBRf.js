import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{St as t,n,r}from"./iframe-DUNBFU4O.js";import{r as i,t as a}from"./spacing-B6sauLUr.js";import{a as o,f as s}from"./helpers-CEMSm09r.js";import{n as c,t as l}from"./Text.component-Cql-PtDO.js";import{n as u,t as d}from"./Grid.component-DH56jO1V.js";import{n as f,t as p}from"./View.component-BopvdEs-.js";var m,h,g,_,v;function y(){return(y=e((()=>{n(),u(),s(),i(),f(),c(),m=t(),h=r.meta({title:`Layout/Grid`,component:d,parameters:{primaryStyleProps:[`$columns`,`$rows`,`$areas`,`$flow`,`$gap`,`$gapX`,`$gapY`,`$align`,`$justify`,`$display`]},argTypes:{...o,$display:{control:`select`,options:[`grid`,`inline-grid`,`none`],description:`CSS display value of the grid container.`,table:{defaultValue:{summary:`"grid"`}}},$columns:{control:`text`,description:`The number of columns in the grid. Can be a scale step (1 - 9) or any valid CSS value.`},$rows:{control:`text`,description:`The number of rows in the grid. Can be a scale step (1 - 9) or any valid CSS value.`},$areas:{control:`text`,description:`The names of the grid areas. Each name is separated by a space.`},$flow:{control:`select`,options:[`row`,`column`,`dense`,`row-dense`,`column-dense`],description:"How auto-placed items flow into the grid (grid-auto-flow). The `-dense` values also back-fill earlier gaps."},$align:{control:`select`,options:[`start`,`end`,`center`,`stretch`,`baseline`],description:`How items are aligned within their grid areas (align-items).`},$justify:{control:`select`,options:[`start`,`end`,`center`,`space-between`,`space-around`,`space-evenly`],description:`How the grid's tracks are distributed along the inline axis (justify-content).`},$gap:{control:`select`,options:a,description:`The gap between the grid items. Can be a spacing step or any valid CSS value.`},$gapX:{control:`select`,options:a,description:`The horizontal gap between the grid items. Can be a spacing step or any valid CSS value.`},$gapY:{control:`select`,options:a,description:`The vertical gap between the grid items. Can be a spacing step or any valid CSS value.`}}}),g=h.story({render:e=>(0,m.jsxs)(d,{...e,children:[(0,m.jsx)(p,{$bg:`primary100`}),(0,m.jsx)(p,{$bg:`primary200`}),(0,m.jsx)(p,{$bg:`primary300`}),(0,m.jsx)(p,{$bg:`primary400`}),(0,m.jsx)(p,{$bg:`primary500`}),(0,m.jsx)(p,{$bg:`primary600`}),(0,m.jsx)(p,{$bg:`primary700`}),(0,m.jsx)(p,{$bg:`primary800`}),(0,m.jsx)(p,{$bg:`primary900`})]}),args:{$columns:`3`,$gap:`3`,$rows:`repeat(3, 64px)`,$width:`auto`}}),_=h.story({render:e=>(0,m.jsxs)(d,{...e,children:[(0,m.jsx)(p,{$gridColumn:`1 / -1`,$p:`3`,$bg:`accent-clr-subtle`,children:(0,m.jsx)(l,{$size:`3`,children:`Header`})}),(0,m.jsx)(p,{$p:`3`,$bg:`background-clr-subtle`,children:(0,m.jsx)(l,{$size:`3`,children:`Sidebar`})}),(0,m.jsx)(p,{$p:`3`,$bg:`background-clr-subtle`,children:(0,m.jsx)(l,{$size:`3`,children:`Main content`})})]}),args:{$columns:`200px 1fr`,$rows:`auto 240px`,$gap:`3`}}),v=[`Primary`,`PageLayout`],g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <Grid {...args}>
      <View $bg="primary100" />
      <View $bg="primary200" />
      <View $bg="primary300" />
      <View $bg="primary400" />
      <View $bg="primary500" />
      <View $bg="primary600" />
      <View $bg="primary700" />
      <View $bg="primary800" />
      <View $bg="primary900" />
    </Grid>
  ),
  args: {
    $columns: "3",
    $gap: "3",
    $rows: "repeat(3, 64px)",
    $width: "auto",
  },
})`,...g.input.parameters?.docs?.source}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <Grid {...args}>
      <View $gridColumn="1 / -1" $p="3" $bg="accent-clr-subtle">
        <Text $size="3">Header</Text>
      </View>
      <View $p="3" $bg="background-clr-subtle">
        <Text $size="3">Sidebar</Text>
      </View>
      <View $p="3" $bg="background-clr-subtle">
        <Text $size="3">Main content</Text>
      </View>
    </Grid>
  ),
  args: {
    $columns: "200px 1fr",
    $rows: "auto 240px",
    $gap: "3",
  },
})`,..._.input.parameters?.docs?.source},description:{story:'A page layout: a header across the top, then a sidebar and the main\ncontent. `$columns` and `$rows` take track sizes, and the header spans every\ncolumn with `$gridColumn="1 / -1"`.',..._.input.parameters?.docs?.description}}}})))()}y();export{_ as PageLayout,g as Primary,v as __namedExportsOrder};