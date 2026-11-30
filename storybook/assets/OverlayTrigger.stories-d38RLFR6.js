import{R as s,r as $,j as o}from"./iframe-Bo9xiwL-.js";import{$ as y}from"./usePress-DRtqilon.js";import{$ as w,a as T,o as k}from"./useFocusable-DgXTnOD6.js";import{d as O,$ as _}from"./useObjectRef-DiUC--kx.js";import{$ as j}from"./index-CqrU4GCL.js";import{O as N}from"./helpers-C4kCQ-u3.js";import{O as C}from"./OverlayTrigger.component-CCA4-EsB.js";import{P as v}from"./Popover.component-dBYd8C5c.js";import{B as R}from"./Button.component-C7v56exC.js";import"./preload-helper-Dp1pzeXC.js";import"./SSRProvider-eu_FXDRm.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./Collection-C9Ob6ciQ.js";import"./useOverlayTrigger-B4sB3__D.js";import"./useCloseOnScroll-D0zHaDUS.js";import"./PressResponder-CnPginHh.js";import"./Popover.context-C_Df6n0d.js";import"./Provider-CbXv9H5K.js";import"./context-BzKcE3kN.js";import"./FocusScope-BFQV0GLS.js";import"./useFocusWithin-CjccIMhh.js";import"./getScrollParent-BL0kfGii.js";import"./isScrollable-BSEN4xi5.js";import"./Modal.context-C7duHXRf.js";import"./useOverlayTriggerState-DbLpP5Tx.js";import"./useLabels-UgNW6Qir.js";import"./useLocalizedStringFormatter-BjNPL43o.js";import"./context-Bv5OJANc.js";import"./VisuallyHidden-BPl4VZ5O.js";import"./useOverlayPosition-IPm7wP3i.js";import"./ProgressCircle.component-iLrzvzYu.js";import"./filterDOMProps-CeZl_uWj.js";import"./useLabel-CFEzDy-f.js";import"./useNumberFormatter-Bv5cI3Hx.js";import"./NumberFormatter-DNR9MAW-.js";import"./useRenderProps-BnlTWYGw.js";import"./index-B_9Z6Wt9.js";import"./colors-PU9nFmCW.js";import"./useForwardedRef-guisFsbe.js";import"./BaseButton-DMq3r57k.js";import"./mixins-CHsKzAQl.js";import"./useFocusRing-aqU-DO8j.js";import"./useButton-DXLq_q2O.js";import"./useLink-B405196K.js";import"./Loading.context-9rk1PD52.js";import"./SpinnerLoader.component-DMevpmd9.js";import"./Spinner.component-Cz9Dkhn1.js";import"./Loader.component-CZAx7Zis.js";import"./Flex.component-B_mOAHkw.js";import"./layout-Dd7m2B0D.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-C4JLrpVy.js";const A=s.forwardRef(({children:i,...l},t)=>{t=O(t);let{pressProps:h}=y({...l,ref:t}),{focusableProps:x}=w(l,t),a=s.Children.only(i);$.useEffect(()=>{let r=t.current;if(!r||!(r instanceof T(r).Element)){console.error("<Pressable> child must forward its ref to a DOM element.");return}if(!k(r)){console.warn("<Pressable> child must be focusable. Please ensure the tabIndex prop is passed through.");return}if(r.localName!=="button"&&r.localName!=="input"&&r.localName!=="select"&&r.localName!=="textarea"&&r.localName!=="a"&&r.localName!=="area"&&r.localName!=="summary"){let e=r.getAttribute("role");e?e!=="application"&&e!=="button"&&e!=="checkbox"&&e!=="combobox"&&e!=="gridcell"&&e!=="link"&&e!=="menuitem"&&e!=="menuitemcheckbox"&&e!=="menuitemradio"&&e!=="option"&&e!=="radio"&&e!=="searchbox"&&e!=="separator"&&e!=="slider"&&e!=="spinbutton"&&e!=="switch"&&e!=="tab"&&e!=="textbox"&&e!=="treeitem"&&console.warn(`<Pressable> child must have an interactive ARIA role. Got "${e}".`):console.warn("<Pressable> child must have an interactive ARIA role.")}},[t]);let P=parseInt(s.version,10)<19?a.ref:a.props.ref;return s.cloneElement(a,{..._(h,x,a.props),ref:j(P,t)})});function p(i){return o.jsx(A,{...i})}try{p.displayName="Pressable",p.__docgenInfo={description:"Wraps a react element to make it respond to press events like `Button` does",displayName:"Pressable",filePath:"/home/runner/work/atomic-libs/atomic-libs/packages/atomic-elements/src/components/Overlays/OverlayTrigger/Pressable.tsx",methods:[],props:{},tags:{}}}catch{}const Ae={title:"Overlays/OverlayTrigger",component:C,parameters:{layout:"centered"},argTypes:{...N,children:{control:!1,description:"The trigger element followed by the overlay element (e.g. `Popover` or `Modal`)."},type:{control:"select",description:"The type of overlay you want to create",options:["dialog","menu","listbox","tree","grid"]}}},n={args:{children:[o.jsx(R,{children:"Open Popover"}),o.jsx(v,{children:o.jsx("div",{style:{backgroundColor:"var(--background-clr-inverted)",color:"var(--text-clr-inverted)",width:"var(--trigger-width)",fontSize:"20px"},children:"Hi There"})})]}},c={args:{children:[o.jsx(p,{children:o.jsx("button",{children:"Open Popover"})}),o.jsx(v,{children:o.jsx("div",{style:{backgroundColor:"var(--background-clr-inverted)",color:"var(--text-clr-inverted)",width:"var(--trigger-width)",fontSize:"20px"},children:"Hi There"})})]}},Ee=["Primary","CustomTriggerTarget"];var m,d,b;n.parameters={...n.parameters,docs:{...(m=n.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
