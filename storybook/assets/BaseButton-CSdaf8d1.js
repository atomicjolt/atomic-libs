import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{J as t,Rt as n,St as r,Y as i}from"./iframe-DXHPnTil.js";import{i as a,n as o,r as s,t as c}from"./useObjectRef-BKU6Sz5l.js";import{n as l,t as u}from"./utils-Y9KeazpX.js";import{a as d,o as f}from"./useRenderProps-95c_LSnC.js";import{n as p,t as m}from"./mixins-BsQlm3PN.js";import{n as h,t as g}from"./useFocusRing-BjWMgwFZ.js";import{n as _,t as v}from"./SpinnerLoader.component-DOofvOo6.js";import{n as y,t as b}from"./useButton-Be_2vlwX.js";import{n as x,t as S}from"./useLink-BcHfsCNU.js";import{n as C,r as w}from"./Loading.context-Bd2jAU23.js";var T;function E(){return(E=e((()=>{i(),m(),T=t.button`
  ${p.SizingX}
  ${p.Bold}
  ${p.FocusVisible(2)}
  padding: var(--btn-padding-vert) var(--btn-padding-horiz);
  border-radius: var(--btn-border-radius);
  font-size: var(--btn-font-size);
  min-height: var(--btn-height);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--btn-icon-gap);
  text-decoration: none;
  transition: background 100ms ease, color 100ms ease, transform 100ms ease,
    box-shadow 100ms ease;

  color: var(--btn-text-clr);
  background-color: var(--btn-bg-clr);
  border: var(--btn-border, none);
  box-shadow: var(--btn-shadow, none);
  --loader-clr: var(--btn-text-clr);

  &:hover {
    cursor: pointer;
    color: var(--btn-hover-text-clr);
    background-color: var(--btn-hover-bg-clr);
    box-shadow: var(--btn-hover-shadow);
  }

  &:disabled {
    opacity: 0.5;
    pointer-events: none;
  }

  &[data-pressed] {
    transform: var(--btn-pressed-transform);
  }

  &[data-loading] {
    position: relative;
    color: transparent;

    .aje-spinner,
    .aje-three-dot-loader {
      --loader-clr: var(--btn-text-clr);
      --loader-size: 1em;
    }
  }

  &.aje-btn--primary {
    --btn-text-clr: var(--text-clr-on-accent);
    --btn-bg-clr: var(--accent-clr-fill);
    --btn-hover-text-clr: var(--btn-text-clr);
    --btn-hover-bg-clr: var(--accent-clr-fill-hover);
  }

  &.aje-btn--secondary {
    --btn-text-clr: var(--text-clr-secondary);
    --btn-bg-clr: var(--background-clr-subtle);
    --btn-hover-text-clr: var(--text-clr);
    --btn-hover-bg-clr: var(--background-clr-subtle-hover);
    --btn-border: var(--border);
  }

  &.aje-btn--link {
    --btn-text-clr: var(--link-text-clr);
    --btn-bg-clr: var(--link-bg-clr);
    --btn-hover-text-clr: var(--link-hover-text-clr);
    --btn-hover-bg-clr: var(--link-hover-bg-clr);
    text-decoration: var(--link-text-decoration);
  }

  &.aje-btn--error {
    --btn-text-clr: var(--text-clr-on-accent);
    --btn-bg-clr: var(--error-clr-fill);
    --btn-hover-text-clr: var(--btn-text-clr);
    --btn-hover-bg-clr: var(--error-clr-fill-hover);
  }

  &.aje-btn--success {
    --btn-text-clr: var(--text-clr-on-accent);
    --btn-bg-clr: var(--success-clr-fill);
    --btn-hover-text-clr: var(--btn-text-clr);
    --btn-hover-bg-clr: var(--success-clr-fill-hover);
  }

  &.aje-btn--inverted {
    --btn-text-clr: var(--text-clr);
    --btn-bg-clr: var(--background-clr);
    --btn-hover-text-clr: var(--btn-text-clr);
    --btn-hover-bg-clr: var(--btn-bg-clr);
    --btn-hover-shadow: var(--shadow-sm);
  }

  &.aje-btn--content {
    --btn-text-clr: var(--text-clr);
    --btn-bg-clr: transparent;
    --btn-hover-text-clr: var(--btn-text-clr);
    --btn-hover-bg-clr: transparent;
    --btn-hover-shadow: none;
    --btn-padding-horiz: 0px;
    --btn-padding-vert: 0px;
    --btn-height: auto;
  }

  &.aje-btn--border {
    --btn-text-clr: var(--text-clr-secondary);
    --btn-bg-clr: var(--background-clr);
    --btn-hover-text-clr: var(--text-clr);
    --btn-hover-bg-clr: var(--background-clr-hover);
    --btn-border: var(--border);
  }

  &.aje-btn--ghost {
    --btn-text-clr: var(--text-clr-secondary);
    --btn-bg-clr: transparent;
    --btn-hover-text-clr: var(--text-clr);
    --btn-hover-bg-clr: var(--background-clr-hover);
    --btn-border: transparent;
  }

  &.aje-btn--dropdown {
    font-weight: normal;
    justify-content: flex-start;
    padding-right: 0.8rem;

    --btn-text-clr: var(--text-clr-secondary);
    --btn-bg-clr: var(--background-clr);
    --btn-hover-text-clr: var(--text-clr);
    --btn-hover-bg-clr: var(--background-clr-hover);
    // To match the actual select element
    --btn-border: 1px solid var(--input-border-clr);
    --btn-pressed-transform: translateY(0px);
  }

  &.aje-btn--dropdown-ghost {
    font-weight: normal;
    justify-content: flex-start;
    padding-right: 0.8rem;

    --btn-text-clr: var(--text-clr-secondary);
    --btn-bg-clr: transparent;
    --btn-hover-text-clr: var(--text-clr);
    --btn-hover-bg-clr: var(--background-clr-hover);
    --btn-border: none;
    --btn-pressed-transform: translateY(0px);
  }

  & > i {
    color: inherit;
    font-size: var(--btn-icon-size) !important;
    margin-left: calc(var(--btn-padding-horiz) / -2.5);
  }
`})))()}var D;function O(){return(O=e((()=>{l(),D=u()})))()}function k(e,t){let{buttonProps:n,isPressed:r}=b(e,t),{linkProps:i,isPressed:a}=S(e,t);return e.elementType===`a`?{buttonProps:i,isPressed:a}:{buttonProps:n,isPressed:r}}function A(){return(A=e((()=>{y(),x()})))()}var j,M,N;function P(){return(P=e((()=>{j=n(),a(),o(),_(),d(),g(),A(),C(),M=r(),N=(0,j.forwardRef)(function(e,t){let n=c(t),{Component:r,loadingComplete:i=!1,as:a=e.href?`a`:`button`,variant:o=`primary`,size:l=`auto`}=e,{isLoading:u=!1,loadingLabel:d}=w(e),{buttonProps:p,isPressed:m}=k({...e,elementType:a,"aria-label":u?d:e[`aria-label`]},n),{focusProps:g,isFocusVisible:_,isFocused:y}=h(),b=f({componentClassName:`aje-btn`,...e,variant:o,size:l,values:{isPressed:m,isLoading:u,isFocusVisible:_,isFocused:y},selectors:{"data-pressed":m,"data-loading":u}});return(0,M.jsxs)(r,{as:a,ref:n,...s(p,g,b),children:[u&&(0,M.jsx)(v,{isLoading:!i,placement:`absolute center`}),b.children]})})})))()}export{T as a,O as i,P as n,E as o,D as r,N as t};