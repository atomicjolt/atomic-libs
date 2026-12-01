import{j as e}from"./iframe-ec9B4GQv.js";import{A as F}from"./helpers-Bkjsamof.js";import{I as i}from"./Collection-DBNPPRSX.js";import{P as a}from"./Pagination.component-Kbq2-uou.js";import{F as g}from"./Flex.component-oSndixDD.js";import"./preload-helper-Dp1pzeXC.js";import"./spacing-Bd-CIscW.js";import"./scale-CqCDTNu0.js";import"./useFocusable-kqOf9hCg.js";import"./useObjectRef-BWKPmz46.js";import"./SSRProvider-DOF0XmQ2.js";import"./filterDOMProps-CeZl_uWj.js";import"./useRenderProps-Bc8VOaF3.js";import"./index-CBjKvOJ2.js";import"./IconButton.component-CAe5SA8p.js";import"./MaterialIcon.component-DIzBeq7t.js";import"./Icons.styles-lAUpXTeI.js";import"./BaseButton-CfIOhegq.js";import"./mixins-hFhjTf_P.js";import"./index-BF9GtI8q.js";import"./useFocusRing-CNWKjXiJ.js";import"./useFocusWithin-Clk-oMPR.js";import"./usePress-CYHIjFyA.js";import"./useButton-Ogjlf_JQ.js";import"./useLink-BBvlQ6Mc.js";import"./Loading.context-DmqOMZp-.js";import"./SpinnerLoader.component-B9WfDeUf.js";import"./Loader.component-DEgh0XB8.js";import"./Checkmark.component-D-ZhrqG3.js";import"./Spinner.component-Bl7NhJPV.js";import"./ProgressCircle.component-BnzjFWTs.js";import"./useLabel-CwEQBRol.js";import"./useLabels-BYAFS1HK.js";import"./useNumberFormatter-Co6uPhD7.js";import"./context-DbTLF7vv.js";import"./NumberFormatter-DNR9MAW-.js";import"./colors-PU9nFmCW.js";import"./Button.component-Cdg_qgdT.js";import"./CustomSelect.component-BSoEAVq-.js";import"./useTranslations-CQCM_Z22.js";import"./useLocalizedStringFormatter-mjH2n0Qf.js";import"./FloatingFieldInputWrapper-DRWTp39q.js";import"./Label.component-CkySeA_g.js";import"./Label.context-C39nZnWs.js";import"./Message.component-CmEqvEoN.js";import"./Message.context-CibTWmU1.js";import"./ErrorMessage.component-BGMmORXH.js";import"./ErrorMessage.context-By2FGbH6.js";import"./Dropdowns.styles-Dks0Iut2.js";import"./SelectField.component-bUOllyve.js";import"./displayName-CEXLPPBu.js";import"./useSelectableList-CnKsMKEM.js";import"./useSelectableItem-DKPxnn6P.js";import"./useEvent-CuPcWaY2.js";import"./scrollIntoView-DuDju04b.js";import"./isScrollable-BSEN4xi5.js";import"./FocusScope-B5l8jgnF.js";import"./useDescription-wOjuRDig.js";import"./DOMLayoutDelegate-a6SKhEsw.js";import"./useCollator-tYNEjfLU.js";import"./useField-Br0zVbKQ.js";import"./useMenuTrigger-4hIBCpLI.js";import"./useOverlayTrigger-DG8e4tWX.js";import"./useCloseOnScroll-SHTsNr90.js";import"./useFormReset-D3xQQA4i.js";import"./useFormValidation-DMRbl_rY.js";import"./VisuallyHidden-BP0Tj2h0.js";import"./PressResponder-C9GUF_1_.js";import"./context-WCM19A6C.js";import"./getScrollParent-BL0kfGii.js";import"./Provider-C7jzY-D7.js";import"./Popover.context-CjU2XTDl.js";import"./useFormValidationState-CVvstOyq.js";import"./useOverlayTriggerState-NBZLcmc8.js";import"./useSingleSelectListState-BCh8DxjK.js";import"./useListState-Cqrl1dpD.js";import"./useCollectionRenderer-DUIBmA2V.js";import"./ListBox.component-VkzJMsDF.js";import"./getItemCount-BR7BM8c-.js";import"./useHover-CNAeNfER.js";import"./useForwardedRef-PBrrOCZg.js";import"./Divider.component-Cc4k_iiG.js";import"./utils-DqmNl-Il.js";import"./SkeletonLoader.component-Bp3oBFxf.js";import"./Popover.component-DJ-62m9l.js";import"./useOverlayPosition-CD5zFVF8.js";import"./layout-Dd7m2B0D.js";const{fn:u}=__STORYBOOK_MODULE_TEST__,Za={title:"Pagination/Pagination",component:a,subcomponents:{"Pagination.FirstPage":a.FirstPage,"Pagination.PrevPage":a.PrevPage,"Pagination.NextPage":a.NextPage,"Pagination.LastPage":a.LastPage,"Pagination.Page":a.Page,"Pagination.PageList":a.PageList,"Pagination.CurrentPage":a.CurrentPage,"Pagination.PageSize":a.PageSize},parameters:{layout:"centered"},argTypes:{...F,defaultPage:{control:"number"},totalPages:{control:"number"},children:{control:!1},onPageChange:{table:{category:"Events"}},onPageSizeChange:{table:{category:"Events"}},variant:{control:"select",options:["primary","secondary","link","error","success","inverted","content","border","ghost"]}}},t={args:{onPageChange:u(),defaultPage:2,totalPages:10,children:e.jsxs(g,{$align:"center",$gap:"1",children:[e.jsx(a.FirstPage,{}),e.jsx(a.PrevPage,{}),e.jsx(a.CurrentPage,{}),e.jsx(a.NextPage,{}),e.jsx(a.LastPage,{})]})}},n={args:{...t.args,children:e.jsxs(g,{$align:"center",$gap:"1",children:[e.jsx(a.FirstPage,{}),e.jsx(a.PrevPage,{}),e.jsx(a.PageList,{children:(o,j)=>e.jsx(a.Page,{page:o,variant:o===j.page?"primary":"ghost",children:o})}),e.jsx(a.NextPage,{}),e.jsx(a.LastPage,{})]})},parameters:{docs:{source:{code:`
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
