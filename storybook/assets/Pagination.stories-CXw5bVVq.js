import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Bt as t,St as n,n as r,r as i,zt as a}from"./iframe-DUNBFU4O.js";import{n as o,t as s}from"./Flex.component-CwVP8LBA.js";import{a as c,t as l}from"./Collection-CBcD_V8_.js";import{n as u,t as d}from"./Pagination.component-C0xwDyL1.js";var f,p,m,h,g,_,v;function y(){return(y=e((()=>{a(),r(),u(),o(),c(),f=n(),t(),{fn:p}=__STORYBOOK_MODULE_TEST__,m=i.meta({title:`Navigation/Pagination`,component:d,subcomponents:{"Pagination.FirstPage":d.FirstPage,"Pagination.PrevPage":d.PrevPage,"Pagination.NextPage":d.NextPage,"Pagination.LastPage":d.LastPage,"Pagination.Page":d.Page,"Pagination.PageList":d.PageList,"Pagination.CurrentPage":d.CurrentPage,"Pagination.PageSize":d.PageSize},parameters:{layout:`centered`},argTypes:{defaultPage:{control:`number`},totalPages:{control:`number`},children:{control:!1},onPageChange:{table:{category:`Events`}},onPageSizeChange:{table:{category:`Events`}},variant:{control:`select`,options:[`primary`,`secondary`,`link`,`error`,`success`,`inverted`,`content`,`border`,`ghost`]}}}),h=m.story({args:{onPageChange:p(),defaultPage:2,totalPages:10,children:(0,f.jsxs)(s,{$align:`center`,$gap:`1`,children:[(0,f.jsx)(d.FirstPage,{}),(0,f.jsx)(d.PrevPage,{}),(0,f.jsx)(d.CurrentPage,{}),(0,f.jsx)(d.NextPage,{}),(0,f.jsx)(d.LastPage,{})]})}}),g=m.story({args:{...h.input.args,children:(0,f.jsxs)(s,{$align:`center`,$gap:`1`,children:[(0,f.jsx)(d.FirstPage,{}),(0,f.jsx)(d.PrevPage,{}),(0,f.jsx)(d.PageList,{children:(e,t)=>(0,f.jsx)(d.Page,{page:e,variant:e===t.page?`primary`:`ghost`,children:e})}),(0,f.jsx)(d.NextPage,{}),(0,f.jsx)(d.LastPage,{})]})},parameters:{docs:{source:{code:`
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
`}}}}),_=m.story({args:{...h.input.args,onPageSizeChange:p(),children:(0,f.jsxs)(s,{$align:`center`,$gap:`1`,children:[(0,f.jsx)(d.FirstPage,{}),(0,f.jsx)(d.PrevPage,{}),(0,f.jsx)(d.CurrentPage,{}),(0,f.jsx)(d.NextPage,{}),(0,f.jsx)(d.LastPage,{}),(0,f.jsxs)(d.PageSize,{children:[(0,f.jsx)(l,{id:10,children:`10 entries`}),(0,f.jsx)(l,{id:25,children:`25 entries`}),(0,f.jsx)(l,{id:50,children:`50 entries`}),(0,f.jsx)(l,{id:100,children:`100 entries`})]})]})}}),v=[`Primary`,`WithPageNumbers`,`WithPageSize`],h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    onPageChange: fn(),
    defaultPage: 2,
    totalPages: 10,
    children: (
      <Flex $align="center" $gap="1">
        <Pagination.FirstPage />
        <Pagination.PrevPage />
        <Pagination.CurrentPage />
        <Pagination.NextPage />
        <Pagination.LastPage />
      </Flex>
    ),
  },
})`,...h.input.parameters?.docs?.source}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    children: (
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
    ),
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
\`,
      },
    },
  },
})`,...g.input.parameters?.docs?.source}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    ...Primary.input.args,
    onPageSizeChange: fn(),
    children: (
      <Flex $align="center" $gap="1">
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
    ),
  },
})`,..._.input.parameters?.docs?.source}}}})))()}y();export{h as Primary,g as WithPageNumbers,_ as WithPageSize,v as __namedExportsOrder};