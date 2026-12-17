import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Y as t,q as n}from"./iframe-DXHPnTil.js";import{n as r,t as i}from"./mixins-BsQlm3PN.js";import{r as a,t as o}from"./ComboInput.styles-GTBbKsAm.js";var s,c,l;function u(){return(u=e((()=>{t(),i(),a(),s=n`
  --input-transition: 100ms ease;
  --floating-font-size: 1.6rem;

  label {
    ${r.Regular}
    z-index: 2;
    position: absolute;
    top: 50%;
    left: calc(1em - 4px);
    transform: translateY(-50%);
    background-color: var(--input-bg-clr);
    color: var(--floating-label-clr);
    text-align: center;
    transition: 200ms ease;
    font-size: var(--floating-font-size);
    pointer-events: none;
    padding: 1px 4px;
  }

  input:focus {
    --input-border-clr: var(--border-clr-focus);
    --input-bg-clr: var(--background-clr);
    box-shadow: 0 0 0 1px var(--input-border-clr);
    outline: none;
  }

  input:focus ~ label,
  &[data-has-value] label,
  ${o}:focus-within ~ label {
    top: 0px;
    left: 1em;
    --floating-font-size: 1.3rem;
    --input-bg-clr: var(--background-clr);
    --floating-label-clr: var(--text-clr);
  }

  input:hover {
    box-shadow: 0 0 0 1px var(--input-border-clr);
  }

  ${o} input:hover {
    box-shadow: none;
  }

  &[data-invalid] {
    --input-border-clr: var(--error-clr-hover);

    input:not(:placeholder-shown) ~ label,
    input:focus ~ label,
    ${o}:focus-within ~ label {
      --floating-label-clr: var(--error-clr);
    }
  }
`,c=n`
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
`,l=n`
  --size-sm-x: 200px;
  --size-md-x: 300px;
  --size-lg-x: 600px;

  --size-sm-y: 100px;
  --size-md-y: 200px;
  --size-lg-y: 300px;

  &.is-small {
    width: var(--size-sm-x);
    min-height: var(--size-sm-y);
    --textarea-height: calc(var(--size-sm-y) - 21px);
  }

  &.is-medium {
    width: var(--size-md-x);
    min-height: var(--size-md-y);
    --textarea-height: calc(var(--size-md-y) - 21px);
  }

  &.is-large {
    width: var(--size-lg-x);
    min-height: var(--size-lg-y);
    --textarea-height: calc(var(--size-lg-y) - 21px);
  }

  &.is-full {
    width: var(--size-full-x);
    min-height: var(--size-full-y);
    --textarea-height: calc(var(--size-full-y) - 21px);
  }

  &[data-resize="horizontal"] textarea {
    resize: horizontal;
  }

  &[data-resize="vertical"] textarea {
    resize: vertical;
  }

  &[data-resize="both"] textarea {
    resize: both;
  }
`})))()}export{u as i,s as n,l as r,c as t};