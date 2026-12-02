import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{M as t,N as n,lt as r}from"./iframe-sb4HCJml.js";import{n as i,t as a}from"./filterDOMProps-PICRmxyX.js";import{n as o,r as s}from"./useRenderProps-Bf7eB0ye.js";import{n as c,t as l}from"./mixins-BtuNUNEi.js";import{n as u,t as d}from"./Flex.component-DTw3F0Bx.js";import{n as f,t as p}from"./Checkmark.component-DdWL8CvG.js";var m,h;function g(){return(g=e((()=>{n(),l(),m=t.div`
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
`})))()}function _(e){let{isLoading:t=!0,placement:n=`center`,orientation:r=`vertical`,size:i=`medium`,message:o}=e,c=[`inline`,`block`].includes(n)?`inline`:`center`,l=s({componentClassName:`aje-loader`,...e,size:i,values:{isLoading:t}}),u=r===`horizontal`?`row`:`column`,f=a(e,{labelable:!0}),g=e[`aria-label`]||e[`aria-labelledby`]?`status`:void 0;return(0,v.jsx)(m,{...l,...f,role:g,"data-placement":n,children:t?(0,v.jsxs)(d,{$display:c===`inline`?`inline-flex`:`flex`,$direction:u,$gap:u===`row`?`1rem`:`0`,$justify:`center`,$align:`center`,children:[l.children,o&&(0,v.jsx)(h,{children:o})]}):typeof e.children==`function`?l.children:(0,v.jsx)(p,{size:i})})}var v;function y(){return(y=e((()=>{i(),u(),o(),f(),g(),v=r();try{_.displayName=`Loader`,_.__docgenInfo={description:`Loader component. Manages the placement
of a loading animation and an optional message.`,displayName:`Loader`,filePath:`/home/runner/work/atomic-libs/atomic-libs/packages/atomic-elements/src/components/Feedback/Loader/Loader.component.tsx`,methods:[],props:{isLoading:{defaultValue:{value:`true`},declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Feedback/Loader/Loader.component.tsx`,name:`LoaderProps`}],description:`Whether the loader is in a loading state, when true,
children is rendered, when false, a checkmark animation
is displayed`,name:`isLoading`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Feedback/Loader/Loader.component.tsx`,name:`LoaderProps`},required:!1,tags:{default:`true`},type:{name:`boolean`}},message:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Feedback/Loader/Loader.component.tsx`,name:`LoaderProps`}],description:`An optional message to display with the loader`,name:`message`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Feedback/Loader/Loader.component.tsx`,name:`LoaderProps`},required:!1,tags:{},type:{name:`ReactNode`}},size:{defaultValue:{value:`"medium"`},declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Feedback/Loader/Loader.component.tsx`,name:`LoaderProps`}],description:`Size of the loader. Also sets the size of the checkmark shown when
loading finishes`,name:`size`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Feedback/Loader/Loader.component.tsx`,name:`LoaderProps`},required:!1,tags:{default:`"medium"`},type:{name:`enum`,raw:`Size`,value:[{value:`"medium"`},{value:`"small"`},{value:`"large"`}]}},placement:{defaultValue:{value:`"center"`},declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Feedback/Loader/Loader.component.tsx`,name:`LoaderProps`}],description:"Placement of the loader\n- `inline` - Loader is displayed inline with the content\n- `block` - Loader is displayed as a block element\n- `center` - Loader spans the full width of the parent container.\n  If the parent is a flex container, the loader will take up available space on the main axis\n- `absolute center` - Loader is absolutely positioned of its nearest relative parent",name:`placement`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Feedback/Loader/Loader.component.tsx`,name:`LoaderProps`},required:!1,tags:{default:`"center"`},type:{name:`enum`,raw:`LoaderPlacement`,value:[{value:`"inline"`},{value:`"center"`},{value:`"block"`},{value:`"absolute center"`}]}},orientation:{defaultValue:{value:`"vertical"`},declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Feedback/Loader/Loader.component.tsx`,name:`LoaderProps`}],description:`The orientation of the loader and the message relative to each other`,name:`orientation`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Feedback/Loader/Loader.component.tsx`,name:`LoaderProps`},required:!1,tags:{default:`"vertical"`},type:{name:`enum`,raw:`"horizontal" | "vertical"`,value:[{value:`"horizontal"`},{value:`"vertical"`}]}},className:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`}],description:``,name:`className`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`},required:!1,tags:{},type:{name:`RenderClassName<{ isLoading: boolean; }>`}},style:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`}],description:``,name:`style`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`},required:!1,tags:{},type:{name:`RenderStyle<{ isLoading: boolean; }>`}},"aria-label":{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`AriaLabelProps`}],description:``,name:`aria-label`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`AriaLabelProps`},required:!1,tags:{},type:{name:`string`}},"aria-labelledby":{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`AriaLabelProps`}],description:``,name:`aria-labelledby`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`AriaLabelProps`},required:!1,tags:{},type:{name:`string`}},"aria-describedby":{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`AriaLabelProps`}],description:``,name:`aria-describedby`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`AriaLabelProps`},required:!1,tags:{},type:{name:`string`}},"aria-details":{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`AriaLabelProps`}],description:``,name:`aria-details`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/common.ts`,name:`AriaLabelProps`},required:!1,tags:{},type:{name:`string`}}},tags:{}}}catch{}})))()}export{y as n,_ as t};