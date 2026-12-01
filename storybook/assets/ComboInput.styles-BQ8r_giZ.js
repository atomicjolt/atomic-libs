import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{M as t,N as n}from"./iframe-CiBAhhf8.js";import{n as r,t as i}from"./mixins-HObExfSg.js";import{n as a,t as o}from"./SkeletonLoader.component-DvTO2C9W.js";var s,c;function l(){return(l=e((()=>{i(),n(),a(),s=t(o)`
  ${r.SizingX}
  height: var(--input-height);
  display: block;
`,c=t.div`
  ${r.Regular}
  ${r.InputLike}
  padding: 0px;
  display: flex;
  align-items: center;
  gap: var(--input-gap);
  cursor: text;

  ${({$paddingSide:e})=>{if(e===`left`)return`padding-left: var(--input-padding-horiz);`;if(e===`right`)return`padding-right: var(--input-padding-horiz);`;if(e===`both`)return`
        padding-left: var(--input-padding-horiz);
        padding-right: var(--input-padding-horiz);
      `}}

  input {
    border: none;
    padding: 0px;
    width: 100%;
    min-height: 100%;
    flex: 1;

    &:focus {
      outline: none;
    }
  }
`})))()}export{s as n,l as r,c as t};