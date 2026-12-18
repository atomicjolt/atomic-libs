import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{J as n,Rt as r,St as i,Y as a}from"./iframe-CAYbBX0I.js";import{i as o,r as s}from"./utils-D3dqv7b6.js";import{f as c,p as l,u}from"./useSelectableItem-Bsl0cKG5.js";import{a as d,o as f,r as p}from"./useRenderProps-D3ceo-0i.js";import{n as m,t as h}from"./mixins-DJp5ayyi.js";import{n as g}from"./displayName-0Awchjqj.js";import{a as _,n as v}from"./Collection-zV8mELhA.js";import{n as y,t as b}from"./useCollectionRenderer-hDqu1_mK.js";import{n as x,t as S}from"./useListState-BGxVqrae.js";import{n as C,t as w}from"./Provider-WMVhIaMW.js";import{a as T,c as E,i as D,l as O,n as k,o as A,r as j,s as M}from"./Chip.component-CZsbNwFB.js";import{n as N,t as P}from"./Label.context-Do8NDMQt.js";import{n as F,t as I}from"./Message.context-Do8NDMQt.js";import{n as L,t as R}from"./ErrorMessage.context-Do8NDMQt.js";import{n as z,t as B}from"./fieldWrapperDOMProps-CrSqESNz.js";var V,H;function U(){return(U=e((()=>{a(),h(),V=n.div`
  ${m.FieldStatus}
  ${m.SizingX}

  --size-sm-x: 20rem;
  --size-md-x: 30rem;
  --size-lg-x: 40rem;
  --size-full-x: 100%;

  display: flex;
  flex-direction: column;
  gap: 0.8rem;
`,H=n.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin: 0;
`})))()}function W(e){let{isInvalid:t,isDisabled:n,isRequired:r,chipGroupRef:i,size:a=`medium`}=e,o=S({...e,children:void 0}),{gridProps:s,labelProps:c,descriptionProps:l,errorMessageProps:u}=E({...e,label:!0},o,i),d=f({componentClassName:`aje-chip-group`,...e,values:p(e),size:a,selectors:{"data-disabled":n,"data-invalid":t,"data-required":r}});return(0,K.jsx)(V,{...d,...B(e),children:(0,K.jsx)(w,{values:[[P.Provider,c],[I.Provider,l],[R.Provider,{...u,isInvalid:t}],[A.Provider,o],[T.Provider,{...s,ref:i}],[v.Provider,{render:k}]],children:d.children})})}var G,K,q,J,Y;function X(){return(X=e((()=>{z(),G=t(r(),1),O(),x(),l(),L(),N(),F(),d(),s(),C(),b(),U(),M(),_(),j(),K=i(),q=(0,G.forwardRef)(function(e,t){return[e,t]=o(D,e,t),(0,K.jsx)(u,{content:e.children,children:n=>(0,K.jsx)(W,{...e,collection:n,chipGroupRef:t})})}),g(q,`ChipGroupField`),J=(0,G.forwardRef)(function(e,t){return[e,t]=o(T,e,t),(0,G.useContext)(A)?(0,K.jsx)(Y,{...e,ref:t}):(0,K.jsx)(c,{...e})}),g(J,`ChipGroupField.List`),q.List=J,Y=(0,G.forwardRef)(function(e,t){let{items:n,children:r,beforeChildren:i,...a}=e,o=(0,G.useContext)(A),{CollectionRenderer:s}=y();return(0,K.jsxs)(H,{...a,ref:t,children:[i,(0,K.jsx)(s,{collection:o.collection})]})})})))()}export{X as n,q as t};