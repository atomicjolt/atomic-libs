import{R as s,r as $,j as o}from"./iframe-D0sFwd4Q.js";import{$ as y}from"./usePress-B1nXpcjU.js";import{$ as w,a as T,o as k}from"./useFocusable-ACmZm6Qh.js";import{d as O,$ as _}from"./useObjectRef-B8wPKGbw.js";import{$ as j}from"./index-CVbAdm-P.js";import{O as N}from"./helpers-DzPrqJf5.js";import{O as C}from"./OverlayTrigger.component-B5NqrguR.js";import{P as v}from"./Popover.component-Ds6x30Rc.js";import{B as R}from"./Button.component-BvKgRIaP.js";import"./preload-helper-Dp1pzeXC.js";import"./SSRProvider-BapxASXZ.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./Collection-D5sVd7gR.js";import"./useOverlayTrigger-BEtLQ8IF.js";import"./useCloseOnScroll-CCnS1fVv.js";import"./PressResponder-BgVnFaf2.js";import"./Popover.context-1YGycHug.js";import"./Provider-PDbhjlwx.js";import"./context-Eg2YFNcm.js";import"./FocusScope-BkLRj1jk.js";import"./useFocusWithin-bE1tGCOZ.js";import"./getScrollParent-BL0kfGii.js";import"./isScrollable-BSEN4xi5.js";import"./Modal.context-CICNsIuB.js";import"./useOverlayTriggerState-DjP4YNdJ.js";import"./useLabels-DkTDneLt.js";import"./useLocalizedStringFormatter-DZIVTt4G.js";import"./context-AWuOsNBq.js";import"./VisuallyHidden-BwnkY_fr.js";import"./useOverlayPosition-8rgHbqKK.js";import"./ProgressCircle.component-Cegrz8g-.js";import"./filterDOMProps-CeZl_uWj.js";import"./useLabel-BP6BYAUm.js";import"./useNumberFormatter-DNDP1Tds.js";import"./NumberFormatter-DNR9MAW-.js";import"./useRenderProps-BpXcgCx_.js";import"./index-DbsiEl6S.js";import"./colors-PU9nFmCW.js";import"./useForwardedRef-mPlgc-ts.js";import"./BaseButton--MaDCgqN.js";import"./mixins-DOXUOub5.js";import"./useFocusRing-D4iHP4dN.js";import"./useButton-DAo7xOF7.js";import"./useLink-DAmEzTMr.js";import"./Loading.context-CB0ZnGBr.js";import"./SpinnerLoader.component-CO_9HbZN.js";import"./Loader.component-BgWK-fUp.js";import"./Flex.component-qkjff6QG.js";import"./layout-Dd7m2B0D.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-C6ui6b9c.js";import"./Spinner.component-DNru7fmM.js";const A=s.forwardRef(({children:i,...l},t)=>{t=O(t);let{pressProps:h}=y({...l,ref:t}),{focusableProps:x}=w(l,t),a=s.Children.only(i);$.useEffect(()=>{let r=t.current;if(!r||!(r instanceof T(r).Element)){console.error("<Pressable> child must forward its ref to a DOM element.");return}if(!k(r)){console.warn("<Pressable> child must be focusable. Please ensure the tabIndex prop is passed through.");return}if(r.localName!=="button"&&r.localName!=="input"&&r.localName!=="select"&&r.localName!=="textarea"&&r.localName!=="a"&&r.localName!=="area"&&r.localName!=="summary"){let e=r.getAttribute("role");e?e!=="application"&&e!=="button"&&e!=="checkbox"&&e!=="combobox"&&e!=="gridcell"&&e!=="link"&&e!=="menuitem"&&e!=="menuitemcheckbox"&&e!=="menuitemradio"&&e!=="option"&&e!=="radio"&&e!=="searchbox"&&e!=="separator"&&e!=="slider"&&e!=="spinbutton"&&e!=="switch"&&e!=="tab"&&e!=="textbox"&&e!=="treeitem"&&console.warn(`<Pressable> child must have an interactive ARIA role. Got "${e}".`):console.warn("<Pressable> child must have an interactive ARIA role.")}},[t]);let P=parseInt(s.version,10)<19?a.ref:a.props.ref;return s.cloneElement(a,{..._(h,x,a.props),ref:j(P,t)})});function p(i){return o.jsx(A,{...i})}try{p.displayName="Pressable",p.__docgenInfo={description:"Wraps a react element to make it respond to press events like `Button` does",displayName:"Pressable",filePath:"/home/runner/work/atomic-libs/atomic-libs/packages/atomic-elements/src/components/Overlays/OverlayTrigger/Pressable.tsx",methods:[],props:{},tags:{}}}catch{}const Ae={title:"Overlays/OverlayTrigger",component:C,parameters:{layout:"centered"},argTypes:{...N,children:{control:!1,description:"The trigger element followed by the overlay element (e.g. `Popover` or `Modal`)."},type:{control:"select",description:"The type of overlay you want to create",options:["dialog","menu","listbox","tree","grid"]}}},n={args:{children:[o.jsx(R,{children:"Open Popover"}),o.jsx(v,{children:o.jsx("div",{style:{backgroundColor:"var(--background-clr-inverted)",color:"var(--text-clr-inverted)",width:"var(--trigger-width)",fontSize:"20px"},children:"Hi There"})})]}},c={args:{children:[o.jsx(p,{children:o.jsx("button",{children:"Open Popover"})}),o.jsx(v,{children:o.jsx("div",{style:{backgroundColor:"var(--background-clr-inverted)",color:"var(--text-clr-inverted)",width:"var(--trigger-width)",fontSize:"20px"},children:"Hi There"})})]}},Ee=["Primary","CustomTriggerTarget"];var m,d,b;n.parameters={...n.parameters,docs:{...(m=n.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    children: [<Button>Open Popover</Button>, <Popover>
        <div style={{
        backgroundColor: "var(--background-clr-inverted)",
        color: "var(--text-clr-inverted)",
        width: "var(--trigger-width)",
        fontSize: "20px"
      }}>
          Hi There
        </div>
      </Popover>]
  }
}`,...(b=(d=n.parameters)==null?void 0:d.docs)==null?void 0:b.source}}};var f,u,g;c.parameters={...c.parameters,docs:{...(f=c.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    children: [<Pressable>
        <button>Open Popover</button>
      </Pressable>, <Popover>
        <div style={{
        backgroundColor: "var(--background-clr-inverted)",
        color: "var(--text-clr-inverted)",
        width: "var(--trigger-width)",
        fontSize: "20px"
      }}>
          Hi There
        </div>
      </Popover>]
  }
}`,...(g=(u=c.parameters)==null?void 0:u.docs)==null?void 0:g.source}}};export{c as CustomTriggerTarget,n as Primary,Ee as __namedExportsOrder,Ae as default};
