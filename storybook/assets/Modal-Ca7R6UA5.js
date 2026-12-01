import{u as r,j as o,M as s,T as a,D as p,P as l,C as d,m as i}from"./iframe-ec9B4GQv.js";import{M as m,W as h,P as c,C as x,a as u}from"./Modal.stories-BXddVvcU.js";import"./preload-helper-Dp1pzeXC.js";import"./IconButton.component-CAe5SA8p.js";import"./MaterialIcon.component-DIzBeq7t.js";import"./useRenderProps-Bc8VOaF3.js";import"./index-CBjKvOJ2.js";import"./Icons.styles-lAUpXTeI.js";import"./useObjectRef-BWKPmz46.js";import"./SSRProvider-DOF0XmQ2.js";import"./filterDOMProps-CeZl_uWj.js";import"./useFocusable-kqOf9hCg.js";import"./BaseButton-CfIOhegq.js";import"./mixins-hFhjTf_P.js";import"./index-BF9GtI8q.js";import"./useFocusRing-CNWKjXiJ.js";import"./useFocusWithin-Clk-oMPR.js";import"./usePress-CYHIjFyA.js";import"./useButton-Ogjlf_JQ.js";import"./useLink-BBvlQ6Mc.js";import"./Loading.context-DmqOMZp-.js";import"./SpinnerLoader.component-B9WfDeUf.js";import"./Loader.component-DEgh0XB8.js";import"./Flex.component-oSndixDD.js";import"./layout-Dd7m2B0D.js";import"./spacing-Bd-CIscW.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-D-ZhrqG3.js";import"./Spinner.component-Bl7NhJPV.js";import"./ProgressCircle.component-BnzjFWTs.js";import"./useLabel-CwEQBRol.js";import"./useLabels-BYAFS1HK.js";import"./useNumberFormatter-Co6uPhD7.js";import"./context-DbTLF7vv.js";import"./NumberFormatter-DNR9MAW-.js";import"./colors-PU9nFmCW.js";import"./helpers-Bkjsamof.js";import"./scale-CqCDTNu0.js";import"./Collection-DBNPPRSX.js";import"./Modal.component-D9jMkrNB.js";import"./context-WCM19A6C.js";import"./FocusScope-B5l8jgnF.js";import"./getScrollParent-BL0kfGii.js";import"./isScrollable-BSEN4xi5.js";import"./useOverlayTriggerState-NBZLcmc8.js";import"./PressResponder-C9GUF_1_.js";import"./Modal.context-BsrBKSwX.js";import"./Heading.component-CbthDmqM.js";import"./typography-DqSTiArL.js";import"./View.component-CDjhE1qI.js";import"./Text.component-CSSt2tuM.js";import"./Button.component-Cdg_qgdT.js";import"./OverlayTrigger.component-BZdC2Hsl.js";import"./useOverlayTrigger-DG8e4tWX.js";import"./useCloseOnScroll-SHTsNr90.js";import"./Popover.context-CjU2XTDl.js";import"./Provider-C7jzY-D7.js";function n(e){const t={a:"a",blockquote:"blockquote",code:"code",h2:"h2",li:"li",p:"p",ul:"ul",...r(),...e.components};return o.jsxs(o.Fragment,{children:[o.jsx(s,{of:m}),`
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
