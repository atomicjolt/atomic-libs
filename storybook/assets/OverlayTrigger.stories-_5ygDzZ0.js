import{R as s,r as $,j as o}from"./iframe-ec9B4GQv.js";import{$ as y}from"./usePress-CYHIjFyA.js";import{$ as w,a as T,o as k}from"./useFocusable-kqOf9hCg.js";import{d as O,$ as _}from"./useObjectRef-BWKPmz46.js";import{$ as j}from"./index-BF9GtI8q.js";import{O as N}from"./helpers-Bkjsamof.js";import{O as C}from"./OverlayTrigger.component-BZdC2Hsl.js";import{P as v}from"./Popover.component-DJ-62m9l.js";import{B as R}from"./Button.component-Cdg_qgdT.js";import"./preload-helper-Dp1pzeXC.js";import"./SSRProvider-DOF0XmQ2.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./Collection-DBNPPRSX.js";import"./useOverlayTrigger-DG8e4tWX.js";import"./useCloseOnScroll-SHTsNr90.js";import"./PressResponder-C9GUF_1_.js";import"./Popover.context-CjU2XTDl.js";import"./Provider-C7jzY-D7.js";import"./context-WCM19A6C.js";import"./FocusScope-B5l8jgnF.js";import"./useFocusWithin-Clk-oMPR.js";import"./getScrollParent-BL0kfGii.js";import"./isScrollable-BSEN4xi5.js";import"./Modal.context-BsrBKSwX.js";import"./useOverlayTriggerState-NBZLcmc8.js";import"./useLabels-BYAFS1HK.js";import"./useLocalizedStringFormatter-mjH2n0Qf.js";import"./context-DbTLF7vv.js";import"./VisuallyHidden-BP0Tj2h0.js";import"./useOverlayPosition-CD5zFVF8.js";import"./ProgressCircle.component-BnzjFWTs.js";import"./filterDOMProps-CeZl_uWj.js";import"./useLabel-CwEQBRol.js";import"./useNumberFormatter-Co6uPhD7.js";import"./NumberFormatter-DNR9MAW-.js";import"./useRenderProps-Bc8VOaF3.js";import"./index-CBjKvOJ2.js";import"./colors-PU9nFmCW.js";import"./useForwardedRef-PBrrOCZg.js";import"./BaseButton-CfIOhegq.js";import"./mixins-hFhjTf_P.js";import"./useFocusRing-CNWKjXiJ.js";import"./useButton-Ogjlf_JQ.js";import"./useLink-BBvlQ6Mc.js";import"./Loading.context-DmqOMZp-.js";import"./SpinnerLoader.component-B9WfDeUf.js";import"./Loader.component-DEgh0XB8.js";import"./Flex.component-oSndixDD.js";import"./layout-Dd7m2B0D.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-D-ZhrqG3.js";import"./Spinner.component-Bl7NhJPV.js";const A=s.forwardRef(({children:i,...l},t)=>{t=O(t);let{pressProps:h}=y({...l,ref:t}),{focusableProps:x}=w(l,t),a=s.Children.only(i);$.useEffect(()=>{let r=t.current;if(!r||!(r instanceof T(r).Element)){console.error("<Pressable> child must forward its ref to a DOM element.");return}if(!k(r)){console.warn("<Pressable> child must be focusable. Please ensure the tabIndex prop is passed through.");return}if(r.localName!=="button"&&r.localName!=="input"&&r.localName!=="select"&&r.localName!=="textarea"&&r.localName!=="a"&&r.localName!=="area"&&r.localName!=="summary"){let e=r.getAttribute("role");e?e!=="application"&&e!=="button"&&e!=="checkbox"&&e!=="combobox"&&e!=="gridcell"&&e!=="link"&&e!=="menuitem"&&e!=="menuitemcheckbox"&&e!=="menuitemradio"&&e!=="option"&&e!=="radio"&&e!=="searchbox"&&e!=="separator"&&e!=="slider"&&e!=="spinbutton"&&e!=="switch"&&e!=="tab"&&e!=="textbox"&&e!=="treeitem"&&console.warn(`<Pressable> child must have an interactive ARIA role. Got "${e}".`):console.warn("<Pressable> child must have an interactive ARIA role.")}},[t]);let P=parseInt(s.version,10)<19?a.ref:a.props.ref;return s.cloneElement(a,{..._(h,x,a.props),ref:j(P,t)})});function p(i){return o.jsx(A,{...i})}try{p.displayName="Pressable",p.__docgenInfo={description:"Wraps a react element to make it respond to press events like `Button` does",displayName:"Pressable",filePath:"/home/runner/work/atomic-libs/atomic-libs/packages/atomic-elements/src/components/Overlays/OverlayTrigger/Pressable.tsx",methods:[],props:{},tags:{}}}catch{}const Ae={title:"Overlays/OverlayTrigger",component:C,parameters:{layout:"centered"},argTypes:{...N,children:{control:!1,description:"The trigger element followed by the overlay element (e.g. `Popover` or `Modal`)."},type:{control:"select",description:"The type of overlay you want to create",options:["dialog","menu","listbox","tree","grid"]}}},n={args:{children:[o.jsx(R,{children:"Open Popover"}),o.jsx(v,{children:o.jsx("div",{style:{backgroundColor:"var(--background-clr-inverted)",color:"var(--text-clr-inverted)",width:"var(--trigger-width)",fontSize:"20px"},children:"Hi There"})})]}},c={args:{children:[o.jsx(p,{children:o.jsx("button",{children:"Open Popover"})}),o.jsx(v,{children:o.jsx("div",{style:{backgroundColor:"var(--background-clr-inverted)",color:"var(--text-clr-inverted)",width:"var(--trigger-width)",fontSize:"20px"},children:"Hi There"})})]}},Ee=["Primary","CustomTriggerTarget"];var m,d,b;n.parameters={...n.parameters,docs:{...(m=n.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
