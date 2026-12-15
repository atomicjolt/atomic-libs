---
"@atomicjolt/jsonforms": patch
---

A `format: "date-time"` field with `options.format: "date"` (JSON Forms' way to show a date-time as a date) now shows its date. It used to render the date control, which couldn't read an ISO instant, so the field showed empty. The date control now shows the instant's local date. A picked date is stored as an instant that keeps the time of day the field had, or local midnight if it was empty, so the value still matches `date-time`. Plain `format: "date"` fields still store `YYYY-MM-DD`.
