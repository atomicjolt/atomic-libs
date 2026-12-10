import preview from "#.storybook/preview";
import { useState } from "react";
import { expect, fn, waitFor } from "storybook/test";
import { Table } from ".";
import { SortDescriptor } from "react-stately";
import { SearchDescriptor } from "../../../types";
import { table } from "@styles/theme/component";
import { Flex } from "../../Layout/Flex";
import { Button } from "@components/Buttons/Button";
import { MaterialIcon, Pagination, Text } from "@components/index";
import { MultiSelectionArgTypes } from "@sb/helpers";
import { IconButton } from "@components/Buttons/IconButton";
import { useDragAndDrop } from "@components/DragAndDrop/useDragAndDrop";

// Row ids used by the stories, so the selection controls have real keys.
const rowKeys = ["charizard", "blastoise", "venusaur", "pikachu"];

const meta = preview.meta({
  // Table.Skeleton's stories sit next to these, under the "Table" group.
  title: "Content/Table/Table",
  component: Table,
  args: {
    onSelectionChange: fn(),
  },
  subcomponents: {
    "Table.Header": Table.Header,
    "Table.Column": Table.Column,
    "Table.Body": Table.Body,
    "Table.Row": Table.Row,
    "Table.Cell": Table.Cell,
    "Table.Bottom": Table.Bottom,
  },
  parameters: {
    cssprops: { table },
  },
  argTypes: {
    // Row nesting isn't implemented yet (setting it throws).
    allowsExpandableRows: { table: { disable: true } },
    ...MultiSelectionArgTypes,
    defaultSelectedKeys: {
      ...MultiSelectionArgTypes.defaultSelectedKeys,
      options: rowKeys,
    },
    selectedKeys: {
      ...MultiSelectionArgTypes.selectedKeys,
      options: rowKeys,
    },
    disabledKeys: {
      ...MultiSelectionArgTypes.disabledKeys,
      options: rowKeys,
    },
    disallowEmptySelection: {
      control: "boolean",
      description:
        "Whether the selection can be emptied once a row is selected.",
      table: { category: "Selection" },
    },
    isSticky: {
      control: "boolean",
    },
    // Accepted by the type, but Table doesn't use it.
    hasBottom: {
      description: "Whether the table has a bottom content",
      control: "boolean",
    },
    children: {
      control: false,
    },
    sortDescriptor: {
      description: "The current sort descriptor, if any",
    },
    onCellAction: {
      description: "Fires when the user interacts with a cell",
      table: {
        category: "Events",
      },
    },
    onRowAction: {
      description: "Fires when the user interacts with a row",
      table: {
        category: "Events",
      },
    },
    onSortChange: {
      description: "Fires when the user changes the sort descriptor",
      table: {
        category: "Events",
      },
    },
    onSearchChange: {
      description: "Fires when the user changes search descriptor",
      table: {
        category: "Events",
      },
    },
    striped: {
      description: "Whether the table should have striped rows",
      control: "select",
      options: ["even", "odd"],
    },
    sortVisibility: {
      control: "select",
      options: ["always", "selected"],
    },
  },
});

export const Primary = meta.story({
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
});

export const NestedColumns = meta.story({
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
});

export const MultipleSelection = meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    selectionMode: "multiple",
  },
});

export const SingleSelection = meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    selectionMode: "single",
  },
});

export const SortableHeaders = meta.story({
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
});

export const SearchableColumns = meta.story({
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
});

export const CustomizeIcons = meta.story({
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
});

export const LoadingState = meta.story({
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
});

export const RenderEmptyTable = meta.story({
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
});

export const WithTableBottom = meta.story({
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
});

export const WithPagination = meta.story({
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
});

export const StickyRowHeader = meta.story({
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
});

export const WithStripedRows = meta.story({
  ...Primary.input,
  args: {
    ...Primary.input.args,
    striped: "odd",
  },
});

export const WithRightAlignedColumns = meta.story({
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
});

export const UpperCaseColumnHeaders = meta.story({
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
});

const reorderableRows = [
  { id: "charizard", name: "Charizard", type: "Fire, Flying" },
  { id: "blastoise", name: "Blastoise", type: "Water" },
  { id: "venusaur", name: "Venusaur", type: "Grass, Poison" },
  { id: "pikachu", name: "Pikachu", type: "Electric" },
];

/** Rows reorder by dragging them, or with the keyboard: focus a row, press
 * → to reach its drag button, press Enter, Tab to a place and press Enter
 * again. */
export const ReorderableRows = meta.story({
  render: function ReorderableRowsStory(args) {
    const [rows, setRows] = useState(reorderableRows);
    const { dragAndDropHooks } = useDragAndDrop({
      getItems: (keys) =>
        [...keys].map((key) => ({ "text/plain": String(key) })),
      onReorder: (event) => {
        setRows((current) => {
          // Find the boundary in the original rows, since the target can be
          // one of the dragged rows (dropping right next to itself)
          const index = current.findIndex((row) => row.id === event.target.key);
          const boundary =
            event.target.dropPosition === "before" ? index : index + 1;
          const isDragged = (row: { id: string }) => event.keys.has(row.id);
          const dragged = current.filter(isDragged);
          const rest = current.filter((row) => !isDragged(row));
          const at = current
            .slice(0, boundary)
            .filter((row) => !isDragged(row)).length;
          return [...rest.slice(0, at), ...dragged, ...rest.slice(at)];
        });
      },
    });

    return (
      <Table
        {...args}
        aria-label="Reorderable Pokémon"
        dragAndDropHooks={dragAndDropHooks}
      >
        <Table.Header>
          <Table.Column id="drag" width={56} aria-label="Order">
            {""}
          </Table.Column>
          <Table.Column id="name" isRowHeader>
            Name
          </Table.Column>
          <Table.Column id="type">Type</Table.Column>
        </Table.Header>
        <Table.Body items={rows}>
          {(row) => (
            <Table.Row id={row.id}>
              <Table.Cell>
                <IconButton
                  slot="drag"
                  icon="drag_indicator"
                  aria-label={`Drag ${row.name}`}
                />
              </Table.Cell>
              <Table.Cell>{row.name}</Table.Cell>
              <Table.Cell>{row.type}</Table.Cell>
            </Table.Row>
          )}
        </Table.Body>
      </Table>
    );
  },
  play: async ({ canvas, userEvent }) => {
    const rowNames = () =>
      canvas.getAllByRole("rowheader").map((cell) => cell.textContent);

    canvas.getByRole("row", { name: /Charizard/ }).focus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(
      canvas.getByRole("button", { name: "Drag Charizard" })
    ).toHaveFocus();
    await userEvent.keyboard("{Enter}");

    const target = await canvas.findByRole("button", {
      name: "Insert between Blastoise and Venusaur",
    });
    target.focus();
    await userEvent.keyboard("{Enter}");

    await waitFor(() =>
      expect(rowNames()).toEqual([
        "Blastoise",
        "Charizard",
        "Venusaur",
        "Pikachu",
      ])
    );
  },
});
