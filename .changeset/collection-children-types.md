---
"@atomicjolt/atomic-elements": minor
---

Collection components now accept any React children, not only `Item` and `Section` elements: items rendered conditionally (`{isAdmin && <Item>Delete</Item>}`), mapped arrays, fragments and components that render items type-check. This applies to `Menu`, `IconMenu`, `ListBox`, `ComboBox`, `CustomSelect`, `Tabs.List`, `ChipGroupField.List` and `Section`. A function child of a collection or a `Section` now gets the type of the objects in its `items`; in a `Section` it was `any`.

`Menu` and `IconMenu` now accept `className` and `style` as functions of the menu's focus state, `{ isFocused, isFocusVisible }`, as well as plain values; the new `MenuRenderProps` type describes those values. `IconMenu` passes `className` and `style` on to its menu.

`ListBox` now applies `style` to its list; it was ignored.
