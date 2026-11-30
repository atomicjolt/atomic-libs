import{u as r,j as o,M as s,T as a,D as p,P as l,C as d,m as i}from"./iframe-DgEIgRJL.js";import{M as m,W as h,P as c,C as x,a as u}from"./Modal.stories-D_JL7Ouq.js";import"./preload-helper-Dp1pzeXC.js";import"./IconButton.component-DDZkRKxl.js";import"./MaterialIcon.component-I3-mJHvq.js";import"./useRenderProps-iztx6gid.js";import"./index-Biy0CUoC.js";import"./Icons.styles-ic8cRInP.js";import"./useObjectRef-Cymapdz8.js";import"./SSRProvider-DD5VVKJU.js";import"./filterDOMProps-CeZl_uWj.js";import"./useFocusable-BuTTYO6D.js";import"./BaseButton-yrWz_9zZ.js";import"./mixins-DwVyx3XF.js";import"./index-B3MjBKOG.js";import"./useFocusRing-BGbkkkuE.js";import"./useFocusWithin-DIW6wNL4.js";import"./usePress-BwDkhkxs.js";import"./useButton-DJxzHwCK.js";import"./useLink-B-5lFmx0.js";import"./Loading.context-CtSbd-3c.js";import"./SpinnerLoader.component-dTSh5ciI.js";import"./Loader.component-B99t_0s7.js";import"./Flex.component-DnI0BI93.js";import"./layout-Dd7m2B0D.js";import"./spacing-Bd-CIscW.js";import"./utils-DqmNl-Il.js";import"./Checkmark.component-CInm2FMM.js";import"./Spinner.component-BrFlUGtV.js";import"./ProgressCircle.component-CTdLpa3O.js";import"./useLabel-C-7vBHBj.js";import"./useLabels-DIVqcXgp.js";import"./useNumberFormatter-DZILMUMk.js";import"./context-EXcZGYq1.js";import"./NumberFormatter-DNR9MAW-.js";import"./colors-PU9nFmCW.js";import"./helpers-DY66x9ht.js";import"./scale-CqCDTNu0.js";import"./Collection-XTs81Cnz.js";import"./Modal.component-BH4pHfR4.js";import"./context-2J632TEA.js";import"./FocusScope-BwKq_1OF.js";import"./getScrollParent-BL0kfGii.js";import"./isScrollable-BSEN4xi5.js";import"./useOverlayTriggerState-BYC_zjod.js";import"./PressResponder-ByAJyko8.js";import"./Modal.context-BR5SIu-P.js";import"./Heading.component-BuATukC8.js";import"./typography-DqSTiArL.js";import"./View.component-B8ZRsL77.js";import"./Text.component-Bj7_Fugn.js";import"./Button.component-DamaHZlo.js";import"./OverlayTrigger.component-CJ1Mo5DP.js";import"./useOverlayTrigger-DL1U9Mvh.js";import"./useCloseOnScroll-OyitY4D-.js";import"./Popover.context-DYXUkVpA.js";import"./Provider-CM1m_3Po.js";function n(e){const t={a:"a",blockquote:"blockquote",code:"code",h2:"h2",li:"li",p:"p",ul:"ul",...r(),...e.components};return o.jsxs(o.Fragment,{children:[o.jsx(s,{of:m}),`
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
