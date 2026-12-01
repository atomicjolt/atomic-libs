import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{f as t,l as n,lt as r}from"./iframe-CiBAhhf8.js";import{r as i,t as a}from"./Chip.component-CQTl-hS7.js";import{n as o,t as s}from"./ChipGroup.component-CvwvkJ4s.js";import{c,p as l,u,w as d}from"./helpers-D6SWD13x.js";var f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{o(),d(),t(),i(),f=r(),{fn:p}=__STORYBOOK_MODULE_TEST__,m={title:`Content/Chips/ChipGroup`,component:s,parameters:{layout:`centered`,cssprops:{chip:n}},argTypes:{...c,...l,...u,children:{control:!1,description:"`Chip` elements to render"},isReadOnly:{table:{disable:!0}},placeholder:{table:{disable:!0}},name:{table:{disable:!0}},onRemove:{description:`Function to call when a chip is removed`,table:{category:`Events`}}}},h={args:{label:`Chip Group`,children:[(0,f.jsx)(a,{id:`news`,children:`News`},`news`),(0,f.jsx)(a,{id:`travel`,children:`Travel`},`travel`),(0,f.jsx)(a,{id:`gaming`,children:`Gaming`},`gaming`),(0,f.jsx)(a,{id:`shopping`,children:`Shopping`},`shopping`)]}},g={args:{...h.args,onRemove:p()}},_={args:{...h.args,selectionMode:`multiple`,defaultSelectedKeys:[`news`,`shopping`]}},v={args:{...h.args,disabledKeys:[`shopping`]}},y={args:{...h.args,labelPlacement:`inline`}},b={args:{...h.args,message:`Pick the topics you're interested in`}},x={args:{...h.args,isInvalid:!0,error:`Pick at least one topic`}},S=[`Primary`,`RemoveChip`,`MultipleSelection`,`DisabledChips`,`InlineLabel`,`WithMessage`,`WithError`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Chip Group",
    children: [<Chip key="news" id="news">
        News
      </Chip>, <Chip key="travel" id="travel">
        Travel
      </Chip>, <Chip key="gaming" id="gaming">
        Gaming
      </Chip>, <Chip key="shopping" id="shopping">
        Shopping
      </Chip>]
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    onRemove: fn()
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    selectionMode: "multiple",
    defaultSelectedKeys: ["news", "shopping"]
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    disabledKeys: ["shopping"]
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    labelPlacement: "inline"
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    message: "Pick the topics you're interested in"
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    isInvalid: true,
    error: "Pick at least one topic"
  }
}`,...x.parameters?.docs?.source}}}})))()}C();export{v as DisabledChips,y as InlineLabel,_ as MultipleSelection,h as Primary,g as RemoveChip,x as WithError,b as WithMessage,S as __namedExportsOrder,m as default};