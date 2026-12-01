---
"@atomicjolt/atomic-elements": minor
---

Add a `popup` variant to `Popover`: a padded surface with a border, rounded corners and a shadow, for your own content (a settings panel, a profile card, and so on).

```jsx
<OverlayTrigger>
  <Button>Notifications</Button>
  <Popover variant="popup">…</Popover>
</OverlayTrigger>
```

Restyle it with these theme tokens: `popup-bg-clr`, `popup-border`, `popup-radius`, `popup-shadow` and `popup-padding`. A `Popover` without a variant is unchanged: it still has no visual style of its own.

Also removes the `popover-animation` and `popover-distance` theme tokens. Nothing used them; if your theme overrides them, you can delete those overrides.
