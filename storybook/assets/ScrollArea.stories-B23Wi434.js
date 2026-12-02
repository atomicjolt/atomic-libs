import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{M as t,N as n,S as r,f as i,kt as a,lt as o}from"./iframe-sb4HCJml.js";import{d as s,u as c}from"./useObjectRef-CPg0FDX0.js";import{i as l,n as u,r as d,s as f,t as p}from"./utils-BtBvqRAq.js";import{n as m,t as h}from"./filterDOMProps-PICRmxyX.js";import{a as g,d as _,o as v,s as y,u as ee}from"./usePress-C0AibxAY.js";import{n as b,r as x}from"./useRenderProps-Bf7eB0ye.js";import{n as te,t as ne}from"./IconButton.component-DE8mXPEY.js";import{n as re,t as S}from"./Flex.component-DTw3F0Bx.js";import{n as ie,t as C}from"./View.component-CEdZsjlI.js";import{w as ae,y as oe}from"./helpers-BGzvtJ43.js";function se(e){let{onMoveStart:t,onMove:n,onMoveEnd:r}=e,i=(0,w.useRef)({didMove:!1,lastPosition:null,id:null}),{addGlobalListener:a,removeGlobalListener:o}=ee(),s=c((e,r,a,o)=>{(a!==0||o!==0)&&(i.current.didMove||(i.current.didMove=!0,t?.({type:`movestart`,pointerType:r,shiftKey:e.shiftKey,metaKey:e.metaKey,ctrlKey:e.ctrlKey,altKey:e.altKey})),n?.({type:`move`,pointerType:r,deltaX:a,deltaY:o,shiftKey:e.shiftKey,metaKey:e.metaKey,ctrlKey:e.ctrlKey,altKey:e.altKey}))}),l=c((e,t)=>{v(),i.current.didMove&&r?.({type:`moveend`,pointerType:t,shiftKey:e.shiftKey,metaKey:e.metaKey,ctrlKey:e.ctrlKey,altKey:e.altKey})});return{moveProps:(0,w.useMemo)(()=>{let e={},t=()=>{g(),i.current.didMove=!1};if(typeof PointerEvent>`u`){let n=e=>{e.button===0&&(s(e,`mouse`,e.pageX-(i.current.lastPosition?.pageX??0),e.pageY-(i.current.lastPosition?.pageY??0)),i.current.lastPosition={pageX:e.pageX,pageY:e.pageY})},r=e=>{e.button===0&&(l(e,`mouse`),o(window,`mousemove`,n,!1),o(window,`mouseup`,r,!1))};e.onMouseDown=e=>{e.button===0&&(t(),e.stopPropagation(),e.preventDefault(),i.current.lastPosition={pageX:e.pageX,pageY:e.pageY},a(window,`mousemove`,n,!1),a(window,`mouseup`,r,!1))};let c=e=>{let t=[...e.changedTouches].findIndex(({identifier:e})=>e===i.current.id);if(t>=0){let{pageX:n,pageY:r}=e.changedTouches[t];s(e,`touch`,n-(i.current.lastPosition?.pageX??0),r-(i.current.lastPosition?.pageY??0)),i.current.lastPosition={pageX:n,pageY:r}}},u=e=>{[...e.changedTouches].findIndex(({identifier:e})=>e===i.current.id)>=0&&(l(e,`touch`),i.current.id=null,o(window,`touchmove`,c),o(window,`touchend`,u),o(window,`touchcancel`,u))};e.onTouchStart=e=>{if(e.changedTouches.length===0||i.current.id!=null)return;let{pageX:n,pageY:r,identifier:o}=e.changedTouches[0];t(),e.stopPropagation(),e.preventDefault(),i.current.lastPosition={pageX:n,pageY:r},i.current.id=o,a(window,`touchmove`,c,!1),a(window,`touchend`,u,!1),a(window,`touchcancel`,u,!1)}}else{let n=e=>{if(e.pointerId===i.current.id){let t=e.pointerType||`mouse`;s(e,t,e.pageX-(i.current.lastPosition?.pageX??0),e.pageY-(i.current.lastPosition?.pageY??0)),i.current.lastPosition={pageX:e.pageX,pageY:e.pageY}}},r=e=>{if(e.pointerId===i.current.id){let t=e.pointerType||`mouse`;l(e,t),i.current.id=null,o(window,`pointermove`,n,!1),o(window,`pointerup`,r,!1),o(window,`pointercancel`,r,!1)}};e.onPointerDown=e=>{e.button===0&&i.current.id==null&&(t(),e.stopPropagation(),e.preventDefault(),i.current.lastPosition={pageX:e.pageX,pageY:e.pageY},i.current.id=e.pointerId,a(window,`pointermove`,n,!1),a(window,`pointerup`,r,!1),a(window,`pointercancel`,r,!1))}}let n=(e,n,r)=>{t(),s(e,`keyboard`,n,r),l(e,`keyboard`)};return e.onKeyDown=e=>{switch(e.key){case`Left`:case`ArrowLeft`:e.preventDefault(),e.stopPropagation(),n(e,-1,0);break;case`Right`:case`ArrowRight`:e.preventDefault(),e.stopPropagation(),n(e,1,0);break;case`Up`:case`ArrowUp`:e.preventDefault(),e.stopPropagation(),n(e,0,-1);break;case`Down`:case`ArrowDown`:e.preventDefault(),e.stopPropagation(),n(e,0,1)}},e},[i,a,o,s,l])}}var w;function T(){return(T=e((()=>{y(),w=a(),_(),s()})))()}var E,D,O;function k(){return(k=e((()=>{u(),E=a(),D=p(),O=(0,E.createContext)(null)})))()}var ce,le,ue,de;function A(){return(A=e((()=>{n(),ce=t.div`
  button.aje-btn--scrollbar {
    --size-md-x: 24px;
    --size-md-y: 24px;
    --btn-icon-size: 3rem;
    --btn-pressed-transform: none;
    --btn-text-clr: var(--scrollarea-btn-clr);
    --btn-bg-clr: transparent;
    --btn-hover-text-clr: var(--scrollarea-btn-clr);
    --btn-hover-bg-clr: var(--scrollarea-track-clr);
    --btn-border: transparent;
  }
`,le=t.div`
  overflow: auto;

  /* Firefox */
  scrollbar-width: none;

  /* WebKit browsers */
  &::-webkit-scrollbar {
    display: none;
  }
`,ue=t.div`
  position: relative;
  flex: 1;

  &::before {
    content: "";
    position: absolute;
    border-radius: 2px;
    background-color: var(--scrollarea-track-clr);
  }

  &[data-orientation="horizontal"] {
    height: 20px;
    width: 100%;

    &::before {
      top: 50%;
      translate: 0 -50%;
      height: 4px;
      width: 100%;
    }
  }

  &[data-orientation="vertical"] {
    width: 20px;
    flex: 1;
    min-height: 0;

    &::before {
      left: 50%;
      translate: -50% 0;
      width: 4px;
      height: 100%;
    }
  }
`,de=t.div`
  position: absolute;
  outline: none;

  &::before {
    content: "";
    position: absolute;
    background: var(--scrollarea-thumb-clr);
    border-radius: 99999px;
    inset: 8px;
    transition: inset 0.2s ease;
    cursor: pointer;
  }

  &:hover::before,
  &[data-active="true"]::before {
    background: var(--scrollarea-thumb-clr-hover);
  }

  &:focus-visible {
    outline: var(--outline);
    outline-offset: 1px;
    border-radius: 99999px;
  }

  &[aria-orientation="horizontal"] {
    height: 20px;
    top: 50%;
    transform: translateY(-50%);

    &::before {
      inset: 2px 0px;
    }

    &:hover::before,
    &:focus-visible::before,
    &[data-active="true"]::before {
      inset: 0px 0px;
    }
  }

  &[aria-orientation="vertical"] {
    width: 20px;
    left: 50%;
    transform: translateX(-50%);

    &::before {
      inset: 0px 2px;
    }

    &:hover::before,
    &:focus-visible::before,
    &[data-active="true"]::before {
      inset: 0px 0px;
    }
  }
`})))()}function fe(){let[e,t]=(0,j.useState)({scrollLeft:0,scrollTop:0,scrollWidth:0,scrollHeight:0,clientWidth:0,clientHeight:0}),n=(0,j.useCallback)(e=>{t({scrollLeft:e.scrollLeft,scrollTop:e.scrollTop,scrollWidth:e.scrollWidth,scrollHeight:e.scrollHeight,clientWidth:e.clientWidth,clientHeight:e.clientHeight})},[]);return(0,j.useMemo)(()=>({...e,setFromElement:n,set:t}),[e,n])}var j;function pe(){return(pe=e((()=>{j=a()})))()}var M,N,P;function me(){return(me=e((()=>{M=a(),d(),b(),k(),A(),pe(),N=o(),P=(0,M.forwardRef)(function(e,t){[e,t]=l(D,e,t);let{className:n,style:r,children:i,...a}=e,o=(0,M.useRef)(null),s=x({componentClassName:`aje-scrollarea`,style:r,className:n,children:i}),c=fe();return(0,N.jsx)(O.Provider,{value:{state:c,viewportRef:o},children:(0,N.jsx)(ce,{ref:t,...s,...a,children:s.children})})}),P.displayName=`ScrollArea`;try{P.displayName=`ScrollArea`,P.__docgenInfo={description:`Component for creating a scrollable area with custom scrollbars.`,displayName:`ScrollArea`,filePath:`/home/runner/work/atomic-libs/atomic-libs/packages/atomic-elements/src/components/Layout/ScrollArea/components/ScrollAreaRoot.tsx`,methods:[],props:{className:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`}],description:``,name:`className`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`},required:!1,tags:{},type:{name:`RenderClassName<never>`}},style:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`}],description:``,name:`style`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`},required:!1,tags:{},type:{name:`RenderStyle<never>`}}},tags:{}}}catch{}})))()}function he(e,t){let{viewportRef:n,children:r}=e,i=(0,F.useCallback)(()=>{if(n.current){let e=n.current;t.setFromElement(e)}},[]);return(0,F.useLayoutEffect)(()=>{i();let e=n.current;if(!e)return;let t=new ResizeObserver(()=>{i()});return t.observe(e),()=>{t.disconnect()}},[i,r]),{scrollAreaProps:{onScroll:i}}}var F;function ge(){return(ge=e((()=>{F=a()})))()}var I,L,R;function z(){return(z=e((()=>{I=a(),m(),b(),A(),k(),ge(),L=o(),R=(0,I.forwardRef)(function(e,t){let{viewportRef:n,state:r}=(0,I.useContext)(O),i=f(n,t),a=x({componentClassName:`aje-scrollarea__viewport`,...e}),{scrollAreaProps:o}=he({viewportRef:n,children:a.children},r);return(0,L.jsx)(le,{ref:i,...h(e),...a,...o,children:a.children})}),R.displayName=`ScrollArea.Viewport`;try{R.displayName=`ScrollArea.Viewport`,R.__docgenInfo={description:``,displayName:`ScrollArea.Viewport`,filePath:`/home/runner/work/atomic-libs/atomic-libs/packages/atomic-elements/src/components/Layout/ScrollArea/components/ScrollAreaViewPort.tsx`,methods:[],props:{className:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`}],description:``,name:`className`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`},required:!1,tags:{},type:{name:`RenderClassName<never>`}},style:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`}],description:``,name:`style`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`},required:!1,tags:{},type:{name:`RenderStyle<never>`}}},tags:{}}}catch{}})))()}function _e(e,t){let{orientation:n,direction:r,viewportRef:i,baseScrollAmount:a=20,maxSpeedMultiplier:o=5,accelerationDelay:s=150,accelerationRate:c=.5}=e,l=(0,B.useRef)(null),u=(0,B.useRef)(1),d=(0,B.useRef)(null),f=n===`horizontal`,p=r===`advance`,m=(0,B.useCallback)(()=>{l.current&&=(clearInterval(l.current),null),d.current&&=(clearInterval(d.current),null),u.current=1},[]),h=(0,B.useCallback)(()=>{if(i.current){let e=i.current;t.setFromElement(e)}},[i,t]),g=(0,B.useCallback)(()=>{if(!i.current)return;m();let e=()=>{if(!i.current)return;let e=a*u.current,t=p?e:-e;f?i.current.scrollLeft+=t:i.current.scrollTop+=t,h()};e(),l.current=setInterval(e,50),setTimeout(()=>{d.current=setInterval(()=>{u.current<o&&(u.current+=c)},100)},s)},[i,f,p,h,m,a,o,s,c]),_=(0,B.useCallback)(()=>{g()},[g]),v=(0,B.useCallback)(()=>{m()},[m]);return{buttonProps:{onPress:(0,B.useCallback)(()=>{if(!i.current)return;let e=a,t=p?e:-e;f?i.current.scrollLeft+=t:i.current.scrollTop+=t,h()},[i,f,p,h,a]),onPressStart:_,onPressEnd:v,"aria-label":`Scroll ${r} ${n}ly`}}}var B;function ve(){return(ve=e((()=>{B=a()})))()}function ye(e,t){let{viewportRef:n,trackRef:r,orientation:i,size:a}=e,[o,s]=(0,V.useState)(!1),c=(0,V.useCallback)(()=>{if(n.current){let e=n.current;t.setFromElement(e)}},[]),l=i===`horizontal`,u=l?t.clientWidth>0?Math.max(t.clientWidth/t.scrollWidth*100,10):100:t.clientHeight>0?Math.max(t.clientHeight/t.scrollHeight*100,10):100,d=l?t.scrollWidth-t.clientWidth:t.scrollHeight-t.clientHeight,f=d>0,p=l?t.scrollLeft:t.scrollTop,m=d>0?p/d*(100-u):0,h=(0,V.useRef)(null),g=(0,V.useRef)(null),_=(0,V.useCallback)(()=>{h.current&&=(clearInterval(h.current),null),g.current=null,s(!1)},[]),v=(0,V.useCallback)(e=>{if(!n.current||!r.current)return;s(!0),h.current&&=(clearInterval(h.current),null);let t=r.current.getBoundingClientRect(),i;if(l){let n=e.clientX-t.left,r=t.width,a=u/100*r,o=n-a/2;i=Math.max(0,Math.min(1,o/(r-a)))*d}else{let n=e.clientY-t.top,r=t.height,a=u/100*r,o=n-a/2;i=Math.max(0,Math.min(1,o/(r-a)))*d}g.current=i,h.current=setInterval(()=>{if(!n.current||g.current===null)return;let e=l?n.current.scrollLeft:n.current.scrollTop,t=g.current-e;if(Math.abs(t)<1){h.current&&=(clearInterval(h.current),null),g.current=null;return}let r=t*.15;l?n.current.scrollLeft+=r:n.current.scrollTop+=r,c()},16)},[l,u,d,n,r,c]),y=(0,V.useCallback)(()=>{_()},[_]),{moveProps:ee}=se({onMoveStart:()=>{s(!0)},onMove:e=>{let i=l?e.deltaX:e.deltaY;if(n.current&&r.current){if(l){let e=r.current.offsetWidth,a=t.scrollWidth,o=i/e*a;n.current.scrollLeft+=o}else{let e=r.current.offsetHeight,a=t.scrollHeight,o=i/e*a;n.current.scrollTop+=o}c()}},onMoveEnd:()=>{s(!1)}}),b=l?{width:`${u}%`,left:`${m}%`}:{height:`${u}%`,top:`${m}%`},{buttonProps:x}=_e({orientation:i,direction:`retreat`,viewportRef:n},t),{buttonProps:te}=_e({orientation:i,direction:`advance`,viewportRef:n},t);return{thumbProps:{role:`scrollbar`,tabIndex:0,"aria-valuenow":p,"aria-valuemin":0,"aria-valuemax":d,"aria-orientation":i,"aria-busy":o,"data-active":o,style:b,...ee},trackProps:{onMouseDown:v,onMouseUp:y,"data-orientation":i,"data-active":o},advanceButtonProps:te,retreatButtonProps:x,isScrollable:f}}var V;function be(){return(be=e((()=>{V=a(),T(),ve()})))()}var H,U,W;function xe(){return(xe=e((()=>{H=a(),m(),A(),be(),k(),re(),te(),b(),U=o(),W=(0,H.forwardRef)(function(e,t){let{orientation:n,size:r=`viewport`,show:i=`auto`,reserveSpace:a=!1}=e,{viewportRef:o,state:s}=(0,H.useContext)(O),c=(0,H.useRef)(null),l=(0,H.useRef)(null),{isScrollable:u,thumbProps:d,trackProps:f,advanceButtonProps:p,retreatButtonProps:m}=ye({viewportRef:o,trackRef:l,orientation:n,size:r},s),g=n===`horizontal`,_={};r===`viewport`?_=g?{width:`${s.clientWidth}px`}:{height:`${s.clientHeight}px`}:r&&r!==`auto`&&(_=g?{width:r}:{height:r});let v=x({componentClassName:`aje-scrollarea__scrollbar`,...e,size:void 0});if(!u&&i===`auto`&&!a)return null;let y=!u&&a?{visibility:`hidden`}:{};return(0,U.jsxs)(S,{ref:t,$height:`100%`,$align:`center`,$direction:n===`horizontal`?`row`:`column`,$gap:`1`,...h(e),...v,style:{..._,...y,...v.style},children:[(0,U.jsx)(ne,{...m,icon:n===`horizontal`?`arrow_left`:`arrow_drop_up`,variant:`scrollbar`}),(0,U.jsx)(ue,{ref:l,...f,children:(0,U.jsx)(de,{ref:c,...d})}),(0,U.jsx)(ne,{...p,icon:n===`horizontal`?`arrow_right`:`arrow_drop_down`,variant:`scrollbar`})]})}),W.displayName=`ScrollArea.Bar`;try{W.displayName=`ScrollArea.Bar`,W.__docgenInfo={description:``,displayName:`ScrollArea.Bar`,filePath:`/home/runner/work/atomic-libs/atomic-libs/packages/atomic-elements/src/components/Layout/ScrollArea/components/Scrollbar.tsx`,methods:[],props:{orientation:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Layout/ScrollArea/components/Scrollbar.tsx`,name:`ScrollbarProps`}],description:`Which axis of the viewport the scrollbar controls.`,name:`orientation`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Layout/ScrollArea/components/Scrollbar.tsx`,name:`ScrollbarProps`},required:!0,tags:{},type:{name:`enum`,raw:`"horizontal" | "vertical"`,value:[{value:`"horizontal"`},{value:`"vertical"`}]}},size:{defaultValue:{value:`"viewport"`},declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Layout/ScrollArea/components/Scrollbar.tsx`,name:`ScrollbarProps`}],description:"Length of the scrollbar: `viewport` matches the viewport, `auto` sizes to\nits content, or pass a CSS length.",name:`size`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Layout/ScrollArea/components/Scrollbar.tsx`,name:`ScrollbarProps`},required:!1,tags:{default:`"viewport"`},type:{name:`SuggestStrings<"auto" | "viewport">`}},show:{defaultValue:{value:`"auto"`},declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Layout/ScrollArea/components/Scrollbar.tsx`,name:`ScrollbarProps`}],description:"`auto` hides the scrollbar when the viewport can't scroll; `always` keeps\nit visible.",name:`show`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Layout/ScrollArea/components/Scrollbar.tsx`,name:`ScrollbarProps`},required:!1,tags:{default:`"auto"`},type:{name:`enum`,raw:`"auto" | "always"`,value:[{value:`"auto"`},{value:`"always"`}]}},reserveSpace:{defaultValue:{value:`false`},declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/components/Layout/ScrollArea/components/Scrollbar.tsx`,name:`ScrollbarProps`}],description:`Keep the space of a hidden scrollbar, so the layout doesn't shift when it
appears.`,name:`reserveSpace`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/components/Layout/ScrollArea/components/Scrollbar.tsx`,name:`ScrollbarProps`},required:!1,tags:{default:`false`},type:{name:`boolean`}},className:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`}],description:``,name:`className`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`},required:!1,tags:{},type:{name:`RenderClassName<never>`}},style:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`}],description:``,name:`style`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`},required:!1,tags:{},type:{name:`RenderStyle<never>`}}},tags:{}}}catch{}})))()}var G;function Se(){return(Se=e((()=>{me(),z(),xe(),G=P,G.Viewport=R,G.Bar=W;try{G.displayName=`ScrollArea`,G.__docgenInfo={description:``,displayName:`ScrollArea`,filePath:`/home/runner/work/atomic-libs/atomic-libs/packages/atomic-elements/src/components/Layout/ScrollArea/ScrollArea.component.tsx`,methods:[],props:{className:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`}],description:``,name:`className`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`},required:!1,tags:{},type:{name:`RenderClassName<never>`}},style:{defaultValue:null,declarations:[{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`}],description:``,name:`style`,parent:{fileName:`atomic-libs/packages/atomic-elements/src/types/render.ts`,name:`RenderStyleProps`},required:!1,tags:{},type:{name:`RenderStyle<never>`}}},tags:{}}}catch{}})))()}var K,q,J,Y,X,Z,Q,$,Ce;function we(){return(we=e((()=>{Se(),re(),ie(),i(),ae(),K=o(),q={title:`Layout/ScrollArea`,component:G,subcomponents:{"ScrollArea.Viewport":G.Viewport,"ScrollArea.Bar":G.Bar},parameters:{cssprops:{scrollArea:r}},argTypes:{...oe}},J=`linear-gradient(135deg, #2a7b9b 0%, #57c785 50%, #eddd53 100%)`,Y={args:{children:[(0,K.jsxs)(S,{$direction:`row`,$width:`100%`,$height:`100%`,$gap:`1`,children:[(0,K.jsx)(G.Viewport,{style:{height:900},children:(0,K.jsx)(C,{$height:`4000px`,$width:`1000px`,$bg:J})}),(0,K.jsx)(G.Bar,{orientation:`vertical`})]},`vertical`)]}},X={args:{children:[(0,K.jsxs)(S,{$direction:`column`,$width:`100%`,$height:`100%`,$gap:`1`,children:[(0,K.jsx)(G.Viewport,{style:{width:900,height:300},children:(0,K.jsx)(C,{$width:`4000px`,$height:`100%`,$bg:J})}),(0,K.jsx)(G.Bar,{orientation:`horizontal`})]},`horizontal`)]}},Z={args:{children:[(0,K.jsxs)(S,{$direction:`column`,$width:`100%`,$height:`100%`,$gap:`1`,children:[(0,K.jsx)(G.Bar,{orientation:`horizontal`}),(0,K.jsx)(G.Viewport,{style:{width:900,height:300},children:(0,K.jsx)(C,{$width:`4000px`,$height:`100%`,$bg:J})})]},`horizontal-above`)]}},Q={args:{children:[(0,K.jsxs)(S,{$direction:`column`,$width:`100%`,$height:`100%`,$gap:`1`,children:[(0,K.jsx)(G.Viewport,{style:{width:900,height:300},children:(0,K.jsx)(C,{$width:`100%`,$height:`100%`,$bg:J})}),(0,K.jsx)(G.Bar,{orientation:`horizontal`,show:`always`})]},`always`)]}},$={args:{children:[(0,K.jsxs)(S,{$direction:`column`,$width:`100%`,$height:`100%`,$gap:`1`,children:[(0,K.jsx)(G.Viewport,{style:{width:900,height:300},children:(0,K.jsx)(C,{$width:`100%`,$height:`100%`,$bg:J})}),(0,K.jsx)(G.Bar,{orientation:`horizontal`,reserveSpace:!0})]},`reserve-space`)]}},Ce=[`Vertical`,`Horizontal`,`HorizontalAbove`,`AlwaysShowBar`,`ReserveSpace`],Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    children: [<Flex $direction="row" $width="100%" $height="100%" $gap="1" key="vertical">
        <ScrollArea.Viewport style={{
        height: 900
      }}>
          <View $height="4000px" $width="1000px" $bg={gradient} />
        </ScrollArea.Viewport>

        <ScrollArea.Bar orientation="vertical" />
      </Flex>]
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    children: [<Flex $direction="column" $width="100%" $height="100%" $gap="1" key="horizontal">
        <ScrollArea.Viewport style={{
        width: 900,
        height: 300
      }}>
          <View $width="4000px" $height="100%" $bg={gradient} />
        </ScrollArea.Viewport>

        <ScrollArea.Bar orientation="horizontal" />
      </Flex>]
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    children: [<Flex $direction="column" $width="100%" $height="100%" $gap="1" key="horizontal-above">
        <ScrollArea.Bar orientation="horizontal" />
        <ScrollArea.Viewport style={{
        width: 900,
        height: 300
      }}>
          <View $width="4000px" $height="100%" $bg={gradient} />
        </ScrollArea.Viewport>
      </Flex>]
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  args: {
    children: [<Flex $direction="column" $width="100%" $height="100%" $gap="1" key="always">
        <ScrollArea.Viewport style={{
        width: 900,
        height: 300
      }}>
          <View $width="100%" $height="100%" $bg={gradient} />
        </ScrollArea.Viewport>
        <ScrollArea.Bar orientation="horizontal" show="always" />
      </Flex>]
  }
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  args: {
    children: [<Flex $direction="column" $width="100%" $height="100%" $gap="1" key="reserve-space">
        <ScrollArea.Viewport style={{
        width: 900,
        height: 300
      }}>
          <View $width="100%" $height="100%" $bg={gradient} />
        </ScrollArea.Viewport>
        <ScrollArea.Bar orientation="horizontal" reserveSpace />
      </Flex>]
  }
}`,...$.parameters?.docs?.source}}}})))()}we();export{Q as AlwaysShowBar,X as Horizontal,Z as HorizontalAbove,$ as ReserveSpace,Y as Vertical,Ce as __namedExportsOrder,q as default};