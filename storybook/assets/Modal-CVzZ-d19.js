import{u as r,j as o,M as s,T as a,D as p,P as l,C as d,m as i}from"./iframe-H3WVD6uk.js";import{M as m,W as h,P as c,C as x,a as u}from"./Modal.stories-Cm9nv0j5.js";import"./preload-helper-Dp1pzeXC.js";import"./IconButton.component-2GZSRuYC.js";import"./MaterialIcon.component-Da9oeCz-.js";import"./useRenderProps-J9pgnvEn.js";import"./index-DrtVBOQt.js";import"./Icons.styles-D3IN7Y91.js";import"./useObjectRef-C_VEXxQR.js";import"./SSRProvider-DZakr_Zq.js";import"./filterDOMProps-CeZl_uWj.js";import"./useFocusable-vH-qHYxm.js";import"./BaseButton-EUXC5BjT.js";import"./mixins-RfobH_1r.js";import"./index-Dap4XM0T.js";import"./useFocusRing-BgNVHkNx.js";import"./useFocusWithin-Cvc683vt.js";import"./usePress-Gn_2lxD0.js";import"./useButton-BpPo_shQ.js";import"./useLink-BV-bbI6Z.js";import"./Loading.context-DKyRGiaj.js";import"./SpinnerLoader.component-BbmRvW88.js";import"./Spinner.component-CJMb-skB.js";import"./ProgressCircle.component-C9P0AMBa.js";import"./useLabel-B6TEX3Sp.js";import"./useLabels-B68y2Hj4.js";import"./useNumberFormatter-XNnQxqDM.js";import"./context-BymdHnw9.js";import"./NumberFormatter-DNR9MAW-.js";import"./colors-PU9nFmCW.js";import"./Loader.component-BWDQYNrM.js";import"./Flex.component-DlCLhnK-.js";import"./layout-Dd7m2B0D.js";import"./spacing-Bd-CIscW.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-BNmLSqDt.js";import"./helpers-BnupucT2.js";import"./scale-CqCDTNu0.js";import"./Collection-LmDBjkX8.js";import"./Modal.component-DKjfMoYg.js";import"./context-CFUJpGld.js";import"./FocusScope-L8L6V_iq.js";import"./getScrollParent-BL0kfGii.js";import"./isScrollable-BSEN4xi5.js";import"./useOverlayTriggerState-DaTPCLMQ.js";import"./PressResponder-BcMJkbMc.js";import"./Modal.context-BPO9yBSX.js";import"./Heading.component-CTF4Dje5.js";import"./typography-DqSTiArL.js";import"./View.component-1oyuQVyO.js";import"./Text.component-BnPOvsud.js";import"./Button.component-BjqYmABa.js";import"./OverlayTrigger.component-Ci_q8cKK.js";import"./useOverlayTrigger-Bn9uOuJK.js";import"./useCloseOnScroll-DqtFUCCp.js";import"./Popover.context-CDDrEYwu.js";import"./Provider-B7XdVQ13.js";function n(e){const t={a:"a",blockquote:"blockquote",code:"code",h2:"h2",li:"li",p:"p",ul:"ul",...r(),...e.components};return o.jsxs(o.Fragment,{children:[o.jsx(s,{of:m}),`
`,o.jsx(a,{}),`
`,o.jsx(t.p,{children:"Modals are used to display content on top of other content. They are often used to display alerts, notifications, or to prompt users to take an action."}),`
`,o.jsxs(t.blockquote,{children:[`
`,o.jsx(t.p,{children:"NOTE: The controls in this page are not working currently. Go to a specific story to see the controls in action."}),`
`]}),`
`,o.jsx(p,{}),`
`,o.jsx(l,{}),`
`,o.jsx(d,{}),`
`,o.jsx(t.h2,{id:"composing-modals",children:"Composing Modals"}),`
`,o.jsxs(t.p,{children:[`The presentation of Modals is meant to be composable. Elements provides a set of utility components to help you build your own Modals such as
`,o.jsx(t.code,{children:"Modal.Header"}),", ",o.jsx(t.code,{children:"Modal.Body"}),", and ",o.jsx(t.code,{children:"Modal.Footer"}),", as in the Primary story above."]}),`
`,o.jsx(t.p,{children:"By default:"}),`
`,o.jsxs(t.ul,{children:[`
`,o.jsxs(t.li,{children:[o.jsx(t.code,{children:"Modal.Title"})," fills the entire width of the Modal"]}),`
`,o.jsxs(t.li,{children:[o.jsx(t.code,{children:"Modal.Body"})," adds padding to the top and bottom of the content"]}),`
`,o.jsxs(t.li,{children:[o.jsx(t.code,{children:"Modal.Footer"})," content is right-aligned"]}),`
`]}),`
`,o.jsx(t.p,{children:"Note that these components are optional and you can use them as you see fit."}),`
`,o.jsx(i,{of:h}),`
`,o.jsxs(t.p,{children:[`The same helper components work for smaller, single-purpose modals. Use the
style props (here `,o.jsx(t.code,{children:"$width"}),") to size the modal."]}),`
`,o.jsx(i,{of:c}),`
`,o.jsx(t.h2,{id:"centering",children:"Centering"}),`
`,o.jsxs(t.p,{children:["By default the Modal is placed near the top of the viewport. Set ",o.jsx(t.code,{children:"isCentered"})," to center it vertically."]}),`
`,o.jsx(i,{of:x}),`
`,o.jsx(t.h2,{id:"managing-modal-state",children:"Managing Modal State"}),`
`,o.jsxs(t.p,{children:["When using the Modal by itself, you can manage its state using the ",o.jsx(t.code,{children:"isOpen"})," prop. This prop is a boolean that determines if the Modal is open or not."]}),`
`,o.jsxs(t.p,{children:["You're also able to employ the ",o.jsx(t.a,{href:"?path=/docs/overlays-overlaytrigger--overview",children:"OverlayTrigger"}),` component to manage the state of the Modal.
This component is a wrapper that manages the state of the Modal for you. Make note that when you do this, the children of the modal should
be a function that takes a `,o.jsx(t.code,{children:"close"})," function as an argument. Call this function to close the Modal."]}),`
`,o.jsx(i,{of:u})]})}function go(e={}){const{wrapper:t}={...r(),...e.components};return t?o.jsx(t,{...e,children:o.jsx(n,{...e})}):n(e)}export{go as default};
