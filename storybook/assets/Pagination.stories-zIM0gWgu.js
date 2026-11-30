import{j as e}from"./iframe-BmxXzLjA.js";import{A as F}from"./helpers-bINrIqMt.js";import{F as g}from"./Flex.component-BNRMpBVI.js";import{I as i}from"./Collection-CtVnpjB8.js";import{P as a}from"./Pagination.component-C-HrinQi.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./index-DdSpldO2.js";import"./useObjectRef-CQGBXimw.js";import"./SSRProvider-C4EeiJzK.js";import"./useRenderProps-DfXVZoG_.js";import"./index-SUrrfnhQ.js";import"./layout-Dd7m2B0D.js";import"./utils-DqmNl-Il.js";import"./useFocusable-Dk29lQ-w.js";import"./filterDOMProps-CeZl_uWj.js";import"./IconButton.component-NC7ePSfZ.js";import"./BaseButton-c5DGRfG4.js";import"./mixins-Barr6aQo.js";import"./useFocusRing-Dxz801rF.js";import"./useFocusWithin-RYnZiRt7.js";import"./usePress-C4OWLSpL.js";import"./useButton-B9gm0zNa.js";import"./useLink-hfX5F6AU.js";import"./Loading.context-XOQ_jTL5.js";import"./SpinnerLoader.component-C3q-Ypbk.js";import"./Loader.component-CCwa-TX9.js";import"./Checkmark.component-BD7JNrhN.js";import"./Spinner.component-D91oQfaZ.js";import"./ProgressCircle.component-BkgeZs3a.js";import"./useLabel-BmyKd_4x.js";import"./useLabels-DHXi0b3v.js";import"./useNumberFormatter-C9pk7dwF.js";import"./context-BYfezJFk.js";import"./NumberFormatter-DNR9MAW-.js";import"./colors-PU9nFmCW.js";import"./MaterialIcon.component-Dh0g0baU.js";import"./Icons.styles-5QjWkmnH.js";import"./Button.component-DqWvRjgw.js";import"./CustomSelect.component-elfD21IT.js";import"./useTranslations-Bc6HS-kU.js";import"./useLocalizedStringFormatter-BVVXrs4I.js";import"./ListBox.component-CfMzZ1eL.js";import"./useSelectableList-DT03cQPs.js";import"./useSelectableItem-y_q_jzwQ.js";import"./useEvent-B5l1rQIz.js";import"./scrollIntoView-DuDju04b.js";import"./isScrollable-BSEN4xi5.js";import"./FocusScope-DUK3F2RS.js";import"./useDescription-BJ1LTGd3.js";import"./DOMLayoutDelegate-CDl6t064.js";import"./useCollator-DgK3aUb6.js";import"./getItemCount-BUwkC-YS.js";import"./useHover-CGcr3uBQ.js";import"./useForwardedRef-OO917c1V.js";import"./useCollectionRenderer-DdfzzFCy.js";import"./Provider-Uyn0DCoq.js";import"./Label.component-Dzhie5dO.js";import"./Label.context-CYg4k1GA.js";import"./useListState-Cn522Lg4.js";import"./Divider.component-B-J__3CX.js";import"./FloatingFieldInputWrapper-BzplDX39.js";import"./Message.component-C2UYzW3H.js";import"./Message.context-CrPUzt6h.js";import"./ErrorMessage.component-BdX3QZl9.js";import"./ErrorMessage.context-CtBO6fZA.js";import"./Dropdowns.styles-B6evcoJX.js";import"./SelectField.component-8G5cQfie.js";import"./displayName-CEXLPPBu.js";import"./useField-DR_Z6emy.js";import"./useMenuTrigger-Cm-bd5ou.js";import"./useOverlayTrigger-MQue0t9a.js";import"./useCloseOnScroll-D_oXMDZN.js";import"./useFormReset-DmGtoM70.js";import"./useFormValidation-ExLGNcQ_.js";import"./VisuallyHidden-D2XIvKrz.js";import"./PressResponder-B7w_jvDO.js";import"./context-CDG99Dwb.js";import"./getScrollParent-BL0kfGii.js";import"./Popover.context-C5uhvOyP.js";import"./useFormValidationState-CND9Q5h4.js";import"./useOverlayTriggerState-BYzGsRIK.js";import"./useSingleSelectListState-Bn6r6Lle.js";import"./SkeletonLoader.component-Bvx70x6W.js";import"./Popover.component-B5Bw7PTe.js";import"./useOverlayPosition-w3L3e9gK.js";const{fn:u}=__STORYBOOK_MODULE_TEST__,Za={title:"Pagination/Pagination",component:a,subcomponents:{"Pagination.FirstPage":a.FirstPage,"Pagination.PrevPage":a.PrevPage,"Pagination.NextPage":a.NextPage,"Pagination.LastPage":a.LastPage,"Pagination.Page":a.Page,"Pagination.PageList":a.PageList,"Pagination.CurrentPage":a.CurrentPage,"Pagination.PageSize":a.PageSize},parameters:{layout:"centered"},argTypes:{...F,defaultPage:{control:"number"},totalPages:{control:"number"},children:{control:!1},onPageChange:{table:{category:"Events"}},onPageSizeChange:{table:{category:"Events"}},variant:{control:"select",options:["primary","secondary","link","error","success","inverted","content","border","ghost"]}}},t={args:{onPageChange:u(),defaultPage:2,totalPages:10,children:e.jsxs(g,{$align:"center",$gap:"1",children:[e.jsx(a.FirstPage,{}),e.jsx(a.PrevPage,{}),e.jsx(a.CurrentPage,{}),e.jsx(a.NextPage,{}),e.jsx(a.LastPage,{})]})}},n={args:{...t.args,children:e.jsxs(g,{$align:"center",$gap:"1",children:[e.jsx(a.FirstPage,{}),e.jsx(a.PrevPage,{}),e.jsx(a.PageList,{children:(o,j)=>e.jsx(a.Page,{page:o,variant:o===j.page?"primary":"ghost",children:o})}),e.jsx(a.NextPage,{}),e.jsx(a.LastPage,{})]})},parameters:{docs:{source:{code:`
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
