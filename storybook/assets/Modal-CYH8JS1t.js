import{u as r,j as o,M as s,T as a,D as p,P as l,C as d,m as i}from"./iframe-Bo9xiwL-.js";import{M as m,W as h,P as c,C as x,a as u}from"./Modal.stories-BOGghDWL.js";import"./preload-helper-Dp1pzeXC.js";import"./IconButton.component-VFNqY6e1.js";import"./BaseButton-DMq3r57k.js";import"./mixins-CHsKzAQl.js";import"./index-CqrU4GCL.js";import"./useObjectRef-DiUC--kx.js";import"./SSRProvider-eu_FXDRm.js";import"./useRenderProps-BnlTWYGw.js";import"./index-B_9Z6Wt9.js";import"./useFocusRing-aqU-DO8j.js";import"./useFocusable-DgXTnOD6.js";import"./useFocusWithin-CjccIMhh.js";import"./usePress-DRtqilon.js";import"./useButton-DXLq_q2O.js";import"./filterDOMProps-CeZl_uWj.js";import"./useLink-B405196K.js";import"./Loading.context-9rk1PD52.js";import"./SpinnerLoader.component-DMevpmd9.js";import"./Spinner.component-Cz9Dkhn1.js";import"./ProgressCircle.component-iLrzvzYu.js";import"./useLabel-CFEzDy-f.js";import"./useLabels-UgNW6Qir.js";import"./useNumberFormatter-Bv5cI3Hx.js";import"./context-Bv5OJANc.js";import"./NumberFormatter-DNR9MAW-.js";import"./colors-PU9nFmCW.js";import"./Loader.component-CZAx7Zis.js";import"./Flex.component-B_mOAHkw.js";import"./layout-Dd7m2B0D.js";import"./spacing-Bd-CIscW.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-C4JLrpVy.js";import"./MaterialIcon.component-CCYJj4ZX.js";import"./Icons.styles-BvoOCAlB.js";import"./helpers-C4kCQ-u3.js";import"./scale-CqCDTNu0.js";import"./Collection-C9Ob6ciQ.js";import"./Modal.component-BQ4pR81U.js";import"./context-BzKcE3kN.js";import"./FocusScope-BFQV0GLS.js";import"./getScrollParent-BL0kfGii.js";import"./isScrollable-BSEN4xi5.js";import"./useOverlayTriggerState-DbLpP5Tx.js";import"./PressResponder-CnPginHh.js";import"./Modal.context-C7duHXRf.js";import"./Heading.component-Bg0uKqW-.js";import"./typography-DqSTiArL.js";import"./View.component-DNu87DBU.js";import"./Text.component-BU8uQ5jF.js";import"./Button.component-C7v56exC.js";import"./OverlayTrigger.component-CCA4-EsB.js";import"./useOverlayTrigger-B4sB3__D.js";import"./useCloseOnScroll-D0zHaDUS.js";import"./Popover.context-C_Df6n0d.js";import"./Provider-CbXv9H5K.js";function n(e){const t={a:"a",blockquote:"blockquote",code:"code",h2:"h2",li:"li",p:"p",ul:"ul",...r(),...e.components};return o.jsxs(o.Fragment,{children:[o.jsx(s,{of:m}),`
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
