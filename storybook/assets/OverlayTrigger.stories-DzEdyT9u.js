import{R as s,r as $,j as o}from"./iframe-H3WVD6uk.js";import{$ as y}from"./usePress-Gn_2lxD0.js";import{$ as w,a as T,o as k}from"./useFocusable-vH-qHYxm.js";import{d as O,$ as _}from"./useObjectRef-C_VEXxQR.js";import{$ as j}from"./index-Dap4XM0T.js";import{P as v}from"./Popover.component-DgoShaNq.js";import{O as N}from"./helpers-BnupucT2.js";import{O as C}from"./OverlayTrigger.component-Ci_q8cKK.js";import{B as R}from"./Button.component-BjqYmABa.js";import"./preload-helper-Dp1pzeXC.js";import"./SSRProvider-DZakr_Zq.js";import"./useLabels-B68y2Hj4.js";import"./useLocalizedStringFormatter-B0UkXcY0.js";import"./context-BymdHnw9.js";import"./VisuallyHidden-DYze_nox.js";import"./useFocusWithin-Cvc683vt.js";import"./context-CFUJpGld.js";import"./FocusScope-L8L6V_iq.js";import"./getScrollParent-BL0kfGii.js";import"./isScrollable-BSEN4xi5.js";import"./useOverlayPosition-C2tfr0EJ.js";import"./ProgressCircle.component-C9P0AMBa.js";import"./filterDOMProps-CeZl_uWj.js";import"./useLabel-B6TEX3Sp.js";import"./useNumberFormatter-XNnQxqDM.js";import"./NumberFormatter-DNR9MAW-.js";import"./useRenderProps-J9pgnvEn.js";import"./index-DrtVBOQt.js";import"./colors-PU9nFmCW.js";import"./useCloseOnScroll-DqtFUCCp.js";import"./useOverlayTriggerState-DaTPCLMQ.js";import"./PressResponder-BcMJkbMc.js";import"./Collection-LmDBjkX8.js";import"./useForwardedRef-UcVcjXeL.js";import"./Popover.context-CDDrEYwu.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./useOverlayTrigger-Bn9uOuJK.js";import"./Provider-B7XdVQ13.js";import"./Modal.context-BPO9yBSX.js";import"./BaseButton-EUXC5BjT.js";import"./mixins-RfobH_1r.js";import"./useFocusRing-BgNVHkNx.js";import"./useButton-BpPo_shQ.js";import"./useLink-BV-bbI6Z.js";import"./Loading.context-DKyRGiaj.js";import"./SpinnerLoader.component-BbmRvW88.js";import"./Spinner.component-CJMb-skB.js";import"./Loader.component-BWDQYNrM.js";import"./Flex.component-DlCLhnK-.js";import"./layout-Dd7m2B0D.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-BNmLSqDt.js";const A=s.forwardRef(({children:i,...l},t)=>{t=O(t);let{pressProps:h}=y({...l,ref:t}),{focusableProps:x}=w(l,t),a=s.Children.only(i);$.useEffect(()=>{let r=t.current;if(!r||!(r instanceof T(r).Element)){console.error("<Pressable> child must forward its ref to a DOM element.");return}if(!k(r)){console.warn("<Pressable> child must be focusable. Please ensure the tabIndex prop is passed through.");return}if(r.localName!=="button"&&r.localName!=="input"&&r.localName!=="select"&&r.localName!=="textarea"&&r.localName!=="a"&&r.localName!=="area"&&r.localName!=="summary"){let e=r.getAttribute("role");e?e!=="application"&&e!=="button"&&e!=="checkbox"&&e!=="combobox"&&e!=="gridcell"&&e!=="link"&&e!=="menuitem"&&e!=="menuitemcheckbox"&&e!=="menuitemradio"&&e!=="option"&&e!=="radio"&&e!=="searchbox"&&e!=="separator"&&e!=="slider"&&e!=="spinbutton"&&e!=="switch"&&e!=="tab"&&e!=="textbox"&&e!=="treeitem"&&console.warn(`<Pressable> child must have an interactive ARIA role. Got "${e}".`):console.warn("<Pressable> child must have an interactive ARIA role.")}},[t]);let P=parseInt(s.version,10)<19?a.ref:a.props.ref;return s.cloneElement(a,{..._(h,x,a.props),ref:j(P,t)})});function p(i){return o.jsx(A,{...i})}try{p.displayName="Pressable",p.__docgenInfo={description:"Wraps a react element to make it respond to press events like `Button` does",displayName:"Pressable",filePath:"/home/runner/work/atomic-libs/atomic-libs/packages/atomic-elements/src/components/Overlays/OverlayTrigger/Pressable.tsx",methods:[],props:{},tags:{}}}catch{}const Ae={title:"Overlays/OverlayTrigger",component:C,parameters:{layout:"centered"},argTypes:{...N,children:{control:!1,description:"The trigger element followed by the overlay element (e.g. `Popover` or `Modal`)."},type:{control:"select",description:"The type of overlay you want to create",options:["dialog","menu","listbox","tree","grid"]}}},n={args:{children:[o.jsx(R,{children:"Open Popover"}),o.jsx(v,{children:o.jsx("div",{style:{backgroundColor:"var(--background-clr-inverted)",color:"var(--text-clr-inverted)",width:"var(--trigger-width)",fontSize:"20px"},children:"Hi There"})})]}},c={args:{children:[o.jsx(p,{children:o.jsx("button",{children:"Open Popover"})}),o.jsx(v,{children:o.jsx("div",{style:{backgroundColor:"var(--background-clr-inverted)",color:"var(--text-clr-inverted)",width:"var(--trigger-width)",fontSize:"20px"},children:"Hi There"})})]}},Ee=["Primary","CustomTriggerTarget"];var m,d,b;n.parameters={...n.parameters,docs:{...(m=n.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
