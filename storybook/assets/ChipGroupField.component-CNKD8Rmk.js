import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{Dt as n,R as r,dt as i,z as a}from"./iframe-C6lAKzM7.js";import{i as o,r as s}from"./utils-DjgPcKLv.js";import{f as c,p as l,u}from"./useSelectableItem-BHPvaiYM.js";import{n as d,r as f}from"./useRenderProps-Du_HMM6L.js";import{n as p,t as m}from"./mixins-DSscM5IM.js";import{n as h}from"./displayName-0Awchjqj.js";import{a as g,n as _}from"./Collection-DfiICo38.js";import{n as v,t as y}from"./useCollectionRenderer-DifYKw1P.js";import{n as b,t as x}from"./useListState-Cm3-yIde.js";import{n as S,t as C}from"./Label.context-CYXcFr2w.js";import{n as w,t as T}from"./Message.context-CYXcFr2w.js";import{n as E,t as D}from"./ErrorMessage.context-CYXcFr2w.js";import{n as O,t as k}from"./fieldWrapperDOMProps-CrSqESNz.js";import{n as A,t as j}from"./Provider-DhfrCv9D.js";import{a as M,c as N,i as P,l as F,n as I,o as L,r as R,s as z}from"./Chip.component-BlpMZ5wB.js";var B,V;function H(){return(H=e((()=>{a(),m(),B=r.div`
  ${p.FieldStatus}
  ${p.SizingX}

  --size-sm-x: 20rem;
  --size-md-x: 30rem;
  --size-lg-x: 40rem;
  --size-full-x: 100%;

  display: flex;
  flex-direction: column;
  gap: 0.8rem;
`,V=r.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin: 0;
`})))()}function U(e){let{isInvalid:t,isDisabled:n,isRequired:r,chipGroupRef:i,size:a=`medium`}=e,o=x({...e,children:void 0}),{gridProps:s,labelProps:c,descriptionProps:l,errorMessageProps:u}=N({...e,label:!0},o,i),d=f({componentClassName:`aje-chip-group`,...e,size:a,selectors:{"data-disabled":n,"data-invalid":t,"data-required":r}});return(0,G.jsx)(B,{...d,...k(e),children:(0,G.jsx)(j,{values:[[C.Provider,c],[T.Provider,l],[D.Provider,{...u,isInvalid:t}],[L.Provider,o],[M.Provider,{...s,ref:i}],[_.Provider,{render:I}]],children:d.children})})}var W,G,K,q,J;function Y(){return(Y=e((()=>{O(),W=t(n(),1),F(),b(),l(),E(),S(),w(),d(),s(),A(),y(),H(),z(),g(),R(),G=i(),K=(0,W.forwardRef)(function(e,t){return[e,t]=o(P,e,t),(0,G.jsx)(u,{content:e.children,children:n=>(0,G.jsx)(U,{...e,collection:n,chipGroupRef:t})})}),h(K,`ChipGroupField`),q=(0,W.forwardRef)(function(e,t){return[e,t]=o(M,e,t),(0,W.useContext)(L)?(0,G.jsx)(J,{...e,ref:t}):(0,G.jsx)(c,{...e})}),h(q,`ChipGroupField.List`),K.List=q,J=(0,W.forwardRef)(function(e,t){let{items:n,children:r,beforeChildren:i,...a}=e,o=(0,W.useContext)(L),{CollectionRenderer:s}=v();return(0,G.jsxs)(V,{...a,ref:t,children:[i,(0,G.jsx)(s,{collection:o.collection})]})})})))()}export{Y as n,K as t};