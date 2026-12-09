import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Ct as t,at as n,et as r,ot as i,st as a}from"./iframe-okUocIUP.js";import{a as o,r as s,t as c}from"./Collection-BKq7I9QH.js";import{n as l,t as u}from"./CustomSelect.component-D25KFLpj.js";import{n as d,t as f}from"./Example-EcfdvcE-.js";function p(e){let t={a:`a`,blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,strong:`strong`,...a(),...e.components};return f||h(`Example`,!1),f.Code||h(`Example.Code`,!0),f.Rendered||h(`Example.Rendered`,!0),(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(r,{title:`Guides/Collections`}),`
`,(0,g.jsx)(t.h1,{id:`collections`,children:`Collections`}),`
`,(0,g.jsxs)(t.p,{children:[`Many components display a list of items: `,(0,g.jsx)(t.code,{children:`CustomSelect`}),`, `,(0,g.jsx)(t.code,{children:`MultiSelect`}),`, `,(0,g.jsx)(t.code,{children:`ComboBox`}),`, `,(0,g.jsx)(t.code,{children:`ListBox`}),`,
`,(0,g.jsx)(t.code,{children:`Menu`}),` and `,(0,g.jsx)(t.code,{children:`IconMenu`}),`. They all describe their items the same way, using the
`,(0,g.jsx)(t.a,{href:`https://react-spectrum.adobe.com/react-stately/collections.html`,rel:`nofollow`,children:`React Aria collection API`}),`:
`,(0,g.jsx)(t.code,{children:`<Item>`}),` and `,(0,g.jsx)(t.code,{children:`<Section>`}),` elements, or an `,(0,g.jsx)(t.code,{children:`items`}),` array with a render function.`]}),`
`,(0,g.jsxs)(t.p,{children:[(0,g.jsx)(t.code,{children:`Item`}),` and `,(0,g.jsx)(t.code,{children:`Section`}),` only describe the data. Each component decides how to render them, so the
same markup works in a select, a menu or a list box. `,(0,g.jsx)(t.code,{children:`Table`}),` and `,(0,g.jsx)(t.code,{children:`Tabs`}),` are built on the same
collection system but use their own part components (`,(0,g.jsx)(t.code,{children:`Table.Row`}),`, `,(0,g.jsx)(t.code,{children:`Tabs.Tab`}),`); see their Storybook
pages.`]}),`
`,(0,g.jsx)(t.h2,{id:`static-collections`,children:`Static collections`}),`
`,(0,g.jsx)(t.p,{children:`When the items are known ahead of time, write them as children:`}),`
`,(0,g.jsxs)(f,{children:[(0,g.jsx)(f.Rendered,{children:(0,g.jsxs)(u,{label:`Student`,children:[(0,g.jsx)(c,{id:`david`,children:`David`}),(0,g.jsx)(c,{id:`sam`,children:`Sam`}),(0,g.jsx)(c,{id:`jane`,children:`Jane`})]})}),(0,g.jsx)(f.Code,{children:(0,g.jsx)(t.pre,{children:(0,g.jsx)(t.code,{className:`language-tsx`,children:`<CustomSelect label="Student">
  <Item id="david">David</Item>
  <Item id="sam">Sam</Item>
  <Item id="jane">Jane</Item>
</CustomSelect>
`})})})]}),`
`,(0,g.jsx)(t.h3,{id:`item-ids`,children:`Item IDs`}),`
`,(0,g.jsxs)(t.p,{children:[`Give every item a unique `,(0,g.jsx)(t.code,{children:`id`}),`. It identifies the item in selection props and is what event
handlers receive:`]}),`
`,(0,g.jsx)(t.pre,{children:(0,g.jsx)(t.code,{className:`language-tsx`,children:`import { useState } from "react";
import { CustomSelect, Item, type Key } from "@atomicjolt/atomic-elements";

const [student, setStudent] = useState<Key | null>("sam");

<CustomSelect
  label="Student"
  selectedKey={student}
  onSelectionChange={setStudent}
>
  <Item id="david">David</Item>
  <Item id="sam">Sam</Item>
  <Item id="jane">Jane</Item>
</CustomSelect>
`})}),`
`,(0,g.jsxs)(t.p,{children:[`Components that allow several selections, such as `,(0,g.jsx)(t.code,{children:`MultiSelect`}),`, use `,(0,g.jsx)(t.code,{children:`selectedKeys`}),` /
`,(0,g.jsx)(t.code,{children:`onSelectionChange`}),` with a set of ids instead. Menus call `,(0,g.jsx)(t.code,{children:`onAction(id)`}),` when an item is chosen.`]}),`
`,(0,g.jsx)(t.h3,{id:`selecting-several-items`,children:`Selecting several items`}),`
`,(0,g.jsxs)(t.p,{children:[(0,g.jsx)(t.code,{children:`ListBox`}),`, `,(0,g.jsx)(t.code,{children:`Table`}),` and other components with `,(0,g.jsx)(t.code,{children:`selectionMode="multiple"`}),` take `,(0,g.jsx)(t.code,{children:`selectedKeys`}),` and
call `,(0,g.jsx)(t.code,{children:`onSelectionChange`}),` with a `,(0,g.jsx)(t.code,{children:`Selection`}),`: either a `,(0,g.jsx)(t.code,{children:`Set`}),` of ids, or the string `,(0,g.jsx)(t.code,{children:`"all"`}),` when the
user selects everything (with a table's select-all checkbox, or Ctrl/Cmd+A). `,(0,g.jsx)(t.code,{children:`"all"`}),` means every
item in the collection you passed, so if you filter the items first, it's every item that's
showing:`]}),`
`,(0,g.jsx)(t.pre,{children:(0,g.jsx)(t.code,{className:`language-tsx`,children:`import { useState } from "react";
import { ListBox, Item, type Selection } from "@atomicjolt/atomic-elements";

const [selected, setSelected] = useState<Selection>(new Set());

// The ids to act on, whichever form the selection is in.
const selectedIds =
  selected === "all" ? visibleStudents.map((s) => s.id) : [...selected];

<ListBox
  aria-label="Students"
  selectionMode="multiple"
  items={visibleStudents}
  selectedKeys={selected}
  onSelectionChange={setSelected}
>
  {(student) => <Item id={student.id}>{student.name}</Item>}
</ListBox>
`})}),`
`,(0,g.jsxs)(t.p,{children:[`Besides `,(0,g.jsx)(t.code,{children:`Key`}),` and `,(0,g.jsx)(t.code,{children:`Selection`}),`, the package exports the other collection types its props use:
`,(0,g.jsx)(t.code,{children:`SelectionMode`}),`, `,(0,g.jsx)(t.code,{children:`SelectionBehavior`}),`, `,(0,g.jsx)(t.code,{children:`SortDescriptor`}),` (for `,(0,g.jsx)(t.code,{children:`Table`}),`'s `,(0,g.jsx)(t.code,{children:`sortDescriptor`}),`) and
`,(0,g.jsx)(t.code,{children:`SortDirection`}),`.`]}),`
`,(0,g.jsxs)(t.blockquote,{children:[`
`,(0,g.jsx)(t.p,{children:(0,g.jsx)(t.strong,{children:`Upgrading from v2`})}),`
`,(0,g.jsxs)(t.p,{children:[`Items used to be identified by React's `,(0,g.jsx)(t.code,{children:`key`}),` prop. Use `,(0,g.jsx)(t.code,{children:`id`}),` instead; see
`,(0,g.jsx)(t.a,{href:`https://atomicjolt.github.io/atomic-libs/elements/Migrating#collection-components`,rel:`nofollow`,children:`Migrating`}),`.`]}),`
`]}),`
`,(0,g.jsx)(t.h3,{id:`sections`,children:`Sections`}),`
`,(0,g.jsxs)(t.p,{children:[`Group items by wrapping them in `,(0,g.jsx)(t.code,{children:`<Section>`}),`:`]}),`
`,(0,g.jsxs)(f,{children:[(0,g.jsx)(f.Rendered,{children:(0,g.jsxs)(u,{label:`Participant`,children:[(0,g.jsxs)(s,{title:`People`,children:[(0,g.jsx)(c,{id:`david`,children:`David`}),(0,g.jsx)(c,{id:`sam`,children:`Sam`}),(0,g.jsx)(c,{id:`jane`,children:`Jane`})]}),(0,g.jsxs)(s,{title:`Animals`,children:[(0,g.jsx)(c,{id:`aardvark`,children:`Aardvark`}),(0,g.jsx)(c,{id:`kangaroo`,children:`Kangaroo`}),(0,g.jsx)(c,{id:`snake`,children:`Snake`})]})]})}),(0,g.jsx)(f.Code,{children:(0,g.jsx)(t.pre,{children:(0,g.jsx)(t.code,{className:`language-tsx`,children:`<CustomSelect label="Participant">
  <Section title="People">
    <Item id="david">David</Item>
    <Item id="sam">Sam</Item>
    <Item id="jane">Jane</Item>
  </Section>
  <Section title="Animals">
    <Item id="aardvark">Aardvark</Item>
    <Item id="kangaroo">Kangaroo</Item>
    <Item id="snake">Snake</Item>
  </Section>
</CustomSelect>
`})})})]}),`
`,(0,g.jsx)(t.h2,{id:`dynamic-collections`,children:`Dynamic collections`}),`
`,(0,g.jsxs)(t.p,{children:[`When the items come from data, pass the array as `,(0,g.jsx)(t.code,{children:`items`}),` and a render function as the child:`]}),`
`,(0,g.jsx)(t.pre,{children:(0,g.jsx)(t.code,{className:`language-tsx`,children:`const [animals, setAnimals] = useState([
  { id: "aardvark", name: "Aardvark" },
  { id: "kangaroo", name: "Kangaroo" },
  { id: "snake", name: "Snake" },
]);

<CustomSelect label="Animal" items={animals}>
  {(animal) => <Item id={animal.id}>{animal.name}</Item>}
</CustomSelect>
`})}),`
`,(0,g.jsxs)(t.blockquote,{children:[`
`,(0,g.jsx)(t.p,{children:(0,g.jsxs)(t.strong,{children:[(0,g.jsx)(t.code,{children:`items`}),` must be objects`]})}),`
`,(0,g.jsxs)(t.p,{children:[`The collection caches rendered items in a `,(0,g.jsx)(t.code,{children:`WeakMap`}),` keyed by the item, and a `,(0,g.jsx)(t.code,{children:`WeakMap`}),` only
accepts objects. An array of strings throws:`]}),`
`,(0,g.jsx)(t.pre,{children:(0,g.jsx)(t.code,{className:`language-tsx`,children:`// Throws
<CustomSelect items={["David", "Sam", "Jane"]}>
  {(item) => <Item id={item}>{item}</Item>}
</CustomSelect>
`})}),`
`,(0,g.jsxs)(t.p,{children:[`Map the strings to objects first: `,(0,g.jsx)(t.code,{children:`names.map((name) => ({ id: name, name }))`}),`.`]}),`
`]}),`
`,(0,g.jsxs)(t.h3,{id:`why-not-arraymap`,children:[`Why not `,(0,g.jsx)(t.code,{children:`array.map`}),`?`]}),`
`,(0,g.jsx)(t.p,{children:`Mapping the array to children also works:`}),`
`,(0,g.jsx)(t.pre,{children:(0,g.jsx)(t.code,{className:`language-tsx`,children:`<CustomSelect label="Animal">
  {animals.map((animal) => (
    <Item key={animal.id} id={animal.id}>
      {animal.name}
    </Item>
  ))}
</CustomSelect>
`})}),`
`,(0,g.jsxs)(t.p,{children:[`With `,(0,g.jsx)(t.code,{children:`items`}),` and a render function, though, the collection caches each rendered item and only
re-renders the items whose objects changed. That matters for large or frequently updated lists.`]}),`
`,(0,g.jsx)(t.h3,{id:`sections-in-dynamic-collections`,children:`Sections in dynamic collections`}),`
`,(0,g.jsxs)(t.p,{children:[`Sections take their own `,(0,g.jsx)(t.code,{children:`items`}),` and render function:`]}),`
`,(0,g.jsx)(t.pre,{children:(0,g.jsx)(t.code,{className:`language-tsx`,children:`const sections = [
  {
    name: "People",
    items: [{ name: "David" }, { name: "Sam" }, { name: "Jane" }],
  },
  {
    name: "Animals",
    items: [{ name: "Aardvark" }, { name: "Kangaroo" }, { name: "Snake" }],
  },
];

<CustomSelect label="Participant" items={sections}>
  {(section) => (
    <Section id={section.name} title={section.name} items={section.items}>
      {(item) => <Item id={item.name}>{item.name}</Item>}
    </Section>
  )}
</CustomSelect>
`})}),`
`,(0,g.jsx)(t.h3,{id:`managing-list-data`,children:`Managing list data`}),`
`,(0,g.jsxs)(t.p,{children:[`For lists that change (adding, removing, filtering, loading more), Atomic Elements re-exports React
Stately's data hooks: `,(0,g.jsx)(t.code,{children:`useListData`}),`, `,(0,g.jsx)(t.code,{children:`useAsyncList`}),` and `,(0,g.jsx)(t.code,{children:`useTreeData`}),`. They keep the item array,
selection and filter text together:`]}),`
`,(0,g.jsx)(t.pre,{children:(0,g.jsx)(t.code,{className:`language-tsx`,children:`import { CustomSelect, Item, useListData } from "@atomicjolt/atomic-elements";

const list = useListData({
  initialItems: [
    { id: "aardvark", name: "Aardvark" },
    { id: "kangaroo", name: "Kangaroo" },
  ],
});

// Later: list.append({ id: "snake", name: "Snake" }); list.remove("aardvark");

<CustomSelect label="Animal" items={list.items}>
  {(animal) => <Item id={animal.id}>{animal.name}</Item>}
</CustomSelect>
`})}),`
`,(0,g.jsxs)(t.p,{children:[`See the `,(0,g.jsx)(t.a,{href:`https://react-spectrum.adobe.com/react-stately/useListData.html`,rel:`nofollow`,children:`React Stately docs`}),` for
their full APIs.`]}),`
`,(0,g.jsx)(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,g.jsxs)(t.p,{children:[`When an item contains more than plain text (an icon, a badge, formatting), add `,(0,g.jsx)(t.code,{children:`textValue`}),` with a
plain-text version. It's used for type-ahead and read by screen readers:`]}),`
`,(0,g.jsx)(t.pre,{children:(0,g.jsx)(t.code,{className:`language-tsx`,children:`<Menu>
  <Item id="add" textValue="Add">
    <MaterialIcon icon="add" />
    Add
  </Item>
  <Item id="edit" textValue="Edit">
    <MaterialIcon icon="edit" />
    Edit
  </Item>
  <Item id="delete" textValue="Delete">
    <MaterialIcon icon="delete" />
    Delete
  </Item>
</Menu>
`})})]})}function m(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,g.jsx)(t,{...e,children:(0,g.jsx)(p,{...e})}):p(e)}function h(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}var g;function _(){return(_=e((()=>{g=t(),i(),n(),l(),o(),d()})))()}_();export{m as default};