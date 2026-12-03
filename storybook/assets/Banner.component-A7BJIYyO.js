import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{Dt as n,R as r,dt as i,z as a}from"./iframe-CW8RFhQs.js";import{n as o,r as s}from"./useRenderProps-DbAuIDt5.js";import{n as c,t as l}from"./mixins-CFb3D7g2.js";import{n as u}from"./displayName-0Awchjqj.js";import{a as d,r as f}from"./layout-CX9rIFJ_.js";import{n as p,t as m}from"./MaterialIcon.component-D_9FkXgB.js";import{n as h,t as g}from"./IconButton.component-BO7YJGP7.js";import{n as _,t as v}from"./Button.component-DYcCpv2H.js";var y,b,x;function S(){return(S=e((()=>{a(),l(),f(),y=r.div`
  ${c.Bold}
  border-radius: var(--banner-border-radius);
  background-color: var(--banner-bg-clr);
  padding: 4px;
  margin-bottom: 4px;
  font-size: 1.4rem;
  color: var(--banner-text-clr);
  display: flex;
  align-items: flex-start;
  gap: 4px;

  /** Legacy support for icons rendered directly inside a Banner.
   * Prefer \`Banner.Icon\`, which aligns the icon with the Banner's buttons */
  & > i {
    height: var(--banner-btn-size);
    width: var(--banner-btn-size);
    display: grid;
    place-items: center;
    color: var(--banner-icon-clr);
  }

  &.aje-banner {
    &--error {
      --banner-bg-clr: var(--error-clr-fill);
      --banner-text-clr: var(--text-clr-on-accent);
      --banner-icon-clr: var(--text-clr-on-accent);
      --banner-btn-hover-clr: var(--error-clr-fill-hover);
      --banner-btn-active-clr: var(--error-clr-fill-hover);
    }

    &--warning {
      --banner-bg-clr: var(--warning-clr-subtle);
      --banner-text-clr: var(--text-clr);
      --banner-icon-clr: var(--warning-clr);
      --banner-btn-hover-clr: var(--warning-clr-subtle-hover);
      --banner-btn-active-clr: var(--warning-clr-subtle-active);
    }

    &--info {
      --banner-bg-clr: var(--info-clr-subtle);
      --banner-text-clr: var(--text-clr);
      --banner-icon-clr: var(--info-clr-icon);
      --banner-btn-hover-clr: var(--info-clr-subtle-hover);
      --banner-btn-active-clr: var(--info-clr-subtle-active);
    }

    &--success {
      --banner-bg-clr: var(--success-clr-subtle);
      --banner-text-clr: var(--text-clr);
      --banner-icon-clr: var(--success-clr);
      --banner-btn-hover-clr: var(--success-clr-subtle-hover);
      --banner-btn-active-clr: var(--success-clr-subtle-active);
    }
  }

  .aje-btn--banner {
    border: none;
    background: none;
    width: var(--banner-btn-size);
    height: var(--banner-btn-size);
    border-radius: var(--banner-border-radius);
    color: var(--banner-text-clr);
    display: grid;
    place-items: center;
    transition: background 100ms ease;

    i {
      transition: color 100ms ease;
    }

    &.is-active {
      transform: translateY(0px);
    }

    &:hover {
      color: var(--banner-text-clr);
      background-color: var(--banner-btn-hover-clr);
      cursor: pointer;
    }
    &:active {
      background-color: var(--banner-btn-active-clr);
    }
    &:focus-visible {
      outline: var(--outline);
      outline-offset: 2px;
    }
  }
`,b=r.div`
  height: var(--banner-btn-size);
  width: var(--banner-btn-size);
  display: grid;
  place-items: center;
  color: var(--banner-icon-clr);
`,x=r.div`
  ${d}
  flex: 1;
  padding: 10px 0;
  line-height: 1.4;
`,r.button`
  border: none;
  background: none;
  width: var(--banner-btn-size);
  height: var(--banner-btn-size);
  border-radius: var(--banner-border-radius);
  color: var(--banner-text-clr);
  display: grid;
  place-items: center;
  transition: background 100ms ease;

  i {
    transition: color 100ms ease;
  }

  &:hover {
    color: var(--banner-text-clr);
    background-color: var(--banner-btn-hover-clr);
    cursor: pointer;
  }
  &:active {
    background-color: var(--banner-btn-active-clr);
  }
  &:focus-visible {
    outline: var(--outline);
    outline-offset: 2px;
  }
`})))()}var C,w,T,E,D,O;function k(){return(k=e((()=>{C=t(n(),1),o(),S(),h(),_(),p(),w=i(),T=(0,C.forwardRef)((e,t)=>(0,w.jsx)(b,{className:`aje-banner__icon`,children:(0,w.jsx)(m,{ref:t,...e})})),E=(0,C.forwardRef)((e,t)=>{let{variant:n=`banner`,...r}=e;return(0,w.jsx)(g,{ref:t,variant:n,...r})}),D=(0,C.forwardRef)((e,t)=>{let{variant:n=`inverted`,...r}=e;return(0,w.jsx)(v,{ref:t,variant:n,...r})}),O=(0,C.forwardRef)(function(e,t){let{variant:n=`info`,children:r,className:i,style:a,...o}=e,c=s({componentClassName:`aje-banner`,variant:n,children:r,className:i,style:a});return(0,w.jsx)(y,{ref:t,...c,...o})}),u(O,`Banner`),O.Content=x,u(x,`Banner.Content`),O.Icon=T,u(T,`Banner.Icon`),O.IconButton=E,u(E,`Banner.IconButton`),O.Button=D,u(D,`Banner.Button`)})))()}export{k as n,O as t};