import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Bt as t,Ct as n,Vt as r,n as i,r as a}from"./iframe-ByPTNf3W.js";import{n as o,t as s}from"./Flex.component-DUWR2RPs.js";import{a as c,t as l}from"./Collection-CfjOUhp9.js";import{n as u,t as d}from"./Pagination.component-BLMORAtE.js";import{C as f,t as p}from"./helpers-tmyCuEzF.js";var m,h,g,_,v,y,b;function x(){return(x=e((()=>{t(),i(),u(),f(),o(),c(),m=n(),r(),{fn:h}=__STORYBOOK_MODULE_TEST__,g=a.meta({title:`Navigation/Pagination`,component:d,subcomponents:{"Pagination.FirstPage":d.FirstPage,"Pagination.PrevPage":d.PrevPage,"Pagination.NextPage":d.NextPage,"Pagination.LastPage":d.LastPage,"Pagination.Page":d.Page,"Pagination.PageList":d.PageList,"Pagination.CurrentPage":d.CurrentPage,"Pagination.PageSize":d.PageSize},parameters:{layout:`centered`},argTypes:{...p,defaultPage:{control:`number`},totalPages:{control:`number`},children:{control:!1},onPageChange:{table:{category:`Events`}},onPageSizeChange:{table:{category:`Events`}},variant:{control:`select`,options:[`primary`,`secondary`,`link`,`error`,`success`,`inverted`,`content`,`border`,`ghost`]}}}),_=g.story({args:{onPageChange:h(),defaultPage:2,totalPages:10,children:(0,m.jsxs)(s,{$align:`center`,$gap:`1`,children:[(0,m.jsx)(d.FirstPage,{}),(0,m.jsx)(d.PrevPage,{}),(0,m.jsx)(d.CurrentPage,{}),(0,m.jsx)(d.NextPage,{}),(0,m.jsx)(d.LastPage,{})]})}}),v=g.story({args:{..._.input.args,children:(0,m.jsxs)(s,{$align:`center`,$gap:`1`,children:[(0,m.jsx)(d.FirstPage,{}),(0,m.jsx)(d.PrevPage,{}),(0,m.jsx)(d.PageList,{children:(e,t)=>(0,m.jsx)(d.Page,{page:e,variant:e===t.page?`primary`:`ghost`,children:e})}),(0,m.jsx)(d.NextPage,{}),(0,m.jsx)(d.LastPage,{})]})},parameters:{docs:{source:{code:`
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
`}}}}),y=g.story({args:{..._.input.args,onPageSizeChange:h(),children:(0,m.jsxs)(s,{$align:`center`,$gap:`1`,children:[(0,m.jsx)(d.FirstPage,{}),(0,m.jsx)(d.PrevPage,{}),(0,m.jsx)(d.CurrentPage,{}),(0,m.jsx)(d.NextPage,{}),(0,m.jsx)(d.LastPage,{}),(0,m.jsxs)(d.PageSize,{children:[(0,m.jsx)(l,{id:10,children:`10 entries`}),(0,m.jsx)(l,{id:25,children:`25 entries`}),(0,m.jsx)(l,{id:50,children:`50 entries`}),(0,m.jsx)(l,{id:100,children:`100 entries`})]})]})}}),b=[`Primary`,`WithPageNumbers`,`WithPageSize`],_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,..._.input.parameters?.docs?.source}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...v.input.parameters?.docs?.source}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...y.input.parameters?.docs?.source}}}})))()}x();export{_ as Primary,v as WithPageNumbers,y as WithPageSize,b as __namedExportsOrder};