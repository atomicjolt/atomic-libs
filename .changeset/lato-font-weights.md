---
"@atomicjolt/atomic-elements": patch
---

The theme's font weights match Lato's: `font-weight-light` is 300 (was 200), and `font-weight-medium` is 400 (was 500; Lato has no 500). Text looks the same, since browsers already used those weights. If your theme uses a font with a 500 weight, set `font-weight-medium` to 500.
