import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Ct as t,X as n,Y as r}from"./iframe-okUocIUP.js";import{n as i,r as a}from"./useRenderProps-0glOG9fM.js";import{n as o}from"./displayName-0Awchjqj.js";import{i as s,n as c,r as l}from"./layout-CX9rIFJ_.js";import{n as u,t as d}from"./Flex.component-2bqUr-Fe.js";import{r as f,t as p}from"./colors-DpoKO_sN.js";import{n as m,t as h}from"./Text.component-CXH5BUy1.js";import{n as g,t as _}from"./Grid.component-B6GIh0Cc.js";var v,y;function b(){return(b=e((()=>{n(),f(),l(),v=r.div`
  ${s}
  ${c}
  ${p}

  color: var(--card-panel-text-clr);
  border-radius: var(--card-panel-radius);
`,y=r.div`
  ${s}
  ${c}
  ${p}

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
`})))()}function x(e){let{children:t,className:n,style:r,variant:i,...o}=e,s=a({componentClassName:`aje-card`,children:t,className:n,style:r,variant:i});return(0,k.jsx)(y,{$bg:`var(--card-bg-clr)`,$p:`var(--card-padding)`,...s,...o})}function S(e){let{className:t,style:n,children:r,...i}=e,o=a({componentClassName:`aje-card-panel`,className:t,style:n,children:r});return(0,k.jsx)(v,{$bg:`var(--card-panel-bg-clr)`,$p:`var(--card-panel-padding)`,$flexGrow:`1`,...o,...i})}function C(e){return(0,k.jsx)(d,{$gap:`var(--card-gap)`,$direction:`column`,...e})}function w(e){return(0,k.jsx)(d,{$gap:`var(--card-gap)`,...e})}function T(e){return(0,k.jsx)(h,{$size:`3`,$weight:`bold`,...e})}function E(e){return(0,k.jsx)(d,{$gap:`2`,$mb:`var(--card-gap)`,$align:`center`,...e})}function D(e){return(0,k.jsx)(d,{$gap:`2`,$mt:`var(--card-gap)`,$align:`center`,$justify:`end`,...e})}function O(e){return(0,k.jsx)(_,{$gap:`var(--card-gap)`,...e})}var k;function A(){return(A=e((()=>{i(),m(),g(),u(),b(),k=t(),x.Header=E,o(E,`Card.Header`),x.Footer=D,o(D,`Card.Footer`),x.Title=T,o(T,`Card.Title`),x.Panel=S,o(S,`Card.Panel`),x.Columns=w,o(w,`Card.Columns`),x.Stack=C,o(C,`Card.Stack`),x.Grid=O,o(O,`Card.Grid`)})))()}export{A as n,x as t};