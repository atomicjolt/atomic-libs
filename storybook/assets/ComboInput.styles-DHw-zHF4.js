import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{X as t,Y as n}from"./iframe-ByPTNf3W.js";import{n as r,t as i}from"./mixins-BVFhmLJG.js";import{n as a,t as o}from"./SkeletonLoader.component-Bh0QZ25n.js";var s,c;function l(){return(l=e((()=>{i(),t(),a(),s=n(o)`
  ${r.SizingX}
  height: var(--input-height);
  display: block;
`,c=n.div`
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