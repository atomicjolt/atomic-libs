import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{L as t,z as n}from"./iframe-CW8RFhQs.js";import{n as r,t as i}from"./mixins-CFb3D7g2.js";var a;function o(){return(o=e((()=>{n(),i(),a=t`
  --floating-label-clr: var(--text-clr-secondary);

  label {
    ${r.Regular}
    --floating-font-size: 1.5rem;
    --dropdown-bg-clr: var(--background-clr);
    --floating-label-clr: var(--text-clr);

    z-index: 2;
    position: absolute;
    transform: translateY(60%);
    color: var(--floating-label-clr);
    text-align: center;
    transition: 200ms ease;
    font-size: var(--floating-font-size);
    pointer-events: none;
    padding: 1px 4px;
    top: 0px;
    left: 1em;
  }

  &[data-has-value] {
    label {
      --floating-font-size: 1.4rem;
      transform: translateY(-50%);
      background-color: var(--dropdown-bg-clr);
    }
  }
`})))()}export{o as n,a as t};