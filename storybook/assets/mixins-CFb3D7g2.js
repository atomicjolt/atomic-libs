import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{L as t,z as n}from"./iframe-CW8RFhQs.js";var r,i,a,o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{n(),r=t`
  &.is-small {
    --size-x: var(--size-sm-x);
    --size-y: var(--size-sm-y);
  }

  &.is-medium {
    --size-x: var(--size-md-x);
    --size-y: var(--size-md-y);
  }

  &.is-large {
    --size-x: var(--size-lg-x);
    --size-y: var(--size-lg-y);
  }

  &.is-full {
    --size-x: var(--size-full-x);
    --size-y: var(--size-full-y);
  }

  &.is-auto {
    --size-x: auto;
    --size-y: auto;
  }
`,i=t`
  font-family: var(--font-family);
  font-weight: var(--font-weight-bold);
`,a=t`
  font-family: var(--font-family);
  font-weight: var(--font-weight-regular);
`,o=t`
  &[data-required] {
    label::after {
      content: " *";
    }
  }

  &[data-invalid] {
    --input-outline: 1px solid var(--error-clr);
  }

  &[data-disabled] {
    opacity: 0.5;
  }

  &[data-readonly] {
    --input-border-clr: var(--background-clr-subtle);
    --input-bg-clr: var(--background-clr-subtle);
  }
`,s=t`
  border-style: var(--input-border-style);
  border-width: var(--input-border-width);
  border-color: var(--input-border-clr);
  border-radius: var(--input-border-radius);
  min-height: var(--input-height);
  padding: 0 var(--input-padding-horiz);
  font-size: var(--input-font-size);
  color: var(--input-text-clr);
  background-color: var(--input-bg-clr);
  text-align: left;

  i {
    color: var(--input-icon-clr);
  }

  &:focus,
  &:focus-within {
    --input-border-clr: var(--border-clr-focus);
    outline: var(--input-outline);
  }
`,c=t`
  ${r}
  width: var(--size-x);
`,l=t`
  ${r}
  height: var(--size-y);
`,u=(e=0)=>t`
  &:focus-visible {
    outline: none;
  }

  &[data-focus-visible="true"] {
    outline: var(--outline);
    outline-offset: ${e}px;
  }
`,d=e=>t`
    display: block;

    :is(input):focus-visible ~ ${e}:before {
      outline: var(--outline);
      outline-offset: 2px;
    }

    :is(input):focus:not(:focus-visible) {
      outline: none;
    }

    &[data-invalid] ${e}::before {
      border-color: var(--error-clr-hover);
    }
  `,f=(e,{style:n=`solid`}={})=>t`
  border-width: var(--${e}-border-width);
  border-color: var(--${e}-border-clr);
  border-style: var(--${e}-border-style, ${n});
  border-radius: var(--${e}-border-radius, 0);
`,p={Bold:i,Regular:a,FieldStatus:o,InputLike:s,Sizing:r,SizingX:c,SizingY:l,FocusVisible:u,ToggleInputLike:d,Border:f}})))()}export{p as n,m as t};