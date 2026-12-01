import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{lt as t}from"./iframe-CBLuKBTp.js";import{n,t as r}from"./Flex.component-B_DaoE8L.js";import{a as i,t as a}from"./Collection-CRdYvJda.js";import{n as o,t as s}from"./Pagination.component-BPM-HTsP.js";import{t as c,w as l}from"./helpers-BR_MiSuH.js";var u,d,f,p,m,h,g;function _(){return(_=e((()=>{o(),l(),n(),i(),u=t(),{fn:d}=__STORYBOOK_MODULE_TEST__,f={title:`Navigation/Pagination`,component:s,subcomponents:{"Pagination.FirstPage":s.FirstPage,"Pagination.PrevPage":s.PrevPage,"Pagination.NextPage":s.NextPage,"Pagination.LastPage":s.LastPage,"Pagination.Page":s.Page,"Pagination.PageList":s.PageList,"Pagination.CurrentPage":s.CurrentPage,"Pagination.PageSize":s.PageSize},parameters:{layout:`centered`},argTypes:{...c,defaultPage:{control:`number`},totalPages:{control:`number`},children:{control:!1},onPageChange:{table:{category:`Events`}},onPageSizeChange:{table:{category:`Events`}},variant:{control:`select`,options:[`primary`,`secondary`,`link`,`error`,`success`,`inverted`,`content`,`border`,`ghost`]}}},p={args:{onPageChange:d(),defaultPage:2,totalPages:10,children:(0,u.jsxs)(r,{$align:`center`,$gap:`1`,children:[(0,u.jsx)(s.FirstPage,{}),(0,u.jsx)(s.PrevPage,{}),(0,u.jsx)(s.CurrentPage,{}),(0,u.jsx)(s.NextPage,{}),(0,u.jsx)(s.LastPage,{})]})}},m={args:{...p.args,children:(0,u.jsxs)(r,{$align:`center`,$gap:`1`,children:[(0,u.jsx)(s.FirstPage,{}),(0,u.jsx)(s.PrevPage,{}),(0,u.jsx)(s.PageList,{children:(e,t)=>(0,u.jsx)(s.Page,{page:e,variant:e===t.page?`primary`:`ghost`,children:e})}),(0,u.jsx)(s.NextPage,{}),(0,u.jsx)(s.LastPage,{})]})},parameters:{docs:{source:{code:`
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
`}}}},h={args:{...p.args,onPageSizeChange:d(),children:(0,u.jsxs)(r,{$align:`center`,$gap:`1`,children:[(0,u.jsx)(s.FirstPage,{}),(0,u.jsx)(s.PrevPage,{}),(0,u.jsx)(s.CurrentPage,{}),(0,u.jsx)(s.NextPage,{}),(0,u.jsx)(s.LastPage,{}),(0,u.jsxs)(s.PageSize,{children:[(0,u.jsx)(a,{id:10,children:`10 entries`}),(0,u.jsx)(a,{id:25,children:`25 entries`}),(0,u.jsx)(a,{id:50,children:`50 entries`}),(0,u.jsx)(a,{id:100,children:`100 entries`})]})]})}},g=[`Primary`,`WithPageNumbers`,`WithPageSize`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}}})))()}_();export{p as Primary,m as WithPageNumbers,h as WithPageSize,g as __namedExportsOrder,f as default};