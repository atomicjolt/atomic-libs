---
"@atomicjolt/atomic-elements": minor
---

Card: refresh the look and add a `raised` variant. Cards are now an outlined surface (`background-clr` with a border, larger radius and 16px padding) holding subtle panels, and dividers span the card edge to edge. `variant="raised"` adds a raised background and shadow for use as the surface of a `Popover`. New `Card.Footer` for actions, and new `card-gap`, `card-shadow`, `card-panel-radius` and `card-raised-*` tokens, plus a `background-clr-raised-subtle` semantic token so panels in a raised card stand out from it in dark mode. A `Popover` whose child is a raised card no longer clips the card's shadow. The `card` variant of `Tabs` is now a full card surface (border, radius, shadow) with the tabs across the top and an accent underline on the selected tab.
