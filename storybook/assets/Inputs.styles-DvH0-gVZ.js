import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{J as t,X as n,Y as r}from"./iframe-okUocIUP.js";import{n as i,t as a}from"./mixins-BFRkMRSx.js";import{n as o,t as s}from"./NumberField.component-OKoRu5Kl.js";import{r as c,t as l}from"./ComboInput.styles-B5jwHir8.js";import{n as u,t as d}from"./TextField.component-h7wJw5T-.js";var f,p,m,h,g;function _(){return(_=e((()=>{n(),a(),o(),u(),c(),f=t`
  &.aje-input--floating {
    --input-transition: 100ms ease;
    --floating-font-size: 1.6rem;

    label {
      ${i.Regular}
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
    ${l}:focus-within ~ label {
      top: 0px;
      left: 1em;
      --floating-font-size: 1.3rem;
      --input-bg-clr: var(--background-clr);
      --floating-label-clr: var(--text-clr);
    }

    input:hover {
      box-shadow: 0 0 0 1px var(--input-border-clr);
    }

    ${l} input:hover {
      box-shadow: none;
    }

    &[data-invalid] {
      --input-border-clr: var(--error-clr-hover);

      input:not(:placeholder-shown) ~ label,
      input:focus ~ label,
      ${l}:focus-within ~ label {
        --floating-label-clr: var(--error-clr);
      }
    }
  }
`,p=r(d)`
  ${f}
`,m=r(s)`
  ${f}
`,h=r.input`
  opacity: 0;
  margin: 0;
  height: 0.01rem;
  width: 0.01rem;
  position: absolute;
`,g=r.div`
  ${({$rtl:e,$prefix:t})=>`${e?`padding-right`:`padding-left`}: calc(var(--${t}-size) + var(--${t}-label-spacing));`}
`})))()}export{_ as a,g as i,m as n,p as r,h as t};