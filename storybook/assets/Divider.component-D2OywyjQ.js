import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Ct as t,X as n,Y as r,zt as i}from"./iframe-FIEQ12dw.js";import{n as a,t as o}from"./filterDOMProps-PICRmxyX.js";import{n as s,r as c}from"./useRenderProps-DtBGdfKP.js";import{a as l}from"./utils-5vOevDDd.js";function u(e){let t=o(e,{labelable:!0}),n;return e.orientation===`vertical`&&(n=`vertical`),e.elementType===`hr`?{separatorProps:t}:{separatorProps:{...t,role:`separator`,"aria-orientation":n}}}function d(){return(d=e((()=>{a()})))()}function f({$spacing:e}){return e?l(e):`var(--divider-margin-main)`}var p;function m(){return(m=e((()=>{n(),p=r.div`
  background: var(--divider-bg-clr);

  &[aria-orientation="vertical"] {
    height: auto;
    width: var(--divider-width);
    margin-top: var(--divider-margin-secondary);
    margin-bottom: var(--divider-margin-secondary);

    margin-left: ${f};
    margin-right: ${f};
  }

  &[aria-orientation="horizontal"] {
    width: auto;
    height: var(--divider-width);
    margin-top: ${f};
    margin-bottom: ${f};
    margin-left: var(--divider-margin-secondary);
    margin-right: var(--divider-margin-secondary);
  }
`})))()}function h(e){let{orientation:t=`horizontal`,spacing:n,as:r}=e,{separatorProps:i}=u({...e,elementType:typeof r==`string`?r:`div`}),a=c({componentClassName:`aje-divider`,...e});return(0,g.jsx)(p,{...i,...a,as:r,$spacing:n,"aria-orientation":t})}var g;function _(){return(_=e((()=>{i(),d(),s(),m(),g=t()})))()}export{_ as n,h as t};