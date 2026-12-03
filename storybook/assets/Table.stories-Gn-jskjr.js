import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{Dt as t,Ot as n,dt as r,j as i,kt as a,n as o,r as s,v as c}from"./iframe-C6lAKzM7.js";import{n as l,t as u}from"./MaterialIcon.component-BbQ5YXTE.js";import{n as d,t as f}from"./Flex.component-CD1qE-wt.js";import{n as p,t as m}from"./Button.component-BGBG2Jmo.js";import{n as h,t as g}from"./Table.component-BXrsMGPN.js";import{n as _,t as v}from"./Text.component-BH66g-zf.js";import{n as y,t as b}from"./Pagination.component-Dx1dyTdk.js";import{C as x,f as S,v as C}from"./helpers-CFTmSY9M.js";var w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W;function G(){return(G=e((()=>{n(),o(),w=t(),h(),c(),d(),p(),l(),y(),_(),x(),T=r(),a(),{fn:E}=__STORYBOOK_MODULE_TEST__,D=[`charizard`,`blastoise`,`venusaur`,`pikachu`],O=s.meta({title:`Content/Table/Table`,component:g,subcomponents:{"Table.Column":g.Column,"Table.Body":g.Body,"Table.Row":g.Row,"Table.Bottom":g.Bottom},parameters:{cssprops:{table:i}},argTypes:{allowsExpandableRows:{table:{disable:!0}},...C,...S,defaultSelectedKeys:{...S.defaultSelectedKeys,options:D},selectedKeys:{...S.selectedKeys,options:D},disabledKeys:{...S.disabledKeys,options:D},disallowEmptySelection:{control:`boolean`,description:`Whether the selection can be emptied once a row is selected.`,table:{category:`Selection`}},isSticky:{control:`boolean`},hasBottom:{description:`Whether the table has a bottom content`,control:`boolean`},children:{control:!1},sortDescriptor:{description:`The current sort descriptor, if any`},onCellAction:{description:`Fires when the user interacts with a cell`,table:{category:`Events`}},onRowAction:{description:`Fires when the user interacts with a row`,table:{category:`Events`}},onSortChange:{description:`Fires when the user changes the sort descriptor`,table:{category:`Events`}},onSearchChange:{description:`Fires when the user changes search descriptor`,table:{category:`Events`}},striped:{description:`Whether the table should have striped rows`,control:`select`,options:[`even`,`odd`]},sortVisibility:{control:`select`,options:[`always`,`selected`]}}}),k=O.story({render:e=>(0,T.jsxs)(g,{...e,children:[(0,T.jsxs)(g.Header,{children:[(0,T.jsx)(g.Column,{isRowHeader:!0,children:`Name`}),(0,T.jsx)(g.Column,{children:`Type`}),(0,T.jsx)(g.Column,{children:`Level`})]}),(0,T.jsxs)(g.Body,{children:[(0,T.jsxs)(g.Row,{id:`charizard`,children:[(0,T.jsx)(g.Cell,{children:`Charizard`}),(0,T.jsx)(g.Cell,{children:`Fire, Flying`}),(0,T.jsx)(g.Cell,{children:`67`})]}),(0,T.jsxs)(g.Row,{id:`blastoise`,children:[(0,T.jsx)(g.Cell,{children:`Blastoise`}),(0,T.jsx)(g.Cell,{children:`Water`}),(0,T.jsx)(g.Cell,{children:`56`})]}),(0,T.jsxs)(g.Row,{id:`venusaur`,children:[(0,T.jsx)(g.Cell,{children:`Venusaur`}),(0,T.jsx)(g.Cell,{children:`Grass, Poison`}),(0,T.jsx)(g.Cell,{children:`83`})]}),(0,T.jsxs)(g.Row,{id:`pikachu`,children:[(0,T.jsx)(g.Cell,{children:`Pikachu`}),(0,T.jsx)(g.Cell,{children:`Electric`}),(0,T.jsx)(g.Cell,{children:`100`})]})]})]}),args:{"aria-label":`Pokemon`,onCellAction:E(),onRowAction:E(),onSortChange:E(),onSearchChange:E()}}),A=O.story({render:e=>(0,T.jsxs)(g,{...e,children:[(0,T.jsxs)(g.Header,{children:[(0,T.jsxs)(g.Column,{title:`Basic Info`,showDivider:!0,children:[(0,T.jsx)(g.Column,{id:`name`,isRowHeader:!0,children:`Name`}),(0,T.jsx)(g.Column,{id:`type`,showDivider:!0,children:`Type`})]}),(0,T.jsxs)(g.Column,{title:`Stats`,children:[(0,T.jsx)(g.Column,{id:`hp`,showDivider:!0,children:`HP`}),(0,T.jsx)(g.Column,{id:`attack`,showDivider:!0,children:`Attack`}),(0,T.jsx)(g.Column,{id:`defense`,children:`Defense`})]})]}),(0,T.jsxs)(g.Body,{children:[(0,T.jsxs)(g.Row,{children:[(0,T.jsx)(g.Cell,{children:`Charizard`}),(0,T.jsx)(g.Cell,{children:`Fire, Flying`}),(0,T.jsx)(g.Cell,{children:`78`}),(0,T.jsx)(g.Cell,{children:`84`}),(0,T.jsx)(g.Cell,{children:`78`})]}),(0,T.jsxs)(g.Row,{children:[(0,T.jsx)(g.Cell,{children:`Blastoise`}),(0,T.jsx)(g.Cell,{children:`Water`}),(0,T.jsx)(g.Cell,{children:`79`}),(0,T.jsx)(g.Cell,{children:`83`}),(0,T.jsx)(g.Cell,{children:`100`})]}),(0,T.jsxs)(g.Row,{children:[(0,T.jsx)(g.Cell,{children:`Venusaur`}),(0,T.jsx)(g.Cell,{children:`Grass, Poison`}),(0,T.jsx)(g.Cell,{children:`80`}),(0,T.jsx)(g.Cell,{children:`82`}),(0,T.jsx)(g.Cell,{children:`83`})]}),(0,T.jsxs)(g.Row,{children:[(0,T.jsx)(g.Cell,{children:`Pikachu`}),(0,T.jsx)(g.Cell,{children:`Electric`}),(0,T.jsx)(g.Cell,{children:`35`}),(0,T.jsx)(g.Cell,{children:`55`}),(0,T.jsx)(g.Cell,{children:`40`})]})]})]}),args:{"aria-label":`Pokemon stats`}}),j=O.story({...k.input,args:{...k.input.args,selectionMode:`multiple`}}),M=O.story({...k.input,args:{...k.input.args,selectionMode:`single`}}),N=O.story({render:e=>{let[t,n]=(0,w.useState)({column:`name`,direction:`descending`}),r=[{name:`Charizard`,type:`Fire, Flying`,level:`67`},{name:`Blastoise`,type:`Water`,level:`56`},{name:`Venusaur`,type:`Grass, Poison`,level:`83`},{name:`Pikachu`,type:`Electric`,level:`100`}].sort((e,n)=>{let r=t.column,i=e[r].localeCompare(n[r],void 0,{numeric:!0});return t.direction===`descending`?-i:i});return(0,T.jsxs)(g,{...e,sortDescriptor:t,onSortChange:n,children:[(0,T.jsxs)(g.Header,{children:[(0,T.jsx)(g.Column,{id:`name`,isRowHeader:!0,allowsSorting:!0,children:`Name`}),(0,T.jsx)(g.Column,{id:`type`,allowsSorting:!0,children:`Type`}),(0,T.jsx)(g.Column,{id:`level`,allowsSorting:!0,children:`Level`})]}),(0,T.jsx)(g.Body,{items:r,children:e=>(0,T.jsxs)(g.Row,{id:e.name,children:[(0,T.jsx)(g.Cell,{children:e.name}),(0,T.jsx)(g.Cell,{children:e.type}),(0,T.jsx)(g.Cell,{children:e.level})]})})]})},args:{"aria-label":`Sortable Pokemon`}}),P=O.story({render:e=>{let[t,n]=(0,w.useState)({column:`name`,search:`Chariz`}),r=[{name:`Charizard`,type:`Fire, Flying`,level:`67`},{name:`Blastoise`,type:`Water`,level:`56`},{name:`Venusaur`,type:`Grass, Poison`,level:`83`},{name:`Pikachu`,type:`Electric`,level:`100`}].filter(e=>!t.search||!t.column||e[t.column].toLowerCase().includes(t.search.toLowerCase()));return(0,T.jsxs)(g,{searchDescriptor:t,onSearchChange:n,...e,children:[(0,T.jsxs)(g.Header,{children:[(0,T.jsx)(g.Column,{id:`name`,allowsSearching:!0,isRowHeader:!0,children:`Name`}),(0,T.jsx)(g.Column,{id:`type`,allowsSearching:!0,width:200,children:`Type`}),(0,T.jsx)(g.Column,{id:`level`,width:100,children:`Level`})]}),(0,T.jsx)(g.Body,{items:r,children:e=>(0,T.jsxs)(g.Row,{id:e.name,children:[(0,T.jsx)(g.Cell,{children:e.name}),(0,T.jsx)(g.Cell,{children:e.type}),(0,T.jsx)(g.Cell,{children:e.level})]})})]})},args:{"aria-label":`Table with searching`}}),F=O.story({render:e=>(0,T.jsxs)(g,{...e,children:[(0,T.jsxs)(g.Header,{children:[(0,T.jsx)(g.Column,{id:`name`,isRowHeader:!0,allowsSorting:!0,children:`Name`}),(0,T.jsx)(g.Column,{id:`type`,allowsSorting:!0,children:`Type`}),(0,T.jsx)(g.Column,{id:`level`,allowsSorting:!0,children:`Level`})]}),(0,T.jsxs)(g.Body,{children:[(0,T.jsxs)(g.Row,{children:[(0,T.jsx)(g.Cell,{children:`Charizard`}),(0,T.jsx)(g.Cell,{children:`Fire, Flying`}),(0,T.jsx)(g.Cell,{children:`67`})]}),(0,T.jsxs)(g.Row,{children:[(0,T.jsx)(g.Cell,{children:`Blastoise`}),(0,T.jsx)(g.Cell,{children:`Water`}),(0,T.jsx)(g.Cell,{children:`56`})]}),(0,T.jsxs)(g.Row,{children:[(0,T.jsx)(g.Cell,{children:`Venusaur`}),(0,T.jsx)(g.Cell,{children:`Grass, Poison`}),(0,T.jsx)(g.Cell,{children:`83`})]}),(0,T.jsxs)(g.Row,{children:[(0,T.jsx)(g.Cell,{children:`Pikachu`}),(0,T.jsx)(g.Cell,{children:`Electric`}),(0,T.jsx)(g.Cell,{children:`100`})]})]})]}),args:{"aria-label":`Pokemon`,sortDescriptor:{column:`name`,direction:`descending`},sortVisibility:`always`,icons:{searchClose:`close`,searchOpen:`search`,sortAscending:`arrow_upward`,sortDescending:`arrow_downward`,sortNeutral:`sort`}}}),I=O.story({render:e=>(0,T.jsxs)(g,{...e,children:[(0,T.jsxs)(g.Header,{children:[(0,T.jsx)(g.Column,{isRowHeader:!0,children:`Name`}),(0,T.jsx)(g.Column,{children:`Type`}),(0,T.jsx)(g.Column,{children:`Level`})]}),(0,T.jsx)(g.Body,{isLoading:!0,loadingRows:8})]}),args:{"aria-label":`Pokemon`}}),L=O.story({render:e=>(0,T.jsxs)(g,{...e,children:[(0,T.jsxs)(g.Header,{children:[(0,T.jsx)(g.Column,{isRowHeader:!0,children:`Name`}),(0,T.jsx)(g.Column,{children:`Type`}),(0,T.jsx)(g.Column,{children:`Level`})]}),(0,T.jsx)(g.Body,{renderEmpty:(0,T.jsx)(f,{$justify:`center`,children:`There are no rows available!`})})]}),args:{"aria-label":`Empty table`}}),R=O.story({render:e=>(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(g,{...e,children:[(0,T.jsxs)(g.Header,{children:[(0,T.jsx)(g.Column,{isRowHeader:!0,children:`Name`}),(0,T.jsx)(g.Column,{children:`Type`}),(0,T.jsx)(g.Column,{children:`Level`})]}),(0,T.jsxs)(g.Body,{children:[(0,T.jsxs)(g.Row,{children:[(0,T.jsx)(g.Cell,{children:`Charizard`}),(0,T.jsx)(g.Cell,{children:`Fire, Flying`}),(0,T.jsx)(g.Cell,{children:`67`})]}),(0,T.jsxs)(g.Row,{children:[(0,T.jsx)(g.Cell,{children:`Blastoise`}),(0,T.jsx)(g.Cell,{children:`Water`}),(0,T.jsx)(g.Cell,{children:`56`})]}),(0,T.jsxs)(g.Row,{children:[(0,T.jsx)(g.Cell,{children:`Venusaur`}),(0,T.jsx)(g.Cell,{children:`Grass, Poison`}),(0,T.jsx)(g.Cell,{children:`83`})]}),(0,T.jsxs)(g.Row,{children:[(0,T.jsx)(g.Cell,{children:`Pikachu`}),(0,T.jsx)(g.Cell,{children:`Electric`}),(0,T.jsx)(g.Cell,{children:`100`})]})]})]}),(0,T.jsx)(g.Bottom,{children:(0,T.jsx)(f,{$align:`center`,$height:`100%`,$pl:`var(--table-padding-horz)`,children:(0,T.jsxs)(m,{variant:`secondary`,children:[(0,T.jsx)(u,{icon:`add`}),`Add Pokemon`]})})})]}),args:{"aria-label":`Pokemon`,hasBottom:!0}}),z=O.story({render:e=>(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(g,{...e,children:[(0,T.jsxs)(g.Header,{children:[(0,T.jsx)(g.Column,{isRowHeader:!0,children:`Name`}),(0,T.jsx)(g.Column,{children:`Type`}),(0,T.jsx)(g.Column,{children:`Level`})]}),(0,T.jsxs)(g.Body,{children:[(0,T.jsxs)(g.Row,{children:[(0,T.jsx)(g.Cell,{children:`Charizard`}),(0,T.jsx)(g.Cell,{children:`Fire, Flying`}),(0,T.jsx)(g.Cell,{children:`67`})]}),(0,T.jsxs)(g.Row,{children:[(0,T.jsx)(g.Cell,{children:`Blastoise`}),(0,T.jsx)(g.Cell,{children:`Water`}),(0,T.jsx)(g.Cell,{children:`56`})]}),(0,T.jsxs)(g.Row,{children:[(0,T.jsx)(g.Cell,{children:`Venusaur`}),(0,T.jsx)(g.Cell,{children:`Grass, Poison`}),(0,T.jsx)(g.Cell,{children:`83`})]}),(0,T.jsxs)(g.Row,{children:[(0,T.jsx)(g.Cell,{children:`Pikachu`}),(0,T.jsx)(g.Cell,{children:`Electric`}),(0,T.jsx)(g.Cell,{children:`100`})]})]})]}),(0,T.jsx)(g.Bottom,{children:(0,T.jsx)(f,{$align:`center`,$justify:`end`,$height:`100%`,$pr:`var(--table-padding-horz)`,children:(0,T.jsx)(b,{children:(0,T.jsxs)(f,{$align:`center`,children:[(0,T.jsx)(b.FirstPage,{}),(0,T.jsx)(b.PrevPage,{}),(0,T.jsx)(b.CurrentPage,{}),(0,T.jsx)(b.NextPage,{}),(0,T.jsx)(b.LastPage,{})]})})})})]}),args:{"aria-label":`Pokemon`,hasBottom:!0}}),B=O.story({decorators:[e=>(0,T.jsx)(`div`,{style:{width:`800px`,overflow:`auto`},children:(0,T.jsx)(e,{})})],render:e=>(0,T.jsxs)(g,{...e,children:[(0,T.jsxs)(g.Header,{children:[(0,T.jsx)(g.Column,{isRowHeader:!0,showDivider:!0,width:100,children:`Name`}),(0,T.jsx)(g.Column,{children:`Type`}),(0,T.jsx)(g.Column,{children:`Level`}),(0,T.jsx)(g.Column,{children:`HP`}),(0,T.jsx)(g.Column,{children:`Attack`}),(0,T.jsx)(g.Column,{children:`Defense`})]}),(0,T.jsxs)(g.Body,{children:[(0,T.jsxs)(g.Row,{children:[(0,T.jsx)(g.Cell,{children:`Charizard`}),(0,T.jsx)(g.Cell,{children:`Fire, Flying`}),(0,T.jsx)(g.Cell,{children:`67`}),(0,T.jsx)(g.Cell,{children:`78`}),(0,T.jsx)(g.Cell,{children:`84`}),(0,T.jsx)(g.Cell,{children:`78`})]}),(0,T.jsxs)(g.Row,{children:[(0,T.jsx)(g.Cell,{children:`Blastoise`}),(0,T.jsx)(g.Cell,{children:`Water`}),(0,T.jsx)(g.Cell,{children:`56`}),(0,T.jsx)(g.Cell,{children:`79`}),(0,T.jsx)(g.Cell,{children:`83`}),(0,T.jsx)(g.Cell,{children:`100`})]}),(0,T.jsxs)(g.Row,{children:[(0,T.jsx)(g.Cell,{children:`Venusaur`}),(0,T.jsx)(g.Cell,{children:`Grass, Poison`}),(0,T.jsx)(g.Cell,{children:`83`}),(0,T.jsx)(g.Cell,{children:`80`}),(0,T.jsx)(g.Cell,{children:`82`}),(0,T.jsx)(g.Cell,{children:`83`})]}),(0,T.jsxs)(g.Row,{children:[(0,T.jsx)(g.Cell,{children:`Pikachu`}),(0,T.jsx)(g.Cell,{children:`Electric`}),(0,T.jsx)(g.Cell,{children:`100`}),(0,T.jsx)(g.Cell,{children:`35`}),(0,T.jsx)(g.Cell,{children:`55`}),(0,T.jsx)(g.Cell,{children:`40`})]})]})]}),args:{"aria-label":`Pokemon`,isSticky:!0,style:{width:`1000px`}}}),V=O.story({...k.input,args:{...k.input.args,striped:`odd`}}),H=O.story({render:e=>(0,T.jsxs)(g,{...e,children:[(0,T.jsxs)(g.Header,{children:[(0,T.jsx)(g.Column,{isRowHeader:!0,children:`Name`}),(0,T.jsx)(g.Column,{align:`right`,children:`Type`}),(0,T.jsx)(g.Column,{align:`right`,children:`Level`})]}),(0,T.jsxs)(g.Body,{children:[(0,T.jsxs)(g.Row,{children:[(0,T.jsx)(g.Cell,{children:`Charizard`}),(0,T.jsx)(g.Cell,{children:`Fire, Flying`}),(0,T.jsx)(g.Cell,{children:`67`})]}),(0,T.jsxs)(g.Row,{children:[(0,T.jsx)(g.Cell,{children:`Blastoise`}),(0,T.jsx)(g.Cell,{children:`Water`}),(0,T.jsx)(g.Cell,{children:`56`})]}),(0,T.jsxs)(g.Row,{children:[(0,T.jsx)(g.Cell,{children:`Venusaur`}),(0,T.jsx)(g.Cell,{children:`Grass, Poison`}),(0,T.jsx)(g.Cell,{children:`83`})]}),(0,T.jsxs)(g.Row,{children:[(0,T.jsx)(g.Cell,{children:`Pikachu`}),(0,T.jsx)(g.Cell,{children:`Electric`}),(0,T.jsx)(g.Cell,{children:`100`})]})]})]}),args:{"aria-label":`Pokemon`}}),U=O.story({render:e=>(0,T.jsxs)(g,{...e,children:[(0,T.jsxs)(g.Header,{children:[(0,T.jsx)(g.Column,{isRowHeader:!0,children:(0,T.jsx)(v,{$transform:`uppercase`,children:`Name`})}),(0,T.jsx)(g.Column,{children:(0,T.jsx)(v,{$transform:`uppercase`,children:`Type`})}),(0,T.jsx)(g.Column,{children:(0,T.jsx)(v,{$transform:`uppercase`,children:`Level`})})]}),(0,T.jsxs)(g.Body,{children:[(0,T.jsxs)(g.Row,{children:[(0,T.jsx)(g.Cell,{children:`Charizard`}),(0,T.jsx)(g.Cell,{children:`Fire, Flying`}),(0,T.jsx)(g.Cell,{children:`67`})]}),(0,T.jsxs)(g.Row,{children:[(0,T.jsx)(g.Cell,{children:`Blastoise`}),(0,T.jsx)(g.Cell,{children:`Water`}),(0,T.jsx)(g.Cell,{children:`56`})]}),(0,T.jsxs)(g.Row,{children:[(0,T.jsx)(g.Cell,{children:`Venusaur`}),(0,T.jsx)(g.Cell,{children:`Grass, Poison`}),(0,T.jsx)(g.Cell,{children:`83`})]}),(0,T.jsxs)(g.Row,{children:[(0,T.jsx)(g.Cell,{children:`Pikachu`}),(0,T.jsx)(g.Cell,{children:`Electric`}),(0,T.jsx)(g.Cell,{children:`100`})]})]})]}),args:{"aria-label":`Pokemon`}}),W=[`Primary`,`NestedColumns`,`MultipleSelection`,`SingleSelection`,`SortableHeaders`,`SearchableColumns`,`CustomizeIcons`,`LoadingState`,`RenderEmptyTable`,`WithTableBottom`,`WithPagination`,`StickyRowHeader`,`WithStripedRows`,`WithRightAlignedColumns`,`UpperCaseColumnHeaders`],k.input.parameters={...k.input.parameters,docs:{...k.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <Table {...args}>
      <Table.Header>
        <Table.Column isRowHeader>Name</Table.Column>
        <Table.Column>Type</Table.Column>
        <Table.Column>Level</Table.Column>
      </Table.Header>
      <Table.Body>
        <Table.Row id="charizard">
          <Table.Cell>Charizard</Table.Cell>
          <Table.Cell>Fire, Flying</Table.Cell>
          <Table.Cell>67</Table.Cell>
        </Table.Row>
        <Table.Row id="blastoise">
          <Table.Cell>Blastoise</Table.Cell>
          <Table.Cell>Water</Table.Cell>
          <Table.Cell>56</Table.Cell>
        </Table.Row>
        <Table.Row id="venusaur">
          <Table.Cell>Venusaur</Table.Cell>
          <Table.Cell>Grass, Poison</Table.Cell>
          <Table.Cell>83</Table.Cell>
        </Table.Row>
        <Table.Row id="pikachu">
          <Table.Cell>Pikachu</Table.Cell>
          <Table.Cell>Electric</Table.Cell>
          <Table.Cell>100</Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table>
  ),
  args: {
    "aria-label": "Pokemon",
    onCellAction: fn(),
    onRowAction: fn(),
    onSortChange: fn(),
    onSearchChange: fn(),
  },
})`,...k.input.parameters?.docs?.source}}},A.input.parameters={...A.input.parameters,docs:{...A.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <Table {...args}>
      <Table.Header>
        <Table.Column title="Basic Info" showDivider>
          <Table.Column id="name" isRowHeader>
            Name
          </Table.Column>
          <Table.Column id="type" showDivider>
            Type
          </Table.Column>
        </Table.Column>
        <Table.Column title="Stats">
          <Table.Column id="hp" showDivider>
            HP
          </Table.Column>
          <Table.Column id="attack" showDivider>
            Attack
          </Table.Column>
          <Table.Column id="defense">Defense</Table.Column>
        </Table.Column>
      </Table.Header>
      <Table.Body>
        <Table.Row>
          <Table.Cell>Charizard</Table.Cell>
          <Table.Cell>Fire, Flying</Table.Cell>
          <Table.Cell>78</Table.Cell>
          <Table.Cell>84</Table.Cell>
          <Table.Cell>78</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>Blastoise</Table.Cell>
          <Table.Cell>Water</Table.Cell>
          <Table.Cell>79</Table.Cell>
          <Table.Cell>83</Table.Cell>
          <Table.Cell>100</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>Venusaur</Table.Cell>
          <Table.Cell>Grass, Poison</Table.Cell>
          <Table.Cell>80</Table.Cell>
          <Table.Cell>82</Table.Cell>
          <Table.Cell>83</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>Pikachu</Table.Cell>
          <Table.Cell>Electric</Table.Cell>
          <Table.Cell>35</Table.Cell>
          <Table.Cell>55</Table.Cell>
          <Table.Cell>40</Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table>
  ),
  args: {
    "aria-label": "Pokemon stats",
  },
})`,...A.input.parameters?.docs?.source}}},j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    selectionMode: "multiple",
  },
})`,...j.input.parameters?.docs?.source}}},M.input.parameters={...M.input.parameters,docs:{...M.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    selectionMode: "single",
  },
})`,...M.input.parameters?.docs?.source}}},N.input.parameters={...N.input.parameters,docs:{...N.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => {
    const [sortDescriptor, setSortDescriptor] = useState<SortDescriptor>({
      column: "name",
      direction: "descending",
    });

    const pokemons: Record<string, string>[] = [
      { name: "Charizard", type: "Fire, Flying", level: "67" },
      { name: "Blastoise", type: "Water", level: "56" },
      { name: "Venusaur", type: "Grass, Poison", level: "83" },
      { name: "Pikachu", type: "Electric", level: "100" },
    ];

    const sortedPokemon = [...pokemons].sort((a, b) => {
      const column = sortDescriptor.column as string;
      const order = a[column].localeCompare(b[column], undefined, {
        numeric: true,
      });
      return sortDescriptor.direction === "descending" ? -order : order;
    });

    return (
      <Table
        {...args}
        sortDescriptor={sortDescriptor}
        onSortChange={setSortDescriptor}
      >
        <Table.Header>
          <Table.Column id="name" isRowHeader allowsSorting>
            Name
          </Table.Column>
          <Table.Column id="type" allowsSorting>
            Type
          </Table.Column>
          <Table.Column id="level" allowsSorting>
            Level
          </Table.Column>
        </Table.Header>
        <Table.Body items={sortedPokemon}>
          {(pokemon) => (
            <Table.Row id={pokemon.name}>
              <Table.Cell>{pokemon.name}</Table.Cell>
              <Table.Cell>{pokemon.type}</Table.Cell>
              <Table.Cell>{pokemon.level}</Table.Cell>
            </Table.Row>
          )}
        </Table.Body>
      </Table>
    );
  },
  args: {
    "aria-label": "Sortable Pokemon",
  },
})`,...N.input.parameters?.docs?.source}}},P.input.parameters={...P.input.parameters,docs:{...P.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (props) => {
    const [searchDescriptor, setSearchDescriptor] = useState<SearchDescriptor>({
      column: "name",
      search: "Chariz",
    });

    const pokemons: Record<string, string>[] = [
      {
        name: "Charizard",
        type: "Fire, Flying",
        level: "67",
      },
      {
        name: "Blastoise",
        type: "Water",
        level: "56",
      },
      {
        name: "Venusaur",
        type: "Grass, Poison",
        level: "83",
      },
      {
        name: "Pikachu",
        type: "Electric",
        level: "100",
      },
    ];

    const filteredPokemon = pokemons.filter((pokemon) => {
      if (!searchDescriptor.search || !searchDescriptor.column) return true;

      return pokemon[searchDescriptor.column]
        .toLowerCase()
        .includes(searchDescriptor.search.toLowerCase());
    });

    return (
      <Table
        searchDescriptor={searchDescriptor}
        onSearchChange={setSearchDescriptor}
        {...props}
      >
        <Table.Header>
          <Table.Column id="name" allowsSearching isRowHeader>
            Name
          </Table.Column>
          <Table.Column id="type" allowsSearching width={200}>
            Type
          </Table.Column>
          <Table.Column id="level" width={100}>
            Level
          </Table.Column>
        </Table.Header>
        <Table.Body items={filteredPokemon}>
          {(pokemon) => (
            <Table.Row id={pokemon.name}>
              <Table.Cell>{pokemon.name}</Table.Cell>
              <Table.Cell>{pokemon.type}</Table.Cell>
              <Table.Cell>{pokemon.level}</Table.Cell>
            </Table.Row>
          )}
        </Table.Body>
      </Table>
    );
  },
  args: {
    "aria-label": "Table with searching",
  },
})`,...P.input.parameters?.docs?.source}}},F.input.parameters={...F.input.parameters,docs:{...F.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <Table {...args}>
      <Table.Header>
        <Table.Column id="name" isRowHeader allowsSorting>
          Name
        </Table.Column>
        <Table.Column id="type" allowsSorting>
          Type
        </Table.Column>
        <Table.Column id="level" allowsSorting>
          Level
        </Table.Column>
      </Table.Header>
      <Table.Body>
        <Table.Row>
          <Table.Cell>Charizard</Table.Cell>
          <Table.Cell>Fire, Flying</Table.Cell>
          <Table.Cell>67</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>Blastoise</Table.Cell>
          <Table.Cell>Water</Table.Cell>
          <Table.Cell>56</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>Venusaur</Table.Cell>
          <Table.Cell>Grass, Poison</Table.Cell>
          <Table.Cell>83</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>Pikachu</Table.Cell>
          <Table.Cell>Electric</Table.Cell>
          <Table.Cell>100</Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table>
  ),
  args: {
    "aria-label": "Pokemon",
    sortDescriptor: {
      column: "name",
      direction: "descending",
    },
    sortVisibility: "always",
    icons: {
      searchClose: "close",
      searchOpen: "search",
      sortAscending: "arrow_upward",
      sortDescending: "arrow_downward",
      sortNeutral: "sort",
    },
  },
})`,...F.input.parameters?.docs?.source}}},I.input.parameters={...I.input.parameters,docs:{...I.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <Table {...args}>
      <Table.Header>
        <Table.Column isRowHeader>Name</Table.Column>
        <Table.Column>Type</Table.Column>
        <Table.Column>Level</Table.Column>
      </Table.Header>
      <Table.Body isLoading loadingRows={8} />
    </Table>
  ),
  args: {
    "aria-label": "Pokemon",
  },
})`,...I.input.parameters?.docs?.source}}},L.input.parameters={...L.input.parameters,docs:{...L.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <Table {...args}>
      <Table.Header>
        <Table.Column isRowHeader>Name</Table.Column>
        <Table.Column>Type</Table.Column>
        <Table.Column>Level</Table.Column>
      </Table.Header>
      <Table.Body
        renderEmpty={
          <Flex $justify="center">There are no rows available!</Flex>
        }
      />
    </Table>
  ),
  args: {
    "aria-label": "Empty table",
  },
})`,...L.input.parameters?.docs?.source}}},R.input.parameters={...R.input.parameters,docs:{...R.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <>
      <Table {...args}>
        <Table.Header>
          <Table.Column isRowHeader>Name</Table.Column>
          <Table.Column>Type</Table.Column>
          <Table.Column>Level</Table.Column>
        </Table.Header>
        <Table.Body>
          <Table.Row>
            <Table.Cell>Charizard</Table.Cell>
            <Table.Cell>Fire, Flying</Table.Cell>
            <Table.Cell>67</Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell>Blastoise</Table.Cell>
            <Table.Cell>Water</Table.Cell>
            <Table.Cell>56</Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell>Venusaur</Table.Cell>
            <Table.Cell>Grass, Poison</Table.Cell>
            <Table.Cell>83</Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell>Pikachu</Table.Cell>
            <Table.Cell>Electric</Table.Cell>
            <Table.Cell>100</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table>
      <Table.Bottom>
        <Flex $align="center" $height="100%" $pl="var(--table-padding-horz)">
          <Button variant="secondary">
            <MaterialIcon icon="add" />
            Add Pokemon
          </Button>
        </Flex>
      </Table.Bottom>
    </>
  ),
  args: {
    "aria-label": "Pokemon",
    hasBottom: true,
  },
})`,...R.input.parameters?.docs?.source}}},z.input.parameters={...z.input.parameters,docs:{...z.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <>
      <Table {...args}>
        <Table.Header>
          <Table.Column isRowHeader>Name</Table.Column>
          <Table.Column>Type</Table.Column>
          <Table.Column>Level</Table.Column>
        </Table.Header>
        <Table.Body>
          <Table.Row>
            <Table.Cell>Charizard</Table.Cell>
            <Table.Cell>Fire, Flying</Table.Cell>
            <Table.Cell>67</Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell>Blastoise</Table.Cell>
            <Table.Cell>Water</Table.Cell>
            <Table.Cell>56</Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell>Venusaur</Table.Cell>
            <Table.Cell>Grass, Poison</Table.Cell>
            <Table.Cell>83</Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell>Pikachu</Table.Cell>
            <Table.Cell>Electric</Table.Cell>
            <Table.Cell>100</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table>
      <Table.Bottom>
        <Flex
          $align="center"
          $justify="end"
          $height="100%"
          $pr="var(--table-padding-horz)"
        >
          <Pagination>
            <Flex $align="center">
              <Pagination.FirstPage />
              <Pagination.PrevPage />
              <Pagination.CurrentPage />
              <Pagination.NextPage />
              <Pagination.LastPage />
            </Flex>
          </Pagination>
        </Flex>
      </Table.Bottom>
    </>
  ),
  args: {
    "aria-label": "Pokemon",
    hasBottom: true,
  },
})`,...z.input.parameters?.docs?.source}}},B.input.parameters={...B.input.parameters,docs:{...B.input.parameters?.docs,source:{originalSource:`meta.story({
  decorators: [
    (Story) => (
      <div style={{ width: "800px", overflow: "auto" }}>
        <Story />
      </div>
    ),
  ],
  render: (args) => (
    <Table {...args}>
      <Table.Header>
        <Table.Column isRowHeader showDivider width={100}>
          Name
        </Table.Column>
        <Table.Column>Type</Table.Column>
        <Table.Column>Level</Table.Column>
        <Table.Column>HP</Table.Column>
        <Table.Column>Attack</Table.Column>
        <Table.Column>Defense</Table.Column>
      </Table.Header>
      <Table.Body>
        <Table.Row>
          <Table.Cell>Charizard</Table.Cell>
          <Table.Cell>Fire, Flying</Table.Cell>
          <Table.Cell>67</Table.Cell>
          <Table.Cell>78</Table.Cell>
          <Table.Cell>84</Table.Cell>
          <Table.Cell>78</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>Blastoise</Table.Cell>
          <Table.Cell>Water</Table.Cell>
          <Table.Cell>56</Table.Cell>
          <Table.Cell>79</Table.Cell>
          <Table.Cell>83</Table.Cell>
          <Table.Cell>100</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>Venusaur</Table.Cell>
          <Table.Cell>Grass, Poison</Table.Cell>
          <Table.Cell>83</Table.Cell>
          <Table.Cell>80</Table.Cell>
          <Table.Cell>82</Table.Cell>
          <Table.Cell>83</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>Pikachu</Table.Cell>
          <Table.Cell>Electric</Table.Cell>
          <Table.Cell>100</Table.Cell>
          <Table.Cell>35</Table.Cell>
          <Table.Cell>55</Table.Cell>
          <Table.Cell>40</Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table>
  ),
  args: {
    "aria-label": "Pokemon",
    isSticky: true,
    style: {
      width: "1000px",
    },
  },
})`,...B.input.parameters?.docs?.source}}},V.input.parameters={...V.input.parameters,docs:{...V.input.parameters?.docs,source:{originalSource:`meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    striped: "odd",
  },
})`,...V.input.parameters?.docs?.source}}},H.input.parameters={...H.input.parameters,docs:{...H.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <Table {...args}>
      <Table.Header>
        <Table.Column isRowHeader>Name</Table.Column>
        <Table.Column align="right">Type</Table.Column>
        <Table.Column align="right">Level</Table.Column>
      </Table.Header>
      <Table.Body>
        <Table.Row>
          <Table.Cell>Charizard</Table.Cell>
          <Table.Cell>Fire, Flying</Table.Cell>
          <Table.Cell>67</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>Blastoise</Table.Cell>
          <Table.Cell>Water</Table.Cell>
          <Table.Cell>56</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>Venusaur</Table.Cell>
          <Table.Cell>Grass, Poison</Table.Cell>
          <Table.Cell>83</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>Pikachu</Table.Cell>
          <Table.Cell>Electric</Table.Cell>
          <Table.Cell>100</Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table>
  ),
  args: {
    "aria-label": "Pokemon",
  },
})`,...H.input.parameters?.docs?.source}}},U.input.parameters={...U.input.parameters,docs:{...U.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <Table {...args}>
      <Table.Header>
        <Table.Column isRowHeader>
          <Text $transform="uppercase">Name</Text>
        </Table.Column>
        <Table.Column>
          <Text $transform="uppercase">Type</Text>
        </Table.Column>
        <Table.Column>
          <Text $transform="uppercase">Level</Text>
        </Table.Column>
      </Table.Header>
      <Table.Body>
        <Table.Row>
          <Table.Cell>Charizard</Table.Cell>
          <Table.Cell>Fire, Flying</Table.Cell>
          <Table.Cell>67</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>Blastoise</Table.Cell>
          <Table.Cell>Water</Table.Cell>
          <Table.Cell>56</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>Venusaur</Table.Cell>
          <Table.Cell>Grass, Poison</Table.Cell>
          <Table.Cell>83</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>Pikachu</Table.Cell>
          <Table.Cell>Electric</Table.Cell>
          <Table.Cell>100</Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table>
  ),
  args: {
    "aria-label": "Pokemon",
  },
})`,...U.input.parameters?.docs?.source}}}})))()}G();export{F as CustomizeIcons,I as LoadingState,j as MultipleSelection,A as NestedColumns,k as Primary,L as RenderEmptyTable,P as SearchableColumns,M as SingleSelection,N as SortableHeaders,B as StickyRowHeader,U as UpperCaseColumnHeaders,z as WithPagination,H as WithRightAlignedColumns,V as WithStripedRows,R as WithTableBottom,W as __namedExportsOrder};