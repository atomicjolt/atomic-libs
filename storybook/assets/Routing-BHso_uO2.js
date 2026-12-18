import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{$ as t,St as n,at as r,it as i,ot as a}from"./iframe-CAYbBX0I.js";import{n as o,t as s}from"./Button.component-0eEz9aCZ.js";import{n as c,t as l}from"./Link.component-dO86sTsY.js";import{n as u,t as d}from"./Example-BHlNhz8-.js";function f(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...a(),...e.components};return d||m(`Example`,!1),d.Code||m(`Example.Code`,!0),d.Rendered||m(`Example.Rendered`,!0),(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(t,{title:`Guides/Links and Routing`}),`
`,(0,h.jsx)(n.h1,{id:`links-and-routing`,children:`Links and routing`}),`
`,(0,h.jsxs)(n.p,{children:[`Several components render as a link when you give them an `,(0,h.jsx)(n.code,{children:`href`}),`. They then accept the usual
anchor props (`,(0,h.jsx)(n.code,{children:`href`}),`, `,(0,h.jsx)(n.code,{children:`target`}),`, `,(0,h.jsx)(n.code,{children:`rel`}),`, `,(0,h.jsx)(n.code,{children:`download`}),`, ...) and keep their own styling.`]}),`
`,(0,h.jsxs)(n.table,{children:[(0,h.jsx)(n.thead,{children:(0,h.jsxs)(n.tr,{children:[(0,h.jsx)(n.th,{children:`Component`}),(0,h.jsxs)(n.th,{children:[`With `,(0,h.jsx)(n.code,{children:`href`})]})]})}),(0,h.jsxs)(n.tbody,{children:[(0,h.jsxs)(n.tr,{children:[(0,h.jsx)(n.td,{children:(0,h.jsx)(n.code,{children:`Link`})}),(0,h.jsx)(n.td,{children:`An inline text link`})]}),(0,h.jsxs)(n.tr,{children:[(0,h.jsxs)(n.td,{children:[(0,h.jsx)(n.code,{children:`Button`}),`, `,(0,h.jsx)(n.code,{children:`IconButton`})]}),(0,h.jsx)(n.td,{children:`A link styled as a button`})]}),(0,h.jsxs)(n.tr,{children:[(0,h.jsx)(n.td,{children:(0,h.jsx)(n.code,{children:`Tabs.Tab`})}),(0,h.jsx)(n.td,{children:`A tab that navigates (for tabs that map to routes)`})]}),(0,h.jsxs)(n.tr,{children:[(0,h.jsxs)(n.td,{children:[(0,h.jsx)(n.code,{children:`Item`}),` in a `,(0,h.jsx)(n.code,{children:`Menu`}),` / `,(0,h.jsx)(n.code,{children:`IconMenu`})]}),(0,h.jsx)(n.td,{children:`A menu item that navigates`})]}),(0,h.jsxs)(n.tr,{children:[(0,h.jsx)(n.td,{children:(0,h.jsx)(n.code,{children:`Chip`})}),(0,h.jsx)(n.td,{children:`A chip that navigates`})]})]})]}),`
`,(0,h.jsx)(n.h2,{id:`example`,children:`Example`}),`
`,(0,h.jsxs)(d,{children:[(0,h.jsxs)(d.Rendered,{children:[(0,h.jsx)(s,{href:`https://atomicjolt.com`,target:`_blank`,rel:`noopener`,children:`Atomic Jolt`}),` `,(0,h.jsx)(l,{href:`https://atomicjolt.com`,target:`_blank`,rel:`noopener`,children:`atomicjolt.com`})]}),(0,h.jsx)(d.Code,{children:(0,h.jsx)(n.pre,{children:(0,h.jsx)(n.code,{className:`language-tsx`,children:`<Button href="https://atomicjolt.com" target="_blank" rel="noopener">
  Atomic Jolt
</Button>

<Link href="https://atomicjolt.com" target="_blank" rel="noopener">
  atomicjolt.com
</Link>
`})})})]}),`
`,(0,h.jsxs)(n.p,{children:[(0,h.jsx)(n.code,{children:`Button`}),` renders an `,(0,h.jsx)(n.code,{children:`<a>`}),` whenever `,(0,h.jsx)(n.code,{children:`href`}),` is set. Use a link (`,(0,h.jsx)(n.code,{children:`href`}),`) for navigation and a button
(`,(0,h.jsx)(n.code,{children:`onPress`}),`) for actions; screen reader users hear the difference.`]}),`
`,(0,h.jsx)(n.h2,{id:`client-side-routing`,children:`Client-side routing`}),`
`,(0,h.jsxs)(n.p,{children:[`By default, links do a full browser navigation. If your app uses a client-side router, wrap it in
`,(0,h.jsx)(n.code,{children:`RouterProvider`}),` so every link above navigates through your router instead. `,(0,h.jsx)(n.code,{children:`RouterProvider`}),` takes:`]}),`
`,(0,h.jsxs)(n.ul,{children:[`
`,(0,h.jsxs)(n.li,{children:[(0,h.jsx)(n.code,{children:`navigate(path)`}),`: your router's navigate function.`]}),`
`,(0,h.jsxs)(n.li,{children:[(0,h.jsx)(n.code,{children:`useHref(path)`}),` (optional): converts a router path into a real URL for the `,(0,h.jsx)(n.code,{children:`href`}),` attribute, for
example to add your router's base path.`]}),`
`]}),`
`,(0,h.jsx)(n.p,{children:`With React Router, render it inside the router so its hooks are available:`}),`
`,(0,h.jsx)(n.pre,{children:(0,h.jsx)(n.code,{className:`language-tsx`,children:`import { BrowserRouter, useHref, useNavigate } from "react-router-dom";
import { ElementsProvider, RouterProvider } from "@atomicjolt/atomic-elements";

function ElementsRouter({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();

  return (
    <RouterProvider navigate={navigate} useHref={useHref}>
      {children}
    </RouterProvider>
  );
}

export function Root() {
  return (
    <ElementsProvider applyDefaultStyles>
      <BrowserRouter>
        <ElementsRouter>
          <App />
        </ElementsRouter>
      </BrowserRouter>
    </ElementsProvider>
  );
}
`})}),`
`,(0,h.jsxs)(n.p,{children:[`Now `,(0,h.jsx)(n.code,{children:`<Button href="/courses/42">`}),` navigates without a page reload.`]}),`
`,(0,h.jsx)(n.p,{children:`Links still use native browser navigation when:`}),`
`,(0,h.jsxs)(n.ul,{children:[`
`,(0,h.jsxs)(n.li,{children:[`the `,(0,h.jsx)(n.code,{children:`href`}),` points to another origin,`]}),`
`,(0,h.jsxs)(n.li,{children:[(0,h.jsx)(n.code,{children:`target`}),` is set to anything other than `,(0,h.jsx)(n.code,{children:`"_self"`}),`,`]}),`
`,(0,h.jsxs)(n.li,{children:[(0,h.jsx)(n.code,{children:`download`}),` is set, or`]}),`
`,(0,h.jsx)(n.li,{children:`the user opens the link in a new tab or window (modifier-click, middle-click).`}),`
`]}),`
`,(0,h.jsxs)(n.p,{children:[(0,h.jsx)(n.code,{children:`RouterProvider`}),` is React Aria's; see
`,(0,h.jsx)(n.a,{href:`https://react-spectrum.adobe.com/react-aria/routing.html`,rel:`nofollow`,children:`React Aria's routing guide`}),` for other
routers and for typing router options.`]})]})}function p(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,h.jsx)(t,{...e,children:(0,h.jsx)(f,{...e})}):f(e)}function m(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var h;function g(){return(g=e((()=>{h=n(),r(),i(),o(),c(),u()})))()}g();export{p as default};