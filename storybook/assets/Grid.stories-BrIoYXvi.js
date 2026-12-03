import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{dt as t,n,r}from"./iframe-CW8RFhQs.js";import{r as i,t as a}from"./spacing-B6sauLUr.js";import{n as o,t as s}from"./View.component-CBGsNBkR.js";import{n as c,t as l}from"./Grid.component-DG6txr1J.js";import{C as u,l as d,v as f}from"./helpers-DST35PLU.js";var p,m,h,g;function _(){return(_=e((()=>{n(),c(),u(),i(),o(),p=t(),m=r.meta({title:`Layout/Grid`,component:l,parameters:{primaryStyleProps:[`$columns`,`$rows`,`$areas`,`$flow`,`$gap`,`$gapX`,`$gapY`,`$align`,`$justify`,`$display`]},argTypes:{...f,...d,$display:{control:`select`,options:[`grid`,`inline-grid`,`none`],description:`CSS display value of the grid container.`,table:{defaultValue:{summary:`"grid"`}}},$columns:{control:`text`,description:`The number of columns in the grid. Can be a scale step (1 - 9) or any valid CSS value.`},$rows:{control:`text`,description:`The number of rows in the grid. Can be a scale step (1 - 9) or any valid CSS value.`},$areas:{control:`text`,description:`The names of the grid areas. Each name is separated by a space.`},$flow:{control:`select`,options:[`row`,`column`,`dense`,`row-dense`,`column-dense`],description:"How auto-placed items flow into the grid (grid-auto-flow). The `-dense` values also back-fill earlier gaps."},$align:{control:`select`,options:[`start`,`end`,`center`,`stretch`,`baseline`],description:`How items are aligned within their grid areas (align-items).`},$justify:{control:`select`,options:[`start`,`end`,`center`,`space-between`,`space-around`,`space-evenly`],description:`How the grid's tracks are distributed along the inline axis (justify-content).`},$gap:{control:`select`,options:a,description:`The gap between the grid items. Can be a spacing step or any valid CSS value.`},$gapX:{control:`select`,options:a,description:`The horizontal gap between the grid items. Can be a spacing step or any valid CSS value.`},$gapY:{control:`select`,options:a,description:`The vertical gap between the grid items. Can be a spacing step or any valid CSS value.`}}}),h=m.story({render:e=>(0,p.jsxs)(l,{...e,children:[(0,p.jsx)(s,{$bg:`primary100`}),(0,p.jsx)(s,{$bg:`primary200`}),(0,p.jsx)(s,{$bg:`primary300`}),(0,p.jsx)(s,{$bg:`primary400`}),(0,p.jsx)(s,{$bg:`primary500`}),(0,p.jsx)(s,{$bg:`primary600`}),(0,p.jsx)(s,{$bg:`primary700`}),(0,p.jsx)(s,{$bg:`primary800`}),(0,p.jsx)(s,{$bg:`primary900`})]}),args:{$columns:`3`,$gap:`3`,$rows:`repeat(3, 64px)`,$width:`auto`}}),g=[`Primary`],h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...h.input.parameters?.docs?.source}}}})))()}_();export{h as Primary,g as __namedExportsOrder};