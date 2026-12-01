# UI/UX ↔ Dev Alignment Brief (Template)

Copy and trim this template before starting hi-fi design or frontend implementation. Keep it to one screen so developers can review it async in under 3 minutes.

---

## Feature / Screen
- **Name**: `<Module — Screen or Flow>`
- **Goal (1 sentence)**: `<What the user needs to accomplish>`
- **Draft / Reference**: `<Link to wireframe, Figma frame, or PR>`

## Questions for Dev (Reply "OK" if defaults work)

1. **Data & Volume**
   - `<Question about row count, nullable fields, or max length>`
   - *Proposed default*: `<Your sensible default>`
2. **States & Validation**
   - `<Question about backend errors, loading behavior, or empty/zero-match>`
   - *Proposed default*: `<Your sensible default>`
3. **Actions, Status & Permissions**
   - `<Question about legal transitions, destructive confirmation/reason, or role rules>`
   - *Proposed default*: `<Your sensible default>`
4. **API & Effort Trade-off**
   - `<Question about server sort/filter/pagination, counts, or existing components>`
   - *Proposed default*: `<Your sensible default>`

## State Matrix (Confirm Before Handoff)

| State | Expected UI Behavior | Notes / Owner |
| --- | --- | --- |
| **Rest (populated)** | Primary value first, actions visible at rest | — |
| **Loading** | Layout-preserving skeleton or fixed-width button spinner | — |
| **Empty (no data)** | Plain explanation + single primary recovery CTA | — |
| **Empty (no filter match)** | Plain explanation + `Reset filters` action | — |
| **Validation / API error** | Inline actionable message (`role="alert"`), keep user input | — |
| **Null / Long text** | `Not set` / `—` for nulls; single-line ellipsis + full value on detail/title | — |
| **Restricted / Locked** | Hide role-forbidden actions; disable state-locked fields with reason | — |

---

## Short Async Chat Version (Slack / Teams)

> Hey team, before I lock hi-fi for **[Feature/Screen]** ([wireframe link]), quick 2-min sanity check on 4 assumptions — let me know if any default below breaks on backend/data:
> 1. **Volume**: Assuming server-side pagination (20/page) since records can exceed 500+.
> 2. **Filters**: Syncing search + status tab + page to URL query params; debounce search 300ms.
> 3. **Destructive action**: Cancelling requires a confirmation dialog + mandatory reason (max 500 chars) and returns linked items to `Pending`.
> 4. **Permissions**: Roles without edit rights won't see the primary action button.
>
> If all 4 look fine, I'll proceed with these defaults!

