---
"@atomicjolt/atomic-elements": minor
---

The `MaterialIcons` and `MaterialSymbols` types now list exactly the names their fonts can draw, generated from Google's official lists. `MaterialSymbols` held the Material Icons list: it now has the 4,321 Material Symbols names. `MaterialIcons` loses 276 names the Material Icons font doesn't have, which rendered as plain text instead of an icon.
