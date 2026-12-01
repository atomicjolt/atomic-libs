import{j as e}from"./iframe-H3WVD6uk.js";import{A as F}from"./helpers-BnupucT2.js";import{I as i}from"./Collection-LmDBjkX8.js";import{P as a}from"./Pagination.component-CybSQfgV.js";import{F as g}from"./Flex.component-DlCLhnK-.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./useFocusable-vH-qHYxm.js";import"./useObjectRef-C_VEXxQR.js";import"./SSRProvider-DZakr_Zq.js";import"./filterDOMProps-CeZl_uWj.js";import"./useRenderProps-J9pgnvEn.js";import"./index-DrtVBOQt.js";import"./IconButton.component-2GZSRuYC.js";import"./MaterialIcon.component-Da9oeCz-.js";import"./Icons.styles-D3IN7Y91.js";import"./BaseButton-EUXC5BjT.js";import"./mixins-RfobH_1r.js";import"./index-Dap4XM0T.js";import"./useFocusRing-BgNVHkNx.js";import"./useFocusWithin-Cvc683vt.js";import"./usePress-Gn_2lxD0.js";import"./useButton-BpPo_shQ.js";import"./useLink-BV-bbI6Z.js";import"./Loading.context-DKyRGiaj.js";import"./SpinnerLoader.component-BbmRvW88.js";import"./Spinner.component-CJMb-skB.js";import"./ProgressCircle.component-C9P0AMBa.js";import"./useLabel-B6TEX3Sp.js";import"./useLabels-B68y2Hj4.js";import"./useNumberFormatter-XNnQxqDM.js";import"./context-BymdHnw9.js";import"./NumberFormatter-DNR9MAW-.js";import"./colors-PU9nFmCW.js";import"./Loader.component-BWDQYNrM.js";import"./Checkmark.component-BNmLSqDt.js";import"./Button.component-BjqYmABa.js";import"./CustomSelect.component-FPYezDEj.js";import"./useTranslations-BvDVUcKe.js";import"./useLocalizedStringFormatter-B0UkXcY0.js";import"./Popover.component-DgoShaNq.js";import"./VisuallyHidden-DYze_nox.js";import"./context-CFUJpGld.js";import"./FocusScope-L8L6V_iq.js";import"./getScrollParent-BL0kfGii.js";import"./isScrollable-BSEN4xi5.js";import"./useOverlayPosition-C2tfr0EJ.js";import"./useCloseOnScroll-DqtFUCCp.js";import"./useOverlayTriggerState-DaTPCLMQ.js";import"./PressResponder-BcMJkbMc.js";import"./useForwardedRef-UcVcjXeL.js";import"./Popover.context-CDDrEYwu.js";import"./ListBox.component-BiZqQoge.js";import"./useSelectableList-j0yQFDKm.js";import"./useSelectableItem-xzSBCWOS.js";import"./useEvent-Dsy3yV_r.js";import"./scrollIntoView-DuDju04b.js";import"./useDescription-azygO1fL.js";import"./DOMLayoutDelegate-D3ZSHuCx.js";import"./useCollator-CP3bTVVi.js";import"./getItemCount-DOOEWFm3.js";import"./useHover-BCVBEKgD.js";import"./useCollectionRenderer-BI8uSAME.js";import"./Provider-B7XdVQ13.js";import"./Label.component-BcKyEU-E.js";import"./Label.context-CoTatNwu.js";import"./useListState-BMmxnQt_.js";import"./Divider.component-T_4XTw78.js";import"./utils-DqmNl-Il.js";import"./FloatingFieldInputWrapper-V4k1NNAP.js";import"./Message.component-qNjEZmW9.js";import"./Message.context-AOIxCdNf.js";import"./ErrorMessage.component-CownkKjY.js";import"./ErrorMessage.context-C6F-o_1M.js";import"./Dropdowns.styles-C8MMoVLA.js";import"./SelectField.component-B8E6xp7f.js";import"./displayName-CEXLPPBu.js";import"./useField-Yd8-hpIh.js";import"./useMenuTrigger-DLCLI_IZ.js";import"./useOverlayTrigger-Bn9uOuJK.js";import"./useFormReset-BsWVkIze.js";import"./useFormValidation-Ch9te8Ul.js";import"./fieldWrapperDOMProps-pNCNQgZe.js";import"./useFormValidationState-BkhQNqRO.js";import"./useSingleSelectListState-Dk8hbh8C.js";import"./SkeletonLoader.component-sx5vvs6Q.js";import"./layout-Dd7m2B0D.js";const{fn:u}=__STORYBOOK_MODULE_TEST__,ae={title:"Pagination/Pagination",component:a,subcomponents:{"Pagination.FirstPage":a.FirstPage,"Pagination.PrevPage":a.PrevPage,"Pagination.NextPage":a.NextPage,"Pagination.LastPage":a.LastPage,"Pagination.Page":a.Page,"Pagination.PageList":a.PageList,"Pagination.CurrentPage":a.CurrentPage,"Pagination.PageSize":a.PageSize},parameters:{layout:"centered"},argTypes:{...F,defaultPage:{control:"number"},totalPages:{control:"number"},children:{control:!1},onPageChange:{table:{category:"Events"}},onPageSizeChange:{table:{category:"Events"}},variant:{control:"select",options:["primary","secondary","link","error","success","inverted","content","border","ghost"]}}},t={args:{onPageChange:u(),defaultPage:2,totalPages:10,children:e.jsxs(g,{$align:"center",$gap:"1",children:[e.jsx(a.FirstPage,{}),e.jsx(a.PrevPage,{}),e.jsx(a.CurrentPage,{}),e.jsx(a.NextPage,{}),e.jsx(a.LastPage,{})]})}},n={args:{...t.args,children:e.jsxs(g,{$align:"center",$gap:"1",children:[e.jsx(a.FirstPage,{}),e.jsx(a.PrevPage,{}),e.jsx(a.PageList,{children:(o,j)=>e.jsx(a.Page,{page:o,variant:o===j.page?"primary":"ghost",children:o})}),e.jsx(a.NextPage,{}),e.jsx(a.LastPage,{})]})},parameters:{docs:{source:{code:`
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
`}}}},r={args:{...t.args,onPageSizeChange:u(),children:e.jsxs(g,{$align:"center",$gap:"1",children:[e.jsx(a.FirstPage,{}),e.jsx(a.PrevPage,{}),e.jsx(a.CurrentPage,{}),e.jsx(a.NextPage,{}),e.jsx(a.LastPage,{}),e.jsxs(a.PageSize,{children:[e.jsx(i,{id:10,children:"10 entries"}),e.jsx(i,{id:25,children:"25 entries"}),e.jsx(i,{id:50,children:"50 entries"}),e.jsx(i,{id:100,children:"100 entries"})]})]})}},ee=["Primary","WithPageNumbers","WithPageSize"];var s,P,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(h=(x=r.parameters)==null?void 0:x.docs)==null?void 0:h.source}}};export{t as Primary,n as WithPageNumbers,r as WithPageSize,ee as __namedExportsOrder,ae as default};
