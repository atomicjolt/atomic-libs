import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{T as t,f as n,kt as r,lt as i}from"./iframe-CBLuKBTp.js";import{n as a,t as o}from"./MaterialIcon.component-Bf3uwN3T.js";import{n as s,t as c}from"./Flex.component-B_DaoE8L.js";import{n as l,t as u}from"./Button.component-P_5TSFwZ.js";import{n as d,t as f}from"./Table.component-BCPKHnqi.js";import{n as p,t as m}from"./Text.component-Bzx0UQnD.js";import{n as h,t as g}from"./Pagination.component-BPM-HTsP.js";import{p as _,w as v,y}from"./helpers-BR_MiSuH.js";var b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V;function H(){return(H=e((()=>{b=r(),d(),n(),s(),l(),a(),h(),p(),v(),x=i(),{fn:S}=__STORYBOOK_MODULE_TEST__,C=[`charizard`,`blastoise`,`venusaur`,`pikachu`],w={title:`Content/Table`,component:f,subcomponents:{"Table.Column":f.Column,"Table.Body":f.Body,"Table.Row":f.Row,"Table.Bottom":f.Bottom},parameters:{cssprops:{table:t}},argTypes:{allowsExpandableRows:{table:{disable:!0}},...y,..._,defaultSelectedKeys:{..._.defaultSelectedKeys,options:C},selectedKeys:{..._.selectedKeys,options:C},disabledKeys:{..._.disabledKeys,options:C},disallowEmptySelection:{control:`boolean`,description:`Whether the selection can be emptied once a row is selected.`,table:{category:`Selection`}},isSticky:{control:`boolean`},hasBottom:{description:`Whether the table has a bottom content`,control:`boolean`},children:{control:!1},sortDescriptor:{description:`The current sort descriptor, if any`},onCellAction:{description:`Fires when the user interacts with a cell`,table:{category:`Events`}},onRowAction:{description:`Fires when the user interacts with a row`,table:{category:`Events`}},onSortChange:{description:`Fires when the user changes the sort descriptor`,table:{category:`Events`}},onSearchChange:{description:`Fires when the user changes search descriptor`,table:{category:`Events`}},striped:{description:`Whether the table should have striped rows`,control:`select`,options:[`even`,`odd`]},sortVisibility:{control:`select`,options:[`always`,`selected`]}}},T={args:{"aria-label":`Pokemon`,onCellAction:S(),onRowAction:S(),onSortChange:S(),onSearchChange:S(),children:[(0,x.jsxs)(f.Header,{children:[(0,x.jsx)(f.Column,{isRowHeader:!0,children:`Name`}),(0,x.jsx)(f.Column,{children:`Type`}),(0,x.jsx)(f.Column,{children:`Level`})]},`header`),(0,x.jsxs)(f.Body,{children:[(0,x.jsxs)(f.Row,{id:`charizard`,children:[(0,x.jsx)(f.Cell,{children:`Charizard`}),(0,x.jsx)(f.Cell,{children:`Fire, Flying`}),(0,x.jsx)(f.Cell,{children:`67`})]}),(0,x.jsxs)(f.Row,{id:`blastoise`,children:[(0,x.jsx)(f.Cell,{children:`Blastoise`}),(0,x.jsx)(f.Cell,{children:`Water`}),(0,x.jsx)(f.Cell,{children:`56`})]}),(0,x.jsxs)(f.Row,{id:`venusaur`,children:[(0,x.jsx)(f.Cell,{children:`Venusaur`}),(0,x.jsx)(f.Cell,{children:`Grass, Poison`}),(0,x.jsx)(f.Cell,{children:`83`})]}),(0,x.jsxs)(f.Row,{id:`pikachu`,children:[(0,x.jsx)(f.Cell,{children:`Pikachu`}),(0,x.jsx)(f.Cell,{children:`Electric`}),(0,x.jsx)(f.Cell,{children:`100`})]})]},`body`)]}},E={args:{"aria-label":`Pokemon stats`,children:[(0,x.jsxs)(f.Header,{children:[(0,x.jsxs)(f.Column,{title:`Basic Info`,showDivider:!0,children:[(0,x.jsx)(f.Column,{id:`name`,isRowHeader:!0,children:`Name`}),(0,x.jsx)(f.Column,{id:`type`,showDivider:!0,children:`Type`})]}),(0,x.jsxs)(f.Column,{title:`Stats`,children:[(0,x.jsx)(f.Column,{id:`hp`,showDivider:!0,children:`HP`}),(0,x.jsx)(f.Column,{id:`attack`,showDivider:!0,children:`Attack`}),(0,x.jsx)(f.Column,{id:`defense`,children:`Defense`})]})]},`header`),(0,x.jsxs)(f.Body,{children:[(0,x.jsxs)(f.Row,{children:[(0,x.jsx)(f.Cell,{children:`Charizard`}),(0,x.jsx)(f.Cell,{children:`Fire, Flying`}),(0,x.jsx)(f.Cell,{children:`78`}),(0,x.jsx)(f.Cell,{children:`84`}),(0,x.jsx)(f.Cell,{children:`78`})]},`1`),(0,x.jsxs)(f.Row,{children:[(0,x.jsx)(f.Cell,{children:`Blastoise`}),(0,x.jsx)(f.Cell,{children:`Water`}),(0,x.jsx)(f.Cell,{children:`79`}),(0,x.jsx)(f.Cell,{children:`83`}),(0,x.jsx)(f.Cell,{children:`100`})]},`2`),(0,x.jsxs)(f.Row,{children:[(0,x.jsx)(f.Cell,{children:`Venusaur`}),(0,x.jsx)(f.Cell,{children:`Grass, Poison`}),(0,x.jsx)(f.Cell,{children:`80`}),(0,x.jsx)(f.Cell,{children:`82`}),(0,x.jsx)(f.Cell,{children:`83`})]},`3`),(0,x.jsxs)(f.Row,{children:[(0,x.jsx)(f.Cell,{children:`Pikachu`}),(0,x.jsx)(f.Cell,{children:`Electric`}),(0,x.jsx)(f.Cell,{children:`35`}),(0,x.jsx)(f.Cell,{children:`55`}),(0,x.jsx)(f.Cell,{children:`40`})]},`4`)]},`body`)]}},D={args:{...T.args,selectionMode:`multiple`}},O={args:{...T.args,selectionMode:`single`}},k={render:e=>{let[t,n]=(0,b.useState)({column:`name`,direction:`descending`}),r=[{name:`Charizard`,type:`Fire, Flying`,level:`67`},{name:`Blastoise`,type:`Water`,level:`56`},{name:`Venusaur`,type:`Grass, Poison`,level:`83`},{name:`Pikachu`,type:`Electric`,level:`100`}].sort((e,n)=>{let r=t.column,i=e[r].localeCompare(n[r],void 0,{numeric:!0});return t.direction===`descending`?-i:i});return(0,x.jsxs)(f,{...e,sortDescriptor:t,onSortChange:n,children:[(0,x.jsxs)(f.Header,{children:[(0,x.jsx)(f.Column,{id:`name`,isRowHeader:!0,allowsSorting:!0,children:`Name`}),(0,x.jsx)(f.Column,{id:`type`,allowsSorting:!0,children:`Type`}),(0,x.jsx)(f.Column,{id:`level`,allowsSorting:!0,children:`Level`})]}),(0,x.jsx)(f.Body,{items:r,children:e=>(0,x.jsxs)(f.Row,{id:e.name,children:[(0,x.jsx)(f.Cell,{children:e.name}),(0,x.jsx)(f.Cell,{children:e.type}),(0,x.jsx)(f.Cell,{children:e.level})]})})]})},args:{"aria-label":`Sortable Pokemon`}},A={render:e=>{let[t,n]=(0,b.useState)({column:`name`,search:`Chariz`}),r=[{name:`Charizard`,type:`Fire, Flying`,level:`67`},{name:`Blastoise`,type:`Water`,level:`56`},{name:`Venusaur`,type:`Grass, Poison`,level:`83`},{name:`Pikachu`,type:`Electric`,level:`100`}].filter(e=>!t.search||!t.column||e[t.column].toLowerCase().includes(t.search.toLowerCase()));return(0,x.jsxs)(f,{searchDescriptor:t,onSearchChange:n,...e,children:[(0,x.jsxs)(f.Header,{children:[(0,x.jsx)(f.Column,{id:`name`,allowsSearching:!0,isRowHeader:!0,children:`Name`}),(0,x.jsx)(f.Column,{id:`type`,allowsSearching:!0,width:200,children:`Type`}),(0,x.jsx)(f.Column,{id:`level`,width:100,children:`Level`})]}),(0,x.jsx)(f.Body,{items:r,children:e=>(0,x.jsxs)(f.Row,{id:e.name,children:[(0,x.jsx)(f.Cell,{children:e.name}),(0,x.jsx)(f.Cell,{children:e.type}),(0,x.jsx)(f.Cell,{children:e.level})]})})]})},args:{"aria-label":`Table with searching`}},j={args:{"aria-label":`Pokemon`,sortDescriptor:{column:`name`,direction:`descending`},sortVisibility:`always`,icons:{searchClose:`close`,searchOpen:`search`,sortAscending:`arrow_upward`,sortDescending:`arrow_downward`,sortNeutral:`sort`},children:[(0,x.jsxs)(f.Header,{children:[(0,x.jsx)(f.Column,{id:`name`,isRowHeader:!0,allowsSorting:!0,children:`Name`}),(0,x.jsx)(f.Column,{id:`type`,allowsSorting:!0,children:`Type`}),(0,x.jsx)(f.Column,{id:`level`,allowsSorting:!0,children:`Level`})]},`header`),(0,x.jsxs)(f.Body,{children:[(0,x.jsxs)(f.Row,{children:[(0,x.jsx)(f.Cell,{children:`Charizard`}),(0,x.jsx)(f.Cell,{children:`Fire, Flying`}),(0,x.jsx)(f.Cell,{children:`67`})]}),(0,x.jsxs)(f.Row,{children:[(0,x.jsx)(f.Cell,{children:`Blastoise`}),(0,x.jsx)(f.Cell,{children:`Water`}),(0,x.jsx)(f.Cell,{children:`56`})]}),(0,x.jsxs)(f.Row,{children:[(0,x.jsx)(f.Cell,{children:`Venusaur`}),(0,x.jsx)(f.Cell,{children:`Grass, Poison`}),(0,x.jsx)(f.Cell,{children:`83`})]}),(0,x.jsxs)(f.Row,{children:[(0,x.jsx)(f.Cell,{children:`Pikachu`}),(0,x.jsx)(f.Cell,{children:`Electric`}),(0,x.jsx)(f.Cell,{children:`100`})]})]},`body`)]}},M={args:{...T.args,children:[(0,x.jsxs)(f.Header,{children:[(0,x.jsx)(f.Column,{isRowHeader:!0,children:`Name`}),(0,x.jsx)(f.Column,{children:`Type`}),(0,x.jsx)(f.Column,{children:`Level`})]},`header`),(0,x.jsx)(f.Body,{isLoading:!0,loadingRows:8},`body`)]}},N={render:e=>(0,x.jsx)(f.Skeleton,{...e}),args:{rows:10,columns:3}},P={...T,args:{"aria-label":`Empty table`,children:[(0,x.jsxs)(f.Header,{children:[(0,x.jsx)(f.Column,{isRowHeader:!0,children:`Name`}),(0,x.jsx)(f.Column,{children:`Type`}),(0,x.jsx)(f.Column,{children:`Level`})]},`header`),(0,x.jsx)(f.Body,{renderEmpty:(0,x.jsx)(c,{$justify:`center`,children:`There are no rows available!`})},`body`)]}},F={...T,render:e=>(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(f,{...e}),(0,x.jsx)(f.Bottom,{isSticky:e.isSticky,children:(0,x.jsx)(c,{$align:`center`,$height:`100%`,$pl:`var(--table-padding-horz)`,children:(0,x.jsxs)(u,{variant:`secondary`,children:[(0,x.jsx)(o,{icon:`add`}),`Add Pokemon`]})})})]}),args:{...T.args,hasBottom:!0}},I={...T,render:e=>(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(f,{...e}),(0,x.jsx)(f.Bottom,{isSticky:e.isSticky,children:(0,x.jsx)(c,{$align:`center`,$justify:`end`,$height:`100%`,$pr:`var(--table-padding-horz)`,children:(0,x.jsx)(g,{children:(0,x.jsxs)(c,{$align:`center`,children:[(0,x.jsx)(g.FirstPage,{}),(0,x.jsx)(g.PrevPage,{}),(0,x.jsx)(g.CurrentPage,{}),(0,x.jsx)(g.NextPage,{}),(0,x.jsx)(g.LastPage,{})]})})})})]}),args:{...T.args,hasBottom:!0}},L={...T,decorators:[e=>(0,x.jsx)(`div`,{style:{width:`800px`,overflow:`auto`},children:(0,x.jsx)(e,{})})],args:{...T.args,children:[(0,x.jsxs)(f.Header,{children:[(0,x.jsx)(f.Column,{isRowHeader:!0,showDivider:!0,width:100,children:`Name`}),(0,x.jsx)(f.Column,{children:`Type`}),(0,x.jsx)(f.Column,{children:`Level`}),(0,x.jsx)(f.Column,{children:`HP`}),(0,x.jsx)(f.Column,{children:`Attack`}),(0,x.jsx)(f.Column,{children:`Defense`})]},`header`),(0,x.jsxs)(f.Body,{children:[(0,x.jsxs)(f.Row,{children:[(0,x.jsx)(f.Cell,{children:`Charizard`}),(0,x.jsx)(f.Cell,{children:`Fire, Flying`}),(0,x.jsx)(f.Cell,{children:`67`}),(0,x.jsx)(f.Cell,{children:`78`}),(0,x.jsx)(f.Cell,{children:`84`}),(0,x.jsx)(f.Cell,{children:`78`})]},`1`),(0,x.jsxs)(f.Row,{children:[(0,x.jsx)(f.Cell,{children:`Blastoise`}),(0,x.jsx)(f.Cell,{children:`Water`}),(0,x.jsx)(f.Cell,{children:`56`}),(0,x.jsx)(f.Cell,{children:`79`}),(0,x.jsx)(f.Cell,{children:`83`}),(0,x.jsx)(f.Cell,{children:`100`})]},`2`),(0,x.jsxs)(f.Row,{children:[(0,x.jsx)(f.Cell,{children:`Venusaur`}),(0,x.jsx)(f.Cell,{children:`Grass, Poison`}),(0,x.jsx)(f.Cell,{children:`83`}),(0,x.jsx)(f.Cell,{children:`80`}),(0,x.jsx)(f.Cell,{children:`82`}),(0,x.jsx)(f.Cell,{children:`83`})]},`3`),(0,x.jsxs)(f.Row,{children:[(0,x.jsx)(f.Cell,{children:`Pikachu`}),(0,x.jsx)(f.Cell,{children:`Electric`}),(0,x.jsx)(f.Cell,{children:`100`}),(0,x.jsx)(f.Cell,{children:`35`}),(0,x.jsx)(f.Cell,{children:`55`}),(0,x.jsx)(f.Cell,{children:`40`})]},`4`)]},`body`)],isSticky:!0,style:{width:`1000px`}}},R={...T,args:{...T.args,striped:`odd`}},z={...T,args:{...T.args,children:[(0,x.jsxs)(f.Header,{children:[(0,x.jsx)(f.Column,{isRowHeader:!0,children:`Name`}),(0,x.jsx)(f.Column,{align:`right`,children:`Type`}),(0,x.jsx)(f.Column,{align:`right`,children:`Level`})]},`header`),(0,x.jsxs)(f.Body,{children:[(0,x.jsxs)(f.Row,{children:[(0,x.jsx)(f.Cell,{children:`Charizard`}),(0,x.jsx)(f.Cell,{children:`Fire, Flying`}),(0,x.jsx)(f.Cell,{children:`67`})]}),(0,x.jsxs)(f.Row,{children:[(0,x.jsx)(f.Cell,{children:`Blastoise`}),(0,x.jsx)(f.Cell,{children:`Water`}),(0,x.jsx)(f.Cell,{children:`56`})]}),(0,x.jsxs)(f.Row,{children:[(0,x.jsx)(f.Cell,{children:`Venusaur`}),(0,x.jsx)(f.Cell,{children:`Grass, Poison`}),(0,x.jsx)(f.Cell,{children:`83`})]}),(0,x.jsxs)(f.Row,{children:[(0,x.jsx)(f.Cell,{children:`Pikachu`}),(0,x.jsx)(f.Cell,{children:`Electric`}),(0,x.jsx)(f.Cell,{children:`100`})]})]},`body`)]}},B={...T,args:{...T.args,children:[(0,x.jsxs)(f.Header,{children:[(0,x.jsx)(f.Column,{isRowHeader:!0,children:(0,x.jsx)(m,{$transform:`uppercase`,children:`Name`})}),(0,x.jsx)(f.Column,{children:(0,x.jsx)(m,{$transform:`uppercase`,children:`Type`})}),(0,x.jsx)(f.Column,{children:(0,x.jsx)(m,{$transform:`uppercase`,children:`Level`})})]},`header`),(0,x.jsxs)(f.Body,{children:[(0,x.jsxs)(f.Row,{children:[(0,x.jsx)(f.Cell,{children:`Charizard`}),(0,x.jsx)(f.Cell,{children:`Fire, Flying`}),(0,x.jsx)(f.Cell,{children:`67`})]}),(0,x.jsxs)(f.Row,{children:[(0,x.jsx)(f.Cell,{children:`Blastoise`}),(0,x.jsx)(f.Cell,{children:`Water`}),(0,x.jsx)(f.Cell,{children:`56`})]}),(0,x.jsxs)(f.Row,{children:[(0,x.jsx)(f.Cell,{children:`Venusaur`}),(0,x.jsx)(f.Cell,{children:`Grass, Poison`}),(0,x.jsx)(f.Cell,{children:`83`})]}),(0,x.jsxs)(f.Row,{children:[(0,x.jsx)(f.Cell,{children:`Pikachu`}),(0,x.jsx)(f.Cell,{children:`Electric`}),(0,x.jsx)(f.Cell,{children:`100`})]})]},`body`)]}},V=[`Primary`,`NestedColumns`,`MultipleSelection`,`SingleSelection`,`SortableHeaders`,`SearchableColumns`,`CustomizeIcons`,`LoadingState`,`TableSkeleton`,`RenderEmptyTable`,`WithTableBottom`,`WithPagination`,`StickyRowHeader`,`WithStripedRows`,`WithRightAlignedColumns`,`UpperCaseColumnHeaders`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    "aria-label": "Pokemon",
    onCellAction: fn(),
    onRowAction: fn(),
    onSortChange: fn(),
    onSearchChange: fn(),
    children: [<Table.Header key="header">
        <Table.Column isRowHeader>Name</Table.Column>
        <Table.Column>Type</Table.Column>
        <Table.Column>Level</Table.Column>
      </Table.Header>, <Table.Body key="body">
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
      </Table.Body>]
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    "aria-label": "Pokemon stats",
    children: [<Table.Header key="header">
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
      </Table.Header>, <Table.Body key="body">
        <Table.Row key="1">
          <Table.Cell>Charizard</Table.Cell>
          <Table.Cell>Fire, Flying</Table.Cell>
          <Table.Cell>78</Table.Cell>
          <Table.Cell>84</Table.Cell>
          <Table.Cell>78</Table.Cell>
        </Table.Row>
        <Table.Row key="2">
          <Table.Cell>Blastoise</Table.Cell>
          <Table.Cell>Water</Table.Cell>
          <Table.Cell>79</Table.Cell>
          <Table.Cell>83</Table.Cell>
          <Table.Cell>100</Table.Cell>
        </Table.Row>
        <Table.Row key="3">
          <Table.Cell>Venusaur</Table.Cell>
          <Table.Cell>Grass, Poison</Table.Cell>
          <Table.Cell>80</Table.Cell>
          <Table.Cell>82</Table.Cell>
          <Table.Cell>83</Table.Cell>
        </Table.Row>
        <Table.Row key="4">
          <Table.Cell>Pikachu</Table.Cell>
          <Table.Cell>Electric</Table.Cell>
          <Table.Cell>35</Table.Cell>
          <Table.Cell>55</Table.Cell>
          <Table.Cell>40</Table.Cell>
        </Table.Row>
      </Table.Body>]
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    selectionMode: "multiple"
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    selectionMode: "single"
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [sortDescriptor, setSortDescriptor] = useState<SortDescriptor>({
      column: "name",
      direction: "descending"
    });
    const pokemons: Record<string, string>[] = [{
      name: "Charizard",
      type: "Fire, Flying",
      level: "67"
    }, {
      name: "Blastoise",
      type: "Water",
      level: "56"
    }, {
      name: "Venusaur",
      type: "Grass, Poison",
      level: "83"
    }, {
      name: "Pikachu",
      type: "Electric",
      level: "100"
    }];
    const sortedPokemon = [...pokemons].sort((a, b) => {
      const column = sortDescriptor.column as string;
      const order = a[column].localeCompare(b[column], undefined, {
        numeric: true
      });
      return sortDescriptor.direction === "descending" ? -order : order;
    });
    return <Table {...args} sortDescriptor={sortDescriptor} onSortChange={setSortDescriptor}>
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
          {pokemon => <Table.Row id={pokemon.name}>
              <Table.Cell>{pokemon.name}</Table.Cell>
              <Table.Cell>{pokemon.type}</Table.Cell>
              <Table.Cell>{pokemon.level}</Table.Cell>
            </Table.Row>}
        </Table.Body>
      </Table>;
  },
  args: {
    "aria-label": "Sortable Pokemon"
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: props => {
    const [searchDescriptor, setSearchDescriptor] = useState<SearchDescriptor>({
      column: "name",
      search: "Chariz"
    });
    const pokemons: Record<string, string>[] = [{
      name: "Charizard",
      type: "Fire, Flying",
      level: "67"
    }, {
      name: "Blastoise",
      type: "Water",
      level: "56"
    }, {
      name: "Venusaur",
      type: "Grass, Poison",
      level: "83"
    }, {
      name: "Pikachu",
      type: "Electric",
      level: "100"
    }];
    const filteredPokemon = pokemons.filter(pokemon => {
      if (!searchDescriptor.search || !searchDescriptor.column) return true;
      return pokemon[searchDescriptor.column].toLowerCase().includes(searchDescriptor.search.toLowerCase());
    });
    return <Table searchDescriptor={searchDescriptor} onSearchChange={setSearchDescriptor} {...props}>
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
          {pokemon => <Table.Row id={pokemon.name}>
              <Table.Cell>{pokemon.name}</Table.Cell>
              <Table.Cell>{pokemon.type}</Table.Cell>
              <Table.Cell>{pokemon.level}</Table.Cell>
            </Table.Row>}
        </Table.Body>
      </Table>;
  },
  args: {
    "aria-label": "Table with searching"
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    "aria-label": "Pokemon",
    sortDescriptor: {
      column: "name",
      direction: "descending"
    },
    sortVisibility: "always",
    icons: {
      searchClose: "close",
      searchOpen: "search",
      sortAscending: "arrow_upward",
      sortDescending: "arrow_downward",
      sortNeutral: "sort"
    },
    children: [<Table.Header key="header">
        <Table.Column id="name" isRowHeader allowsSorting>
          Name
        </Table.Column>
        <Table.Column id="type" allowsSorting>
          Type
        </Table.Column>
        <Table.Column id="level" allowsSorting>
          Level
        </Table.Column>
      </Table.Header>, <Table.Body key="body">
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
      </Table.Body>]
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    ...Primary.args,
    children: [<Table.Header key="header">
        <Table.Column isRowHeader>Name</Table.Column>
        <Table.Column>Type</Table.Column>
        <Table.Column>Level</Table.Column>
      </Table.Header>, <Table.Body key="body" isLoading loadingRows={8} />]
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: args => <Table.Skeleton {...args} />,
  args: {
    rows: 10,
    columns: 3
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  ...Primary,
  args: {
    "aria-label": "Empty table",
    children: [<Table.Header key="header">
        <Table.Column isRowHeader>Name</Table.Column>
        <Table.Column>Type</Table.Column>
        <Table.Column>Level</Table.Column>
      </Table.Header>, <Table.Body key="body" renderEmpty={<Flex $justify="center">There are no rows available!</Flex>} />]
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  ...Primary,
  render: args => <>
      <Table {...args} />
      <Table.Bottom isSticky={args.isSticky}>
        <Flex $align="center" $height="100%" $pl="var(--table-padding-horz)">
          <Button variant="secondary">
            <MaterialIcon icon="add" />
            Add Pokemon
          </Button>
        </Flex>
      </Table.Bottom>
    </>,
  args: {
    ...Primary.args,
    hasBottom: true
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  ...Primary,
  render: args => <>
      <Table {...args} />
      <Table.Bottom isSticky={args.isSticky}>
        <Flex $align="center" $justify="end" $height="100%" $pr="var(--table-padding-horz)">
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
    </>,
  args: {
    ...Primary.args,
    hasBottom: true
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  ...Primary,
  decorators: [Story => <div style={{
    width: "800px",
    overflow: "auto"
  }}>
        <Story />
      </div>],
  args: {
    ...Primary.args,
    children: [<Table.Header key="header">
        <Table.Column isRowHeader showDivider width={100}>
          Name
        </Table.Column>
        <Table.Column>Type</Table.Column>
        <Table.Column>Level</Table.Column>
        <Table.Column>HP</Table.Column>
        <Table.Column>Attack</Table.Column>
        <Table.Column>Defense</Table.Column>
      </Table.Header>, <Table.Body key="body">
        <Table.Row key="1">
          <Table.Cell>Charizard</Table.Cell>
          <Table.Cell>Fire, Flying</Table.Cell>
          <Table.Cell>67</Table.Cell>
          <Table.Cell>78</Table.Cell>
          <Table.Cell>84</Table.Cell>
          <Table.Cell>78</Table.Cell>
        </Table.Row>
        <Table.Row key="2">
          <Table.Cell>Blastoise</Table.Cell>
          <Table.Cell>Water</Table.Cell>
          <Table.Cell>56</Table.Cell>
          <Table.Cell>79</Table.Cell>
          <Table.Cell>83</Table.Cell>
          <Table.Cell>100</Table.Cell>
        </Table.Row>
        <Table.Row key="3">
          <Table.Cell>Venusaur</Table.Cell>
          <Table.Cell>Grass, Poison</Table.Cell>
          <Table.Cell>83</Table.Cell>
          <Table.Cell>80</Table.Cell>
          <Table.Cell>82</Table.Cell>
          <Table.Cell>83</Table.Cell>
        </Table.Row>
        <Table.Row key="4">
          <Table.Cell>Pikachu</Table.Cell>
          <Table.Cell>Electric</Table.Cell>
          <Table.Cell>100</Table.Cell>
          <Table.Cell>35</Table.Cell>
          <Table.Cell>55</Table.Cell>
          <Table.Cell>40</Table.Cell>
        </Table.Row>
      </Table.Body>],
    isSticky: true,
    style: {
      width: "1000px"
    }
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  ...Primary,
  args: {
    ...Primary.args,
    striped: "odd"
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  ...Primary,
  args: {
    ...Primary.args,
    children: [<Table.Header key="header">
        <Table.Column isRowHeader>Name</Table.Column>
        <Table.Column align="right">Type</Table.Column>
        <Table.Column align="right">Level</Table.Column>
      </Table.Header>, <Table.Body key="body">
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
      </Table.Body>]
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  ...Primary,
  args: {
    ...Primary.args,
    children: [<Table.Header key="header">
        <Table.Column isRowHeader>
          <Text $transform="uppercase">Name</Text>
        </Table.Column>
        <Table.Column>
          <Text $transform="uppercase">Type</Text>
        </Table.Column>
        <Table.Column>
          <Text $transform="uppercase">Level</Text>
        </Table.Column>
      </Table.Header>, <Table.Body key="body">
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
      </Table.Body>]
  }
}`,...B.parameters?.docs?.source}}}})))()}H();export{j as CustomizeIcons,M as LoadingState,D as MultipleSelection,E as NestedColumns,T as Primary,P as RenderEmptyTable,A as SearchableColumns,O as SingleSelection,k as SortableHeaders,L as StickyRowHeader,N as TableSkeleton,B as UpperCaseColumnHeaders,I as WithPagination,z as WithRightAlignedColumns,R as WithStripedRows,F as WithTableBottom,V as __namedExportsOrder,w as default};