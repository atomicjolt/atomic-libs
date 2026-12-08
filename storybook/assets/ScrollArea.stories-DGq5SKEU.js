import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Ct as t,M as n,S as r,X as i,Y as a,n as o,r as s,zt as c}from"./iframe-ByPTNf3W.js";import{d as l,u}from"./useObjectRef-BWqxJfWJ.js";import{i as d,n as f,r as p,s as m,t as h}from"./utils-BZ-2-3Hv.js";import{n as g,t as _}from"./filterDOMProps-PICRmxyX.js";import{a as v,d as y,o as b,s as ee,u as te}from"./usePress-D_fg5ASv.js";import{n as x,r as S}from"./useRenderProps-BrVrUkVP.js";import{n as ne,t as re}from"./IconButton.component-Cukiehoo.js";import{n as C,t as w}from"./Flex.component-DUWR2RPs.js";import{n as ie,t as T}from"./View.component-I3b4AwHK.js";import{C as ae,v as oe}from"./helpers-tmyCuEzF.js";function se(e){let{onMoveStart:t,onMove:n,onMoveEnd:r}=e,i=(0,E.useRef)({didMove:!1,lastPosition:null,id:null}),{addGlobalListener:a,removeGlobalListener:o}=te(),s=u((e,r,a,o)=>{(a!==0||o!==0)&&(i.current.didMove||(i.current.didMove=!0,t?.({type:`movestart`,pointerType:r,shiftKey:e.shiftKey,metaKey:e.metaKey,ctrlKey:e.ctrlKey,altKey:e.altKey})),n?.({type:`move`,pointerType:r,deltaX:a,deltaY:o,shiftKey:e.shiftKey,metaKey:e.metaKey,ctrlKey:e.ctrlKey,altKey:e.altKey}))}),c=u((e,t)=>{b(),i.current.didMove&&r?.({type:`moveend`,pointerType:t,shiftKey:e.shiftKey,metaKey:e.metaKey,ctrlKey:e.ctrlKey,altKey:e.altKey})});return{moveProps:(0,E.useMemo)(()=>{let e={},t=()=>{v(),i.current.didMove=!1};if(typeof PointerEvent>`u`){let n=e=>{e.button===0&&(s(e,`mouse`,e.pageX-(i.current.lastPosition?.pageX??0),e.pageY-(i.current.lastPosition?.pageY??0)),i.current.lastPosition={pageX:e.pageX,pageY:e.pageY})},r=e=>{e.button===0&&(c(e,`mouse`),o(window,`mousemove`,n,!1),o(window,`mouseup`,r,!1))};e.onMouseDown=e=>{e.button===0&&(t(),e.stopPropagation(),e.preventDefault(),i.current.lastPosition={pageX:e.pageX,pageY:e.pageY},a(window,`mousemove`,n,!1),a(window,`mouseup`,r,!1))};let l=e=>{let t=[...e.changedTouches].findIndex(({identifier:e})=>e===i.current.id);if(t>=0){let{pageX:n,pageY:r}=e.changedTouches[t];s(e,`touch`,n-(i.current.lastPosition?.pageX??0),r-(i.current.lastPosition?.pageY??0)),i.current.lastPosition={pageX:n,pageY:r}}},u=e=>{[...e.changedTouches].findIndex(({identifier:e})=>e===i.current.id)>=0&&(c(e,`touch`),i.current.id=null,o(window,`touchmove`,l),o(window,`touchend`,u),o(window,`touchcancel`,u))};e.onTouchStart=e=>{if(e.changedTouches.length===0||i.current.id!=null)return;let{pageX:n,pageY:r,identifier:o}=e.changedTouches[0];t(),e.stopPropagation(),e.preventDefault(),i.current.lastPosition={pageX:n,pageY:r},i.current.id=o,a(window,`touchmove`,l,!1),a(window,`touchend`,u,!1),a(window,`touchcancel`,u,!1)}}else{let n=e=>{if(e.pointerId===i.current.id){let t=e.pointerType||`mouse`;s(e,t,e.pageX-(i.current.lastPosition?.pageX??0),e.pageY-(i.current.lastPosition?.pageY??0)),i.current.lastPosition={pageX:e.pageX,pageY:e.pageY}}},r=e=>{if(e.pointerId===i.current.id){let t=e.pointerType||`mouse`;c(e,t),i.current.id=null,o(window,`pointermove`,n,!1),o(window,`pointerup`,r,!1),o(window,`pointercancel`,r,!1)}};e.onPointerDown=e=>{e.button===0&&i.current.id==null&&(t(),e.stopPropagation(),e.preventDefault(),i.current.lastPosition={pageX:e.pageX,pageY:e.pageY},i.current.id=e.pointerId,a(window,`pointermove`,n,!1),a(window,`pointerup`,r,!1),a(window,`pointercancel`,r,!1))}}let n=(e,n,r)=>{t(),s(e,`keyboard`,n,r),c(e,`keyboard`)};return e.onKeyDown=e=>{switch(e.key){case`Left`:case`ArrowLeft`:e.preventDefault(),e.stopPropagation(),n(e,-1,0);break;case`Right`:case`ArrowRight`:e.preventDefault(),e.stopPropagation(),n(e,1,0);break;case`Up`:case`ArrowUp`:e.preventDefault(),e.stopPropagation(),n(e,0,-1);break;case`Down`:case`ArrowDown`:e.preventDefault(),e.stopPropagation(),n(e,0,1)}},e},[i,a,o,s,c])}}var E;function D(){return(D=e((()=>{ee(),E=c(),y(),l()})))()}var ce,le,O;function k(){return(k=e((()=>{f(),ce=c(),le=h(),O=(0,ce.createContext)(null)})))()}var ue,de,fe,pe;function A(){return(A=e((()=>{i(),ue=a.div`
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
`,de=a.div`
  overflow: auto;

  /* Firefox */
  scrollbar-width: none;

  /* WebKit browsers */
  &::-webkit-scrollbar {
    display: none;
  }
`,fe=a.div`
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
`,pe=a.div`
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
`})))()}function me(){let[e,t]=(0,j.useState)({scrollLeft:0,scrollTop:0,scrollWidth:0,scrollHeight:0,clientWidth:0,clientHeight:0}),n=(0,j.useCallback)(e=>{t({scrollLeft:e.scrollLeft,scrollTop:e.scrollTop,scrollWidth:e.scrollWidth,scrollHeight:e.scrollHeight,clientWidth:e.clientWidth,clientHeight:e.clientHeight})},[]);return(0,j.useMemo)(()=>({...e,setFromElement:n,set:t}),[e,n])}var j;function he(){return(he=e((()=>{j=c()})))()}var M,N,P;function F(){return(F=e((()=>{M=c(),p(),x(),k(),A(),he(),N=t(),P=(0,M.forwardRef)(function(e,t){[e,t]=d(le,e,t);let{className:n,style:r,children:i,...a}=e,o=(0,M.useRef)(null),s=S({componentClassName:`aje-scrollarea`,style:r,className:n,children:i}),c=me();return(0,N.jsx)(O.Provider,{value:{state:c,viewportRef:o},children:(0,N.jsx)(ue,{ref:t,...s,...a,children:s.children})})}),P.displayName=`ScrollArea`})))()}function ge(e,t){let{viewportRef:n,children:r}=e,i=(0,I.useCallback)(()=>{if(n.current){let e=n.current;t.setFromElement(e)}},[]);return(0,I.useLayoutEffect)(()=>{i();let e=n.current;if(!e)return;let t=new ResizeObserver(()=>{i()});return t.observe(e),()=>{t.disconnect()}},[i,r]),{scrollAreaProps:{onScroll:i}}}var I;function L(){return(L=e((()=>{I=c()})))()}var R,_e,z;function ve(){return(ve=e((()=>{R=c(),g(),x(),A(),k(),L(),_e=t(),z=(0,R.forwardRef)(function(e,t){let{viewportRef:n,state:r}=(0,R.useContext)(O),i=m(n,t),a=S({componentClassName:`aje-scrollarea__viewport`,...e}),{scrollAreaProps:o}=ge({viewportRef:n,children:a.children},r);return(0,_e.jsx)(de,{ref:i,..._(e),...a,...o,children:a.children})}),z.displayName=`ScrollArea.Viewport`})))()}function ye(e,t){let{orientation:n,direction:r,viewportRef:i,baseScrollAmount:a=20,maxSpeedMultiplier:o=5,accelerationDelay:s=150,accelerationRate:c=.5}=e,l=(0,B.useRef)(null),u=(0,B.useRef)(1),d=(0,B.useRef)(null),f=n===`horizontal`,p=r===`advance`,m=(0,B.useCallback)(()=>{l.current&&=(clearInterval(l.current),null),d.current&&=(clearInterval(d.current),null),u.current=1},[]),h=(0,B.useCallback)(()=>{if(i.current){let e=i.current;t.setFromElement(e)}},[i,t]),g=(0,B.useCallback)(()=>{if(!i.current)return;m();let e=()=>{if(!i.current)return;let e=a*u.current,t=p?e:-e;f?i.current.scrollLeft+=t:i.current.scrollTop+=t,h()};e(),l.current=setInterval(e,50),setTimeout(()=>{d.current=setInterval(()=>{u.current<o&&(u.current+=c)},100)},s)},[i,f,p,h,m,a,o,s,c]),_=(0,B.useCallback)(()=>{g()},[g]),v=(0,B.useCallback)(()=>{m()},[m]);return{buttonProps:{onPress:(0,B.useCallback)(()=>{if(!i.current)return;let e=a,t=p?e:-e;f?i.current.scrollLeft+=t:i.current.scrollTop+=t,h()},[i,f,p,h,a]),onPressStart:_,onPressEnd:v,"aria-label":`Scroll ${r} ${n}ly`}}}var B;function be(){return(be=e((()=>{B=c()})))()}function xe(e,t){let{viewportRef:n,trackRef:r,orientation:i,size:a}=e,[o,s]=(0,V.useState)(!1),c=(0,V.useCallback)(()=>{if(n.current){let e=n.current;t.setFromElement(e)}},[]),l=i===`horizontal`,u=l?t.clientWidth>0?Math.max(t.clientWidth/t.scrollWidth*100,10):100:t.clientHeight>0?Math.max(t.clientHeight/t.scrollHeight*100,10):100,d=l?t.scrollWidth-t.clientWidth:t.scrollHeight-t.clientHeight,f=d>0,p=l?t.scrollLeft:t.scrollTop,m=d>0?p/d*(100-u):0,h=(0,V.useRef)(null),g=(0,V.useRef)(null),_=(0,V.useCallback)(()=>{h.current&&=(clearInterval(h.current),null),g.current=null,s(!1)},[]),v=(0,V.useCallback)(e=>{if(!n.current||!r.current)return;s(!0),h.current&&=(clearInterval(h.current),null);let t=r.current.getBoundingClientRect(),i;if(l){let n=e.clientX-t.left,r=t.width,a=u/100*r,o=n-a/2;i=Math.max(0,Math.min(1,o/(r-a)))*d}else{let n=e.clientY-t.top,r=t.height,a=u/100*r,o=n-a/2;i=Math.max(0,Math.min(1,o/(r-a)))*d}g.current=i,h.current=setInterval(()=>{if(!n.current||g.current===null)return;let e=l?n.current.scrollLeft:n.current.scrollTop,t=g.current-e;if(Math.abs(t)<1){h.current&&=(clearInterval(h.current),null),g.current=null;return}let r=t*.15;l?n.current.scrollLeft+=r:n.current.scrollTop+=r,c()},16)},[l,u,d,n,r,c]),y=(0,V.useCallback)(()=>{_()},[_]),{moveProps:b}=se({onMoveStart:()=>{s(!0)},onMove:e=>{let i=l?e.deltaX:e.deltaY;if(n.current&&r.current){if(l){let e=r.current.offsetWidth,a=t.scrollWidth,o=i/e*a;n.current.scrollLeft+=o}else{let e=r.current.offsetHeight,a=t.scrollHeight,o=i/e*a;n.current.scrollTop+=o}c()}},onMoveEnd:()=>{s(!1)}}),ee=l?{width:`${u}%`,left:`${m}%`}:{height:`${u}%`,top:`${m}%`},{buttonProps:te}=ye({orientation:i,direction:`retreat`,viewportRef:n},t),{buttonProps:x}=ye({orientation:i,direction:`advance`,viewportRef:n},t);return{thumbProps:{role:`scrollbar`,tabIndex:0,"aria-valuenow":p,"aria-valuemin":0,"aria-valuemax":d,"aria-orientation":i,"aria-busy":o,"data-active":o,style:ee,...b},trackProps:{onMouseDown:v,onMouseUp:y,"data-orientation":i,"data-active":o},advanceButtonProps:x,retreatButtonProps:te,isScrollable:f}}var V;function Se(){return(Se=e((()=>{V=c(),D(),be()})))()}var H,U,W;function Ce(){return(Ce=e((()=>{H=c(),g(),A(),Se(),k(),C(),ne(),x(),U=t(),W=(0,H.forwardRef)(function(e,t){let{orientation:n,size:r=`viewport`,show:i=`auto`,reserveSpace:a=!1}=e,{viewportRef:o,state:s}=(0,H.useContext)(O),c=(0,H.useRef)(null),l=(0,H.useRef)(null),{isScrollable:u,thumbProps:d,trackProps:f,advanceButtonProps:p,retreatButtonProps:m}=xe({viewportRef:o,trackRef:l,orientation:n,size:r},s),h=n===`horizontal`,g={};r===`viewport`?g=h?{width:`${s.clientWidth}px`}:{height:`${s.clientHeight}px`}:r&&r!==`auto`&&(g=h?{width:r}:{height:r});let v=S({componentClassName:`aje-scrollarea__scrollbar`,...e,size:void 0});if(!u&&i===`auto`&&!a)return null;let y=!u&&a?{visibility:`hidden`}:{};return(0,U.jsxs)(w,{ref:t,$height:`100%`,$align:`center`,$direction:n===`horizontal`?`row`:`column`,$gap:`1`,..._(e),...v,style:{...g,...y,...v.style},children:[(0,U.jsx)(re,{...m,icon:n===`horizontal`?`arrow_left`:`arrow_drop_up`,variant:`scrollbar`}),(0,U.jsx)(fe,{ref:l,...f,children:(0,U.jsx)(pe,{ref:c,...d})}),(0,U.jsx)(re,{...p,icon:n===`horizontal`?`arrow_right`:`arrow_drop_down`,variant:`scrollbar`})]})}),W.displayName=`ScrollArea.Bar`})))()}var G;function we(){return(we=e((()=>{F(),ve(),Ce(),G=P,G.Viewport=z,G.Bar=W})))()}var K,q,J,Y,X,Z,Q,$,Te;function Ee(){return(Ee=e((()=>{o(),we(),C(),ie(),r(),ae(),K=t(),q=s.meta({title:`Layout/ScrollArea`,component:G,subcomponents:{"ScrollArea.Viewport":G.Viewport,"ScrollArea.Bar":G.Bar},parameters:{cssprops:{scrollArea:n}},argTypes:{...oe}}),J=`linear-gradient(135deg, #2a7b9b 0%, #57c785 50%, #eddd53 100%)`,Y=q.story({render:e=>(0,K.jsx)(G,{...e,children:(0,K.jsxs)(w,{$direction:`row`,$width:`100%`,$height:`100%`,$gap:`1`,children:[(0,K.jsx)(G.Viewport,{style:{height:900},children:(0,K.jsx)(T,{$height:`4000px`,$width:`1000px`,$bg:J})}),(0,K.jsx)(G.Bar,{orientation:`vertical`})]})})}),X=q.story({render:e=>(0,K.jsx)(G,{...e,children:(0,K.jsxs)(w,{$direction:`column`,$width:`100%`,$height:`100%`,$gap:`1`,children:[(0,K.jsx)(G.Viewport,{style:{width:900,height:300},children:(0,K.jsx)(T,{$width:`4000px`,$height:`100%`,$bg:J})}),(0,K.jsx)(G.Bar,{orientation:`horizontal`})]})})}),Z=q.story({render:e=>(0,K.jsx)(G,{...e,children:(0,K.jsxs)(w,{$direction:`column`,$width:`100%`,$height:`100%`,$gap:`1`,children:[(0,K.jsx)(G.Bar,{orientation:`horizontal`}),(0,K.jsx)(G.Viewport,{style:{width:900,height:300},children:(0,K.jsx)(T,{$width:`4000px`,$height:`100%`,$bg:J})})]})})}),Q=q.story({render:e=>(0,K.jsx)(G,{...e,children:(0,K.jsxs)(w,{$direction:`column`,$width:`100%`,$height:`100%`,$gap:`1`,children:[(0,K.jsx)(G.Viewport,{style:{width:900,height:300},children:(0,K.jsx)(T,{$width:`100%`,$height:`100%`,$bg:J})}),(0,K.jsx)(G.Bar,{orientation:`horizontal`,show:`always`})]})})}),$=q.story({render:e=>(0,K.jsx)(G,{...e,children:(0,K.jsxs)(w,{$direction:`column`,$width:`100%`,$height:`100%`,$gap:`1`,children:[(0,K.jsx)(G.Viewport,{style:{width:900,height:300},children:(0,K.jsx)(T,{$width:`100%`,$height:`100%`,$bg:J})}),(0,K.jsx)(G.Bar,{orientation:`horizontal`,reserveSpace:!0})]})})}),Te=[`Vertical`,`Horizontal`,`HorizontalAbove`,`AlwaysShowBar`,`ReserveSpace`],Y.input.parameters={...Y.input.parameters,docs:{...Y.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <ScrollArea {...args}>
      <Flex $direction="row" $width="100%" $height="100%" $gap="1">
        <ScrollArea.Viewport style={{ height: 900 }}>
          <View $height="4000px" $width="1000px" $bg={gradient} />
        </ScrollArea.Viewport>

        <ScrollArea.Bar orientation="vertical" />
      </Flex>
    </ScrollArea>
  ),
})`,...Y.input.parameters?.docs?.source}}},X.input.parameters={...X.input.parameters,docs:{...X.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <ScrollArea {...args}>
      <Flex $direction="column" $width="100%" $height="100%" $gap="1">
        <ScrollArea.Viewport style={{ width: 900, height: 300 }}>
          <View $width="4000px" $height="100%" $bg={gradient} />
        </ScrollArea.Viewport>

        <ScrollArea.Bar orientation="horizontal" />
      </Flex>
    </ScrollArea>
  ),
})`,...X.input.parameters?.docs?.source}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <ScrollArea {...args}>
      <Flex $direction="column" $width="100%" $height="100%" $gap="1">
        <ScrollArea.Bar orientation="horizontal" />
        <ScrollArea.Viewport style={{ width: 900, height: 300 }}>
          <View $width="4000px" $height="100%" $bg={gradient} />
        </ScrollArea.Viewport>
      </Flex>
    </ScrollArea>
  ),
})`,...Z.input.parameters?.docs?.source}}},Q.input.parameters={...Q.input.parameters,docs:{...Q.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <ScrollArea {...args}>
      <Flex $direction="column" $width="100%" $height="100%" $gap="1">
        <ScrollArea.Viewport style={{ width: 900, height: 300 }}>
          <View $width="100%" $height="100%" $bg={gradient} />
        </ScrollArea.Viewport>
        <ScrollArea.Bar orientation="horizontal" show="always" />
      </Flex>
    </ScrollArea>
  ),
})`,...Q.input.parameters?.docs?.source}}},$.input.parameters={...$.input.parameters,docs:{...$.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <ScrollArea {...args}>
      <Flex $direction="column" $width="100%" $height="100%" $gap="1">
        <ScrollArea.Viewport style={{ width: 900, height: 300 }}>
          <View $width="100%" $height="100%" $bg={gradient} />
        </ScrollArea.Viewport>
        <ScrollArea.Bar orientation="horizontal" reserveSpace />
      </Flex>
    </ScrollArea>
  ),
})`,...$.input.parameters?.docs?.source}}}})))()}Ee();export{Q as AlwaysShowBar,X as Horizontal,Z as HorizontalAbove,$ as ReserveSpace,Y as Vertical,Te as __namedExportsOrder};