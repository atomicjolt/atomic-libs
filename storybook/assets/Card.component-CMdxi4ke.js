import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{J as t,St as n,Y as r}from"./iframe-DUNBFU4O.js";import{a as i,o as a}from"./useRenderProps-2LAoq84S.js";import{r as o,t as s}from"./colors-DpoKO_sN.js";import{n as c}from"./displayName-0Awchjqj.js";import{i as l,n as u,r as d}from"./layout-CX9rIFJ_.js";import{n as f,t as p}from"./Flex.component-CwVP8LBA.js";import{n as m,t as h}from"./Text.component-Cql-PtDO.js";import{n as g,t as _}from"./Grid.component-DH56jO1V.js";var v,y;function b(){return(b=e((()=>{r(),o(),d(),v=t.div`
  ${l}
  ${u}
  ${s}

  color: var(--card-panel-text-clr);
  border-radius: var(--card-panel-radius);
`,y=t.div`
  ${l}
  ${u}
  ${s}

  color: var(--card-text-clr);
  border-radius: var(--card-radius);
  border: var(--card-border);
  box-shadow: var(--card-shadow);

  /* Dividers span the full width of the card, edge to edge */
  --divider-margin-main: var(--card-divider-margin);
  --divider-margin-secondary: calc(var(--card-padding) * -1);

  &.aje-card--raised {
    --card-bg-clr: var(--card-raised-bg-clr);
    --card-border: var(--card-raised-border);
    --card-shadow: var(--card-raised-shadow);
    --card-panel-bg-clr: var(--card-raised-panel-bg-clr);
  }
`})))()}function x(e){let{children:t,className:n,style:r,variant:i,...o}=e,s=a({componentClassName:`aje-card`,children:t,className:n,style:r,variant:i});return(0,k.jsx)(y,{$bg:`var(--card-bg-clr)`,$p:`var(--card-padding)`,...s,...o})}function S(e){let{className:t,style:n,children:r,...i}=e,o=a({componentClassName:`aje-card-panel`,className:t,style:n,children:r});return(0,k.jsx)(v,{$bg:`var(--card-panel-bg-clr)`,$p:`var(--card-panel-padding)`,$flexGrow:`1`,...o,...i})}function C(e){return(0,k.jsx)(p,{$gap:`var(--card-gap)`,$direction:`column`,...e})}function w(e){return(0,k.jsx)(p,{$gap:`var(--card-gap)`,...e})}function T(e){return(0,k.jsx)(h,{$size:`3`,$weight:`bold`,...e})}function E(e){return(0,k.jsx)(p,{$gap:`2`,$mb:`var(--card-gap)`,$align:`center`,...e})}function D(e){return(0,k.jsx)(p,{$gap:`2`,$mt:`var(--card-gap)`,$align:`center`,$justify:`end`,...e})}function O(e){return(0,k.jsx)(_,{$gap:`var(--card-gap)`,...e})}var k;function A(){return(A=e((()=>{i(),m(),g(),f(),b(),k=n(),x.Header=E,c(E,`Card.Header`),x.Footer=D,c(D,`Card.Footer`),x.Title=T,c(T,`Card.Title`),x.Panel=S,c(S,`Card.Panel`),x.Columns=w,c(w,`Card.Columns`),x.Stack=C,c(C,`Card.Stack`),x.Grid=O,c(O,`Card.Grid`)})))()}export{A as n,x as t};