# Esco Patterns (Upstream Tracking)

As of the baseline snapshot of [Esco Design System](https://designsystem-pearl.vercel.app/patterns), all 11 pattern pages on the official site are marked **"Content coming soon"**:

1. `forms` (`/patterns/forms`)
2. `search-and-filter` (`/patterns/search-and-filter`)
3. `data-registers` (`/patterns/data-registers`)
4. `sorting` (`/patterns/sorting`)
5. `export` (`/patterns/export`)
6. `confirmation` (`/patterns/confirmation`)
7. `empty-states` (`/patterns/empty-states`)
8. `loading` (`/patterns/loading`)
9. `document-viewer` (`/patterns/document-viewer`)
10. `workflows` (`/patterns/workflows`)
11. `login` (`/patterns/login`)

## Where Current Rules Live Until Upstream Publishes

Until Esco publishes dedicated pattern guides, authoritative guidance for these workflows already exists inside the live Foundations, React guide, and Component specs:

- **Forms**: `../platforms/web-react-nextjs.md` (Fields & forms) + `../components/inputs.md`
- **Data registers, search/filter, sorting & export**: `../components/data-display.md` (Table) + `../components/inputs.md` (Search) + `../components/navigation.md` (Pagination)
- **Confirmation**: `../components/overlays.md` (Dialog — Confirmation variant) + `../foundations/typography-and-content.md`
- **Empty & loading states**: `../foundations/states-motion-a11y-icons.md` + `../components/feedback.md` (Progress and loading)

## How to Detect Upstream Releases

Run the sync checker script to detect when any `/patterns/*` or `/resources/*` page transitions from placeholder to live content:

```bash
node scripts/sync-docs-check.mjs
```

