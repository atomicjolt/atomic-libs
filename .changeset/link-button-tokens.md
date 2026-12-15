---
"@atomicjolt/atomic-elements": patch
---

`Button` with `variant="link"` now reads the `--link-*` tokens (`link-text-clr`, `link-bg-clr`, `link-hover-text-clr`, `link-hover-bg-clr`, `link-text-decoration`) like `Link` does, so theme overrides apply to both. On hover, link buttons now use the link hover color on a transparent background instead of the text color on the hover background.
