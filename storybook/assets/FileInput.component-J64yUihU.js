import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{J as n,Rt as r,St as i,Y as a}from"./iframe-CAYbBX0I.js";import{c as o,i as s,l as c,r as l}from"./useObjectRef-BC18s5Xa.js";import{a as u,o as d,r as f}from"./useRenderProps-D3ceo-0i.js";import{n as p,t as m}from"./mixins-DJp5ayyi.js";import{n as h,t as g}from"./useFocusRing-B6htH2UI.js";import{n as _,t as v}from"./useButton-DSCIgaN1.js";import{n as y,r as b}from"./Loading.context-D1SDOMy8.js";import{n as x,t as S}from"./FileTrigger.component-BHnQUlVu.js";import{n as C,t as w}from"./DropZone.component-BiQQJhvO.js";import{n as T,t as E}from"./Message.component-CxMHfO0a.js";import{n as D,t as O}from"./ErrorMessage.component-_o0d6Jyy.js";import{n as k,t as A}from"./SkeletonLoader.component-DUIisp9J.js";var j,M,N,P,F;function I(){return(I=e((()=>{a(),m(),k(),j=n(A)`
  width: 287px;
  max-width: 100%;
  height: 38px;
  display: inline-block;
`,M=n.span`
  flex: 0 1 200px;
  min-width: 0;
  min-height: 38px;
  display: inline-block;
  padding: 11px 12px;
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
`,N=n.strong`
  ${p.Bold}
  background-color: var(--background-clr-subtle);
  color: var(--text-clr-secondary);
  min-height: 38px;
  padding: 8px 16px;
  display: flex;
  flex-shrink: 0;
  align-items: center;
  border-left: 1px solid var(--file-input-border-clr);
`,P=n.button`
  ${p.Regular}
  ${p.FocusVisible(2)}
  text-align: left;
  background-color: var(--background-clr);
  padding: 0;
  font-size: 1.6rem;
  line-height: 1;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: pointer;
  display: inline-flex;
  max-width: 100%;
  align-items: center;
  overflow: hidden;
  border: 1px solid var(--file-input-border-clr);
  border-radius: 5px;
  overflow: hidden;
  background-color: none;
  padding: 0;
  color: var(--text-clr);

  &:hover {
    ${N} {
      color: var(--text-clr);
      background-color: var(--background-clr-subtle-hover);
    }
  }
`,F=n.div`
  --file-input-border-clr: var(--input-border-clr);
  max-width: 100%;

  &[data-disabled] {
    ${P} {
      cursor: not-allowed;
      opacity: 0.5;
    }
  }
`})))()}function L(e){let{file:t,label:n,placeholder:r,isRequired:i,isDisabled:a,...o}=e,s=(0,R.useRef)(null),{buttonProps:c}=v({isDisabled:a,...o},s),{focusProps:u}=h();return(0,z.jsxs)(P,{...l(c,u),children:[(0,z.jsx)(M,{children:t?t.name:r}),(0,z.jsxs)(N,{children:[n,i&&(0,z.jsx)(`span`,{"aria-hidden":`true`,children:` *`})]})]})}var R,z,B;function V(){return(V=e((()=>{R=t(r(),1),_(),s(),c(),u(),I(),D(),T(),x(),g(),C(),y(),z=i(),B=R.forwardRef(function(e,t){let n=o(e.id),r=o(),i=o(),{file:a,onChange:s,label:c,error:l,message:u,isDisabled:p=!1,isRequired:m=!1,isInvalid:h=!1,className:g,style:_,placeholder:v=`No file selected`,size:y=`medium`,id:x=n,acceptedFileTypes:C,name:T,isLoading:D,loadingLabel:k,"aria-label":A,"aria-labelledby":M,"aria-describedby":N,"aria-details":P,...I}=e,R=[N,u?i:void 0,h&&l?r:void 0].filter(Boolean).join(` `)||void 0,{isLoading:B,loadingLabel:V}=b(e),H=d({componentClassName:`aje-input__file`,className:g,style:_,size:y,values:f(e),selectors:{"data-invalid":h,"data-disabled":p,"data-required":m}});return B?(0,z.jsx)(F,{...H,children:(0,z.jsx)(j,{title:V,children:(0,z.jsx)(`rect`,{x:`0`,y:`0`,width:`100%`,height:`100%`,rx:`5`,ry:`5`})})}):(0,z.jsx)(F,{...H,...I,children:(0,z.jsx)(w,{onDrop:e=>{let t=e.items.filter(e=>e.kind===`file`);t.length>0&&t[0].getFile().then(e=>s?.(e))},children:(0,z.jsxs)(S,{ref:t,id:x,acceptedFileTypes:C,onSelect:e=>s?.(e[0]||null),name:T,children:[(0,z.jsx)(L,{file:a,label:c,placeholder:v,isRequired:m,isDisabled:p,"aria-label":A,"aria-labelledby":M,"aria-describedby":R,"aria-details":P}),u&&(0,z.jsx)(E,{id:i,children:u}),h&&l&&(0,z.jsx)(O,{id:r,isInvalid:!0,children:l})]})})})})})))()}export{V as n,B as t};