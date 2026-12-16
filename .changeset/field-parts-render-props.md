---
"@atomicjolt/atomic-elements": minor
---

The field parts (`Input`, `TextArea`, `Label`, `Message`, `ErrorMessage`) now take `className` and `style` as values or as functions, like the other components. `Label`, `Message` and `ErrorMessage` now apply `style` and pass the other HTML attributes they accept (such as `title`, `aria-*` and event handlers) to their element, where they used to drop them. `Divider`, `Loading` and `ToggleSwitch` now accept `style` and a function `className` in their types; they already handled both.

`ElementWrapper` takes an optional second parameter for the element's own attributes type, such as `React.InputHTMLAttributes<HTMLInputElement>`.

Removed unused types: `BaseProps`, `PresentationProps`, `ElementWrapperProps`, `HasClassName`, `HasChildren`, `CanHaveVariant` and `PaginationDescriptor`. Use `DomProps`, `RenderStyleProps`, `ElementWrapper` and `HasVariant` instead. `IconMenu` no longer accepts `className` or `size`, and `ToolTipTrigger` no longer accepts `className`: none of them had any effect.
