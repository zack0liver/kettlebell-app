# Kettlebell App — Bugs

Only things that are **broken or not working as intended**. Ideas, new features, polish and design changes go in `ENHANCEMENTS.md`.

## How to log a bug

Add it under **Open** with the next number:

```
### BUG-00N: Short description
- **Found:** YYYY-MM-DD
- **What happens:** what goes wrong
- **Expected:** what should happen instead
- **Steps:** how to make it happen (skip if obvious)
- **Where:** browser and device, only if known or it matters (e.g. Safari on iPhone, Chrome on desktop)
- **Notes:** suspected cause, what's been tried (optional)
```

When it's fixed, move it to **Fixed** and add a `**Fixed:**` line with the date and what changed.

## Open

_None._

## Fixed

### BUG-001: Settings — Unit Preference dropdown misaligned
- **What happens:** When tapped, the dropdown appears above and out of alignment with the select element.
- **Fixed:** Replaced the native `<select>` (whose popup position the browser controls) with a Pounds / Kilograms toggle matching the Experience Level control.
