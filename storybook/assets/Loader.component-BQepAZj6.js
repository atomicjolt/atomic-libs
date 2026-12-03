import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{R as t,dt as n,z as r}from"./iframe-Dr8HJHax.js";import{n as i,t as a}from"./filterDOMProps-PICRmxyX.js";import{n as o,r as s}from"./useRenderProps-DKVCi9C1.js";import{n as c,t as l}from"./mixins-598yE0wi.js";import{n as u,t as d}from"./Flex.component-BCFKrwZe.js";import{n as f,t as p}from"./Checkmark.component-Bo025xUb.js";var m,h;function g(){return(g=e((()=>{r(),l(),m=t.div`
  ${c.Sizing}
  --size-sm-x: 12px;
  --size-md-x: 16px;
  --size-lg-x: 30px;
  --animation-clr: var(--loader-clr);

  font-size: var(--size-x);

  &[data-placement="inline"] {
    display: inline-block;
  }

  &[data-placement="block"] {
    display: block;
  }

  &[data-placement="center"] {
    flex-grow: 1;

    display: flex;
    align-items: center;
    justify-content: center;
  }

  &[data-placement="absolute center"] {
    position: absolute;
    display: grid;
    inset: 0;
    place-items: center;
  }
`,h=t.p`
  ${c.Regular}
  font-size: inherit;
  color: var(--text-clr);
`})))()}function _(e){let{isLoading:t=!0,placement:n=`center`,orientation:r=`vertical`,size:i=`medium`,message:o}=e,c=[`inline`,`block`].includes(n)?`inline`:`center`,l=s({componentClassName:`aje-loader`,...e,size:i,values:{isLoading:t}}),u=r===`horizontal`?`row`:`column`,f=a(e,{labelable:!0}),g=e[`aria-label`]||e[`aria-labelledby`]?`status`:void 0;return(0,v.jsx)(m,{...l,...f,role:g,"data-placement":n,children:t?(0,v.jsxs)(d,{$display:c===`inline`?`inline-flex`:`flex`,$direction:u,$gap:u===`row`?`1rem`:`0`,$justify:`center`,$align:`center`,children:[l.children,o&&(0,v.jsx)(h,{children:o})]}):typeof e.children==`function`?l.children:(0,v.jsx)(p,{size:i})})}var v;function y(){return(y=e((()=>{i(),u(),o(),f(),g(),v=n()})))()}export{y as n,_ as t};