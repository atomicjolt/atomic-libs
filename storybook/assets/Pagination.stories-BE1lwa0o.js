import{j as e}from"./iframe-Bo9xiwL-.js";import{A as F}from"./helpers-C4kCQ-u3.js";import{I as i}from"./Collection-C9Ob6ciQ.js";import{P as a}from"./Pagination.component-DKJrwK_O.js";import{F as g}from"./Flex.component-B_mOAHkw.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./useFocusable-DgXTnOD6.js";import"./useObjectRef-DiUC--kx.js";import"./SSRProvider-eu_FXDRm.js";import"./filterDOMProps-CeZl_uWj.js";import"./useRenderProps-BnlTWYGw.js";import"./index-B_9Z6Wt9.js";import"./IconButton.component-VFNqY6e1.js";import"./BaseButton-DMq3r57k.js";import"./mixins-CHsKzAQl.js";import"./index-CqrU4GCL.js";import"./useFocusRing-aqU-DO8j.js";import"./useFocusWithin-CjccIMhh.js";import"./usePress-DRtqilon.js";import"./useButton-DXLq_q2O.js";import"./useLink-B405196K.js";import"./Loading.context-9rk1PD52.js";import"./SpinnerLoader.component-DMevpmd9.js";import"./Spinner.component-Cz9Dkhn1.js";import"./ProgressCircle.component-iLrzvzYu.js";import"./useLabel-CFEzDy-f.js";import"./useLabels-UgNW6Qir.js";import"./useNumberFormatter-Bv5cI3Hx.js";import"./context-Bv5OJANc.js";import"./NumberFormatter-DNR9MAW-.js";import"./colors-PU9nFmCW.js";import"./Loader.component-CZAx7Zis.js";import"./Checkmark.component-C4JLrpVy.js";import"./MaterialIcon.component-CCYJj4ZX.js";import"./Icons.styles-BvoOCAlB.js";import"./Button.component-C7v56exC.js";import"./CustomSelect.component-BhWYc9_Q.js";import"./useTranslations-C4cInYxB.js";import"./useLocalizedStringFormatter-BjNPL43o.js";import"./FloatingFieldInputWrapper-g2nobJrW.js";import"./Label.component-BGLzCBRp.js";import"./Label.context-DUudNa37.js";import"./Message.component-Dh13QLZR.js";import"./Message.context-BKN4OQi9.js";import"./ErrorMessage.component-weib-r9d.js";import"./ErrorMessage.context-CzYFuD4E.js";import"./Dropdowns.styles-BBVlmrDV.js";import"./SelectField.component-BUVsCywm.js";import"./displayName-CEXLPPBu.js";import"./useSelectableList-BK8NjNZs.js";import"./useSelectableItem-Dxy0auvR.js";import"./useEvent-ClQgNHFx.js";import"./scrollIntoView-DuDju04b.js";import"./isScrollable-BSEN4xi5.js";import"./FocusScope-BFQV0GLS.js";import"./useDescription-F5Y6Znk6.js";import"./DOMLayoutDelegate-DtoFeR18.js";import"./useCollator-60cur19X.js";import"./useField-SfFFnUxJ.js";import"./useMenuTrigger-aA8VnVTJ.js";import"./useOverlayTrigger-B4sB3__D.js";import"./useCloseOnScroll-D0zHaDUS.js";import"./useFormReset-Q-bRZBJ6.js";import"./useFormValidation-jEfbY4dS.js";import"./VisuallyHidden-BPl4VZ5O.js";import"./PressResponder-CnPginHh.js";import"./context-BzKcE3kN.js";import"./getScrollParent-BL0kfGii.js";import"./Provider-CbXv9H5K.js";import"./Popover.context-C_Df6n0d.js";import"./useFormValidationState-CLVGCD1-.js";import"./useOverlayTriggerState-DbLpP5Tx.js";import"./useSingleSelectListState-DmU1hwdz.js";import"./useListState-f15EpZI9.js";import"./useCollectionRenderer-DB529uqn.js";import"./ListBox.component-DOEYanHU.js";import"./getItemCount-D6AQsImg.js";import"./useHover-Fbg3b8CC.js";import"./useForwardedRef-guisFsbe.js";import"./Divider.component-BD9GLj0c.js";import"./utils-DqmNl-Il.js";import"./SkeletonLoader.component-BmH0ZJBy.js";import"./Popover.component-dBYd8C5c.js";import"./useOverlayPosition-IPm7wP3i.js";import"./layout-Dd7m2B0D.js";const{fn:u}=__STORYBOOK_MODULE_TEST__,Za={title:"Pagination/Pagination",component:a,subcomponents:{"Pagination.FirstPage":a.FirstPage,"Pagination.PrevPage":a.PrevPage,"Pagination.NextPage":a.NextPage,"Pagination.LastPage":a.LastPage,"Pagination.Page":a.Page,"Pagination.PageList":a.PageList,"Pagination.CurrentPage":a.CurrentPage,"Pagination.PageSize":a.PageSize},parameters:{layout:"centered"},argTypes:{...F,defaultPage:{control:"number"},totalPages:{control:"number"},children:{control:!1},onPageChange:{table:{category:"Events"}},onPageSizeChange:{table:{category:"Events"}},variant:{control:"select",options:["primary","secondary","link","error","success","inverted","content","border","ghost"]}}},t={args:{onPageChange:u(),defaultPage:2,totalPages:10,children:e.jsxs(g,{$align:"center",$gap:"1",children:[e.jsx(a.FirstPage,{}),e.jsx(a.PrevPage,{}),e.jsx(a.CurrentPage,{}),e.jsx(a.NextPage,{}),e.jsx(a.LastPage,{})]})}},n={args:{...t.args,children:e.jsxs(g,{$align:"center",$gap:"1",children:[e.jsx(a.FirstPage,{}),e.jsx(a.PrevPage,{}),e.jsx(a.PageList,{children:(o,j)=>e.jsx(a.Page,{page:o,variant:o===j.page?"primary":"ghost",children:o})}),e.jsx(a.NextPage,{}),e.jsx(a.LastPage,{})]})},parameters:{docs:{source:{code:`
<Pagination defaultPage={2} totalPages={10}>
  <Flex $align="center" $gap="1">
    <Pagination.FirstPage />
    <Pagination.PrevPage />
    <Pagination.PageList>
      {(page, state) => (
        <Pagination.Page
          page={page}
          variant={page === state.page ? "primary" : "ghost"}
        >
          {page}
        </Pagination.Page>
      )}
    </Pagination.PageList>
    <Pagination.NextPage />
    <Pagination.LastPage />
  </Flex>
</Pagination>
`}}}},r={args:{...t.args,onPageSizeChange:u(),children:e.jsxs(g,{$align:"center",$gap:"1",children:[e.jsx(a.FirstPage,{}),e.jsx(a.PrevPage,{}),e.jsx(a.CurrentPage,{}),e.jsx(a.NextPage,{}),e.jsx(a.LastPage,{}),e.jsxs(a.PageSize,{children:[e.jsx(i,{id:10,children:"10 entries"}),e.jsx(i,{id:25,children:"25 entries"}),e.jsx(i,{id:50,children:"50 entries"}),e.jsx(i,{id:100,children:"100 entries"})]})]})}},ae=["Primary","WithPageNumbers","WithPageSize"];var s,P,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {
    onPageChange: fn(),
    defaultPage: 2,
    totalPages: 10,
    children: <Flex $align="center" $gap="1">
        <Pagination.FirstPage />
        <Pagination.PrevPage />
        <Pagination.CurrentPage />
        <Pagination.NextPage />
        <Pagination.LastPage />
      </Flex>
  }
}`,...(p=(P=t.parameters)==null?void 0:P.docs)==null?void 0:p.source}}};var m,c,l;n.parameters={...n.parameters,docs:{...(m=n.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    children: <Flex $align="center" $gap="1">
        <Pagination.FirstPage />
        <Pagination.PrevPage />
        <Pagination.PageList>
          {(page, state) => <Pagination.Page page={page} variant={page === state.page ? "primary" : "ghost"}>
              {page}
            </Pagination.Page>}
        </Pagination.PageList>
        <Pagination.NextPage />
        <Pagination.LastPage />
      </Flex>
  },
  parameters: {
    docs: {
      source: {
        code: \`
<Pagination defaultPage={2} totalPages={10}>
  <Flex $align="center" $gap="1">
    <Pagination.FirstPage />
    <Pagination.PrevPage />
    <Pagination.PageList>
      {(page, state) => (
        <Pagination.Page
          page={page}
          variant={page === state.page ? "primary" : "ghost"}
        >
          {page}
        </Pagination.Page>
      )}
    </Pagination.PageList>
    <Pagination.NextPage />
    <Pagination.LastPage />
  </Flex>
</Pagination>
\`
      }
    }
  }
}`,...(l=(c=n.parameters)==null?void 0:c.docs)==null?void 0:l.source}}};var d,x,h;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    onPageSizeChange: fn(),
    children: <Flex $align="center" $gap="1">
        <Pagination.FirstPage />
        <Pagination.PrevPage />
        <Pagination.CurrentPage />
        <Pagination.NextPage />
        <Pagination.LastPage />
        <Pagination.PageSize>
          <Item id={10}>10 entries</Item>
          <Item id={25}>25 entries</Item>
          <Item id={50}>50 entries</Item>
          <Item id={100}>100 entries</Item>
        </Pagination.PageSize>
      </Flex>
  }
}`,...(h=(x=r.parameters)==null?void 0:x.docs)==null?void 0:h.source}}};export{t as Primary,n as WithPageNumbers,r as WithPageSize,ae as __namedExportsOrder,Za as default};
