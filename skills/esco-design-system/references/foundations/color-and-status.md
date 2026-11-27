# Color & Status System (Web)

White and very light gray build the structure (~70% surfaces, ~20% grays). Navy (`#00467F`) is scarce (~5%): it means action, selection, navigation, or focus. Pastels communicate status, never decoration.

## Brand Navy Discipline

- **Do**: Use `--primary` (`#00467F`) strictly for the single primary action per region, active nav item or tab, links, and keyboard focus rings. Hover/press shifts to `--primary-700` (`#003559`). Selection uses soft tint `--primary-50` (`#EBF0F7`) / `--row-sel` (`#E9F1F9`) with `--primary-100` (`#CFE0EF`) accent edge when needed.
- **Don't**: Fill page headers, banners, KPI tiles, or ordinary cards with navy. Never use a thick permanent blue outline on cards to indicate selection.
- **Hover rule**: Hover is ALWAYS a quiet gray (`--muted` `#F9FAFB` or `--row-hover` `#F0F3F7`) or darker border (`--border-hover` `#C9D3DD`) — never a blue fill.

## Text Contrast Floor (WCAG 2.2 AA)

Every text token passes >= 4.5:1 against `#FFFFFF`:
- `--fg` (`#393939`): **11.5:1** — titles, main values.
- `--fg-2` (`#4D4D4F`): **8.4:1** — body, form labels, control text.
- `--fg-3` (`#616161`): **6.2:1** — metadata, secondary lines, helper text.
- `--fg-4` (`#737373`): **4.7:1** — captions, null values. **This is the contrast floor.**

Anything lighter than `--fg-4` fails WCAG AA on white. `--hairline` (`#C3C3C3`) and `--icon-quiet` (`#949494`, 3.0:1) are strictly for dividers and decorative glyphs — never text.

## Input Border Contrast

Inputs, selects, and textareas use `--border-input` (`#CBD2D9`) rather than `--border` (`#E2E8F0`) so field boundaries remain clear against white cards at rest.

## Five Canonical Status Families

Never invent a 6th status color or assign a custom hex per business status. Map every business word to one of the five families in a single central helper (`familyOf(label)` in `lib/tokens.ts` or `components/ui/StatusPill.tsx`):

| Family | Class | Meaning | Business Vocabulary Examples | Fill | Ink |
| --- | --- | --- | --- | --- | --- |
| `issued` | `.b-issued` | Informational | Issued, Confirmed, Dispatched | `#E6F0FA` | `#0A5187` |
| `approved` | `.b-approved` | Success | Approved, Completed, Closed, Open | `#E7F6ED` | `#15803D` |
| `revision` | `.b-revision` | Attention | Tentative, Revision, Awaiting parts | `#FDF2E1` | `#B45309` |
| `rejected` | `.b-rejected` | Error | Rejected, Cancelled, Failed | `#FDEAEA` | `#C2362F` |
| `pending` | `.b-pending` | Neutral | Pending, Rescheduled, Draft | `#EEF1F5` | `#4A5B69` |

### Status Usage Rules
- **Color never stands alone**: Always pair pastel fill with the status word (and 6px `currentColor` dot inside `.pill` / `.statectl`).
- **Read-only vs Interactive**: Read-only status renders as `<span className="pill b-*">` (`22px` height, `20px` radius). Interactive status renders as `<button type="button" className="statectl b-*" aria-haspopup="menu">` (`28px` height, `6px` radius, trailing chevron). Never style a read-only pill like a dropdown.
- **No status duplication**: Display a record's status once in its strongest position — never echo the same status badge in header, banner, and detail rows simultaneously.

