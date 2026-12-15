---
"@atomicjolt/atomic-elements": patch
---

A `Popover` no longer shows for a frame in the wrong place as it opens. A menu or listbox inside lays out its items a frame after the popover first renders, so React Aria first placed the popover for an empty one and then moved it, often flipping it above its trigger. The popover now stays transparent until its position holds still from one animation frame to the next (at most ten frames), then scales in. It stays focusable meanwhile, so a menu still focuses its first item as it opens.
