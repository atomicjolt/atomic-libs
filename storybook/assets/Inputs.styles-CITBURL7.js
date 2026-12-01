import{g as t,f as l}from"./iframe-D0sFwd4Q.js";import{m as n}from"./mixins-DOXUOub5.js";import{S as r}from"./ComboInput.styles-Bc1ZifMS.js";import{T as i}from"./TextField.component-Bkvc1wKO.js";import{N as s}from"./NumberField.component-B6PWuqVV.js";const a=l`
  &.aje-input--floating {
    --input-transition: 100ms ease;
    --floating-font-size: 1.6rem;

    label {
      ${n.Regular}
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
    ${r}:focus-within ~ label {
      top: 0px;
      left: 1em;
      --floating-font-size: 1.3rem;
      --input-bg-clr: var(--background-clr);
      --floating-label-clr: var(--text-clr);
    }

    input:hover {
      box-shadow: 0 0 0 1px var(--input-border-clr);
    }

    ${r} input:hover {
      box-shadow: none;
    }

    &[data-invalid] {
      --input-border-clr: var(--error-clr-hover);

      input:not(:placeholder-shown) ~ label,
      input:focus ~ label,
      ${r}:focus-within ~ label {
        --floating-label-clr: var(--error-clr);
      }
    }
  }
`,f=t(i)`
  ${a}
`,g=t(s)`
  ${a}
`,m=t.input`
  opacity: 0;
  margin: 0;
  height: 0.01rem;
  width: 0.01rem;
  position: absolute;
`,v=t.div`
  ${({$rtl:e,$prefix:o})=>`${e?"padding-right":"padding-left"}: calc(var(--${o}-size) + var(--${o}-label-spacing));`}
`;export{m as H,f as S,v as T,g as a};
