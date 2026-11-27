# Esco Actions Components (Web)

Source: [Esco Design System — Components](https://designsystem-pearl.vercel.app/components). All tokens map to `assets/tokens.css` (and `assets/tailwind-v4-theme.css` / `assets/tailwind-v3-preset.ts` when using Tailwind).

## Contents

- [Button](#button) — Starts an action on the current page. Five variants, three sizes, one filled primary per action region.
- [Icon button](#icon-button) — Runs a universal action with an icon alone. Three sizes, and an accessible name every time.
- [Segmented control](#segmented-control) — Switches between views of the same content. One segment is on at a time.

---

## Button

> Starts an action on the current page. Five variants, three sizes, one filled primary per action region.

### Usage & Rules

#### Overview

A button starts an action on the current page: save, apply, export, cancel. Its label says the result, starting with a verb. To go somewhere else, use a link or make the whole row the route.
Action region One primary, its alternative, and a quiet way back.

```
<button type="button" class="btn btn-primary">Save schedule</button>
<button type="button" class="btn">Discard</button>
<button type="button" class="btn btn-ghost">Back to calendar</button>
```

#### When to use

- Do. Use one filled primary per action region: the page header, a dialog footer, or a form step.
- Do. Write labels as verb plus result: Save schedule, Apply filters, Export to Excel.
- Do. Use the same word for the same intent everywhere: Update for changing an existing report.
- Don’t. Place two filled primaries side by side, or use a button as a link to another page.
- Don’t. Put a button on every table row when the row has one destination. Make the row the route.

#### Anatomy

Anatomy Optional leading icon, label, optional trailing chevron for menus.

| Part | Rule |
| --- | --- |
| Container | Real <button type="button">, 1px border, field radius |
| Leading icon | Optional. Shared icon at 14px, before the label |
| Label | Sentence case, verb first, 13.5px semibold (12.5px on small and medium) |
| Trailing chevron | Only when the button opens a menu or disclosure |

#### Variants

Primary The one main action in the region.

```
<button type="button" class="btn btn-primary">Save schedule</button>
```

Secondary An alternative or supporting action.

```
<button type="button" class="btn">Discard</button>
```

Tertiary Back, cancel, or low emphasis.

```
<button type="button" class="btn btn-ghost">Back to calendar</button>
```

Destructive Before confirmation. Opens the confirmation dialog.

```
<button type="button" class="btn btn-danger">Delete report</button>
```

Confirmed destructive Only the final action inside a confirmation dialog.

```
<button type="button" class="btn btn-solid-danger">Cancel schedule</button>
```

With icon Icon before the label, 14px.

```
<button type="button" class="btn btn-sm export-btn">
  <!-- ic('download', 14) -->
  <svg class="ic" width="14" height="14" viewBox="0 0 24 24">…</svg>
  Export all
</button>
```

#### Sizes

Sizes

```
<button type="button" class="btn btn-sm">Export all</button>   <!-- 32 · card header, dense toolbar -->
<button type="button" class="btn btn-md">Table settings</button> <!-- 36 · toolbar alignment -->
<button type="button" class="btn">Apply filters</button>          <!-- 40 · default -->
```

| Size | Class | Height | Use |
| --- | --- | --- | --- |
| Small | `.btn-sm` | 32 | Card header, dense toolbar |
| Medium | `.btn-md` | 36 | Aligns with 36px toolbar controls |
| Default | `.btn` | 40 | Forms, dialog footers, page header |

#### Behavior and states

States Rest, disabled, and loading. Hover, press, and focus are live: try them.

- Hover darkens the primary or adds a quiet gray fill. Pressing moves the button down 1px.
- Focus shows the 2px primary ring with a 2px offset.
- Loading keeps the width and shows a spinner in place of the label. The label stays as the accessible name.
- A destructive button opens the confirmation workflow. It never acts straight away.

#### Related
Icon button
Icon button for universal icon-only actions; Menu for a button that opens choices; Dialog for confirmation.

### Style Tokens & Measurements

#### Screen widths

- Desktop 1180 px and wider No change
- Small laptop 900 – 1179 px No change
- Tablet 640 – 899 px Toolbars below 780 px move optional buttons into the overflow menu. The primary action stays.
- Phone (web) Below 640 px Touch targets grow to 44 px. Dialog footer buttons become 44 px tall.

#### Color

| Variant | Background | Border | Text | Hover |
| --- | --- | --- | --- | --- |
| Primary | `--primary` | `--primary` | #FFFFFF | `--primary-700` |
| Secondary | #FFFFFF | `--border` | `--fg` | `--muted`, border `--border-hover` |
| Tertiary | transparent | transparent | `--fg-2` | `--muted` |
| Destructive | #FFFFFF | `--error-line` | `--error` | `--error-bg` |
| Confirmed destructive | `--error` | `--error` | #FFFFFF | `--error-700` |

#### Specifications

| Property | Default | Medium | Small |
| --- | --- | --- | --- |
| Height | `--h-lg` 40 | `--h-md` 36 | `--h-sm` 32 |
| Horizontal padding | `--sp-4` 16 | 14 | `--sp-3` 12 |
| Radius | `--radius-field` 8 | `--radius-control` 6 | `--radius-control` 6 |
| Label | `--fs-body` 13.5 · 600 | `--fs-sub` 12.5 · 600 | `--fs-sub` 12.5 · 600 |
| Icon gap | `--sp-2` 8 | 8 | 6 |
| Icon size | 14 | 14 | 14 |
| Transition | 120ms | 120ms | 120ms |

### Web Implementation (HTML & React)

**HTML**

```
<button type="button" class="btn btn-primary">Save schedule</button>
<button type="button" class="btn">Discard</button>
<button type="button" class="btn btn-ghost">Back to calendar</button>
<button type="button" class="btn btn-danger">Delete report</button>
<button type="button" class="btn btn-solid-danger">Cancel schedule</button>

<button type="button" class="btn btn-sm">Export all</button>   <!-- 32 · card header, dense toolbar -->
<button type="button" class="btn btn-md">Table settings</button> <!-- 36 · toolbar alignment -->
<button type="button" class="btn">Apply filters</button>          <!-- 40 · default -->
```

**React (TSX)**

```
import { Button, IconButton } from "@/components/ui/Button";

<Button variant="primary" onClick={save}>Save schedule</Button>
<Button size="sm" icon={<Ic n="download" s={14} />}>Export all</Button>
<Button variant="primary" loading={saving}>Save schedule</Button>
```

| Prop | Type | Default |
| --- | --- | --- |
| `variant` | `"primary" | "secondary" | "ghost" | "danger" | "solid-danger"` | `"secondary"` |
| `size` | `"sm" | "md" | "lg"` | `"lg"` |
| `icon` | `ReactNode` | — |
| `loading` | `boolean` | `false` |
| `type` | `"button" | "submit"` | `"button"` |

### Accessibility

#### Keyboard interaction

| Key | Action |
| --- | --- |
| Tab | Moves focus to the button |
| Enter, Space | Activates it |

#### Screen readers

- Do. Use a real button element. It brings focus, keyboard activation, and the button role for free.
- Do. Let the visible label be the accessible name. Add `aria-label` only to icon-only buttons.
- Do. Set `aria-busy="true"` while loading; keep the label in the DOM.
- Do. Prefer leaving a button enabled and explaining what’s missing over disabling it without a reason.
- Don’t. Make a div or span clickable, or name two buttons the same when they do different things.

#### Contrast and focus

| Pair | Ratio | Requirement |
| --- | --- | --- |
| White on primary | 9.6:1 | 4.5:1 text |
| `--fg` on white | 11.5:1 | 4.5:1 text |
| `--border` edge on white | Below 3:1 | Secondary is identified by its label and shape, not the border alone |
| Focus ring on white | 9.6:1 | 3:1 non-text |

---

## Icon button

> Runs a universal action with an icon alone. Three sizes, and an accessible name every time.

### Usage & Rules

#### Overview

An icon button runs a universal action with an icon and no visible label: close, settings, edit, move up. The icon must be one people already know. The accessible name is mandatory.
Register toolbar Export all with its label, then table settings as an icon button.

```
<button type="button" class="icon-btn" title="Table settings — columns, sort and page size" aria-label="Table settings">
  <!-- ic('gear', 16) -->
  <svg class="ic" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">…</svg>
</button>
```

#### When to use

- Do. Use it for universal actions with a well-known icon: close, settings, edit, delete, move up or down.
- Do. Give every icon button an `aria-label` and a matching `title` tooltip.
- Do. Name the target in the label when there are several on a page: Move Serial number up, Remove item 2.
- Don’t. Use an icon button for an action people need to read, like Export all or Create service report. Use a labelled button.
- Don’t. Use a decorative or ambiguous icon, or mix icon styles. Use the shared icon set.

#### Anatomy

Anatomy A square container with one centered icon.

| Part | Rule |
| --- | --- |
| Container | Real <button type="button">, square, 1px border, white fill |
| Icon | One shared icon, centered. 14 to 16px in most places; never a filled or emoji icon |
| Accessible name | `aria-label`, required. Use the same text in `title` for the tooltip |

#### Variants

Default Settings, close, edit, and other universal actions.

```
<button type="button" class="icon-btn" title="Table settings — columns, sort and page size" aria-label="Table settings">
  <!-- ic('gear', 16) -->
  <svg class="ic" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">…</svg>
</button>
```

Destructive Add the danger class. It opens the confirmation dialog.

```
<button type="button" class="icon-btn btn-danger" title="Delete breakdown log" aria-label="Delete breakdown log">
  <!-- ic('trash', 15) -->
</button>
```

Record actions A record header groups a few icon buttons. Each has its own name.

```
<button type="button" class="icon-btn" title="Edit this breakdown log" aria-label="Edit this breakdown log"><!-- ic('edit', 15) --></button>
<button type="button" class="icon-btn" title="Email the requestor" aria-label="Email the requestor"><!-- ic('mail', 15) --></button>
<button type="button" class="icon-btn btn-danger" title="Delete breakdown log" aria-label="Delete breakdown log"><!-- ic('trash', 15) --></button>
```

#### Sizes

Sizes

```
<button type="button" class="icon-btn sm" aria-label="Previous day with schedules">…</button> <!-- 32 -->
<button type="button" class="icon-btn" aria-label="Close dialog">…</button>                  <!-- 36 · default -->
<button type="button" class="icon-btn lg" aria-label="Table settings">…</button>             <!-- 40 -->
```

| Size | Class | Size (px) | Use |
| --- | --- | --- | --- |
| Small | `.icon-btn.sm` | 32 × 32 | Day steppers, compact popover headers |
| Default | `.icon-btn` | 36 × 36 | Lines up with 36px toolbar controls; dialog close |
| Large | `.icon-btn.lg` | 40 × 40 | Next to 40px fields |

Inside register toolbars the icon button is always 36 × 36 with the field radius, so it lines up with the other toolbar controls.

#### Behavior and states

States Hover and focus are live: try them.

- Hover adds the `--muted` fill, darkens the icon to `--fg`, and strengthens the border.
- Keyboard focus shows the 2px primary ring with a 2px offset, plus a quiet `--muted-2` fill.
- When an action is not available, like moving the first item up, set the `disabled` attribute.
- A destructive icon button opens the confirmation workflow. It never acts straight away.
- The close button is the last control on the right of a dialog header, 32 to 40px, named Close dialog.

#### Related
Button
Button for actions that need a visible label; Segmented control for icon-only view switches like Register and Split.

### Style Tokens & Measurements

#### Screen widths

- Desktop 1180 px and wider No change
- Small laptop 900 – 1179 px No change
- Tablet 640 – 899 px No change
- Phone (web) Below 640 px Touch controls must be at least 44 px. The stylesheet has no phone size for icon buttons, so check the target.

#### Color

| Variant | Background | Border | Icon | Hover |
| --- | --- | --- | --- | --- |
| Default | #FFFFFF | `--border` | `--fg-2` | `--muted`, icon `--fg`, border `--border-hover` |
| Destructive | #FFFFFF | `--error-line` | `--error` | Same as default |
| Focus | `--muted-2` | — | — | Ring `--primary` |

#### Specifications

| Property | Default | Small | Large |
| --- | --- | --- | --- |
| Size | `--h-md` 36 | `--h-sm` 32 | `--h-lg` 40 |
| Radius | `--radius-control` 6 | `--radius-control` 6 | `--radius-panel` 10 |
| Border | 1px | 1px | 1px |
| Icon size | 14–16 | 13–14 | — |
| Focus ring | 2px, 2px offset | 2px, 2px offset | 2px, 2px offset |
| Transition | 120ms | 120ms | 120ms |

### Web Implementation (HTML & React)

**HTML**

```
<button type="button" class="icon-btn" title="Table settings — columns, sort and page size" aria-label="Table settings">
  <!-- ic('gear', 16) -->
  <svg class="ic" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">…</svg>
</button>

<button type="button" class="icon-btn sm" aria-label="Previous day with schedules">…</button> <!-- 32 -->
<button type="button" class="icon-btn" aria-label="Close dialog">…</button>                  <!-- 36 · default -->
<button type="button" class="icon-btn lg" aria-label="Table settings">…</button>             <!-- 40 -->

<button type="button" class="icon-btn btn-danger" title="Delete breakdown log" aria-label="Delete breakdown log">
  <!-- ic('trash', 15) -->
</button>
```

**React (TSX)**

```
import { IconButton } from "@/components/ui/Button";

<IconButton label="Table settings" icon={<Ic n="gear" s={16} />} onClick={openSettings} />
<IconButton label="Close dialog" icon={<Ic n="x" s={16} />} onClick={onClose} />
<IconButton label="Delete breakdown log" className="icon-btn btn-danger" icon={<Ic n="trash" s={15} />} onClick={askDelete} />
```

| Prop | Type | Default |
| --- | --- | --- |
| `label` | `string` | Required. Becomes aria-label and title |
| `icon` | `ReactNode` | Required |
| `disabled` | `boolean` | `false` |
| `...rest` | `ButtonHTMLAttributes` | — |

### Accessibility

#### Keyboard interaction

| Key | Action |
| --- | --- |
| Tab | Moves focus to the icon button |
| Enter, Space | Activates it |

#### Screen readers

- Do. Give every icon button an `aria-label` that says the action: Close dialog, Table settings.
- Do. Include the target when the same icon repeats: Move Serial number up, Remove item 2.
- Do. Keep the icon hidden from assistive technology with `aria-hidden="true"`. The label is the name.
- Don’t. Rely on `title` alone. It is a tooltip for pointer users, not a reliable accessible name.
- Don’t. Name it after the icon, like Gear or X. Name the action.

#### Contrast and focus

| Pair | Ratio | Requirement |
| --- | --- | --- |
| `--fg-2` icon on white | 8.4:1 | 3:1 non-text |
| `--error` icon on white | 5.4:1 | 3:1 non-text |
| `--border` edge on white | 1.2:1 | The icon identifies the control, not the border |
| Focus ring on white | 9.6:1 | 3:1 non-text |

Targets are 40px on desktop where practical and at least 44px on mobile. The 32px small size is for dense desktop headers only.

---

## Segmented control

> Switches between views of the same content. One segment is on at a time.

### Usage & Rules

#### Overview

A segmented control switches between views of the same data: calendar or list, register or split. Only one segment is on at a time. It changes how the content is shown, not what is in it.
Schedule view Click a segment. The selected one turns white with navy text.

```
<div class="viewsw" role="group" aria-label="Schedule view">
  <button type="button" class="on" aria-pressed="true" title="Calendar view">
    <!-- ic('grid', 14) --><span class="lbl">Calendar</span>
  </button>
  <button type="button" aria-pressed="false" title="List view">
    <!-- ic('list', 14) --><span class="lbl">List</span>
  </button>
  <button type="button" aria-pressed="false" title="Reports view">
    <!-- ic('report', 14) --><span class="lbl">Reports</span>
  </button>
</div>
```

#### When to use

- Do. Use it for two to a few mutually exclusive view modes, like Calendar, List, and Reports.
- Do. Name the group: `aria-label` or `aria-labelledby` on the container.
- Do. Use the icon-only form for the Register and Split switch, the same in every module.
- Don’t. Use it to switch content categories within a surface. Use tabs.
- Don’t. Use it for actions, or show a thick outline for the selected segment.

#### Anatomy

Anatomy A quiet gray container holding toggle buttons.

| Part | Rule |
| --- | --- |
| Container | `.viewsw` with `role="group"` and a name, `--muted` fill, 3px inset |
| Segment | Real `<button>` with `aria-pressed`. The selected one also gets `.on` |
| Icon | Optional. 14px with a label, 16px when icon-only |
| Label | Sentence case, 12.5px semibold. Wrap it in `.lbl` when an icon is present |

#### Variants

Text Short labels. Named by a visible label.

```
<span id="group-l">Group by</span>
<div class="viewsw" role="group" aria-labelledby="group-l">
  <button type="button" class="on" aria-pressed="true">No grouping</button>
  <button type="button" aria-pressed="false">Engineer</button>
</div>
```

Icon only Register and Split. Each segment has its own name.

```
<div class="viewsw" role="group" aria-label="View">
  <button type="button" class="on" aria-pressed="true" aria-label="Register view" title="Register — every column">
    <!-- ic('table', 16) -->
  </button>
  <button type="button" aria-pressed="false" aria-label="Split view" title="Split — list beside the report">
    <!-- ic('panel', 16) -->
  </button>
</div>
```

Icon and label Icon before the label, 14px.

```
<div class="viewsw" role="group" aria-label="Schedule view">
  <button type="button" class="on" aria-pressed="true" title="Calendar view">
    <!-- ic('grid', 14) --><span class="lbl">Calendar</span>
  </button>
  <button type="button" aria-pressed="false" title="List view">
    <!-- ic('list', 14) --><span class="lbl">List</span>
  </button>
  <button type="button" aria-pressed="false" title="Reports view">
    <!-- ic('report', 14) --><span class="lbl">Reports</span>
  </button>
</div>
```

#### Behavior and states

States Selected, rest, and disabled. Hover and focus are live.

- Selecting a segment switches the view straight away. There is no apply step.
- Hover adds the `--muted-2` fill to a segment at rest. The selected segment stays white.
- Keyboard focus shows the 2px primary ring plus the `--muted-2` fill.
- Disabled segments drop to 50% opacity and ignore the pointer.
- Below 1720px, a switch named View hides its `.lbl` labels so the toolbar stays on one row. Icons and tooltips stay.
- Below 640px each segment grows to at least 36 × 36.

#### Related
Tabs
Tabs for content categories within one surface; Icon button for a single universal action.

### Style Tokens & Measurements

#### Screen widths

- Desktop 1180 px and wider Below 1720 px, a switch named View hides its labels. Icons and tooltips stay, and segment padding drops to 10 px.
- Small laptop 900 – 1179 px Below 1050 px, the Schedule view switch hides its labels. Icons and tooltips stay.
- Tablet 640 – 899 px Below 780 px, Breakdown Log and Defect Reports hide their view switch so the search keeps its room.
- Phone (web) Below 640 px Each segment is at least 36 × 36 px. Below 600 px, the Service Report switch shows icons only.

#### Color

| Part | Background | Text and icon | Hover |
| --- | --- | --- | --- |
| Container | `--muted` | — | — |
| Segment at rest | transparent | `--fg-2` | `--muted-2` |
| Selected segment | #FFFFFF with `--shadow-sm` | `--primary` | No change |
| Focus | `--muted-2` | — | Ring `--primary` |

#### Specifications

| Property | Value |
| --- | --- |
| Container height | `--h-md` 36 |
| Container padding | 3 |
| Container radius | `--radius-field` 8 |
| Gap between segments | 2 |
| Segment height | `--h-xs` 28 |
| Segment padding | `--sp-3` 12 horizontal (10 for a switch named View below 1720 px) |
| Segment radius | `--radius-control` 6 |
| Label | `--fs-sub` 12.5 · 600 |
| Icon size | 14 with label, 16 icon-only |
| Icon gap | 6 |
| Touch size below 640px | At least 36 × 36 per segment |

### Web Implementation (HTML & React)

**HTML**

```
<div class="viewsw" role="group" aria-label="Schedule view">
  <button type="button" class="on" aria-pressed="true" title="Calendar view">
    <!-- ic('grid', 14) --><span class="lbl">Calendar</span>
  </button>
  <button type="button" aria-pressed="false" title="List view">
    <!-- ic('list', 14) --><span class="lbl">List</span>
  </button>
  <button type="button" aria-pressed="false" title="Reports view">
    <!-- ic('report', 14) --><span class="lbl">Reports</span>
  </button>
</div>

<div class="viewsw" role="group" aria-label="View">
  <button type="button" class="on" aria-pressed="true" aria-label="Register view" title="Register — every column">
    <!-- ic('table', 16) -->
  </button>
  <button type="button" aria-pressed="false" aria-label="Split view" title="Split — list beside the report">
    <!-- ic('panel', 16) -->
  </button>
</div>
```

**React (TSX)**

```
type Segment<T extends string> = { value: T; label: string; icon?: ReactNode; iconOnly?: boolean };

export function SegmentedControl<T extends string>({ label, value, onChange, segments }: {
  label: string; value: T; onChange: (v: T) => void; segments: Segment<T>[];
}) {
  return (
    <div className="viewsw" role="group" aria-label={label}>
      {segments.map((s) => (
        <button key={s.value} type="button" className={s.value === value ? "on" : undefined}
          aria-pressed={s.value === value} aria-label={s.iconOnly ? s.label : undefined}
          title={s.label} onClick={() => onChange(s.value)}>
          {s.icon}
          {!s.iconOnly && <span className="lbl">{s.label}</span>}
        </button>
      ))}
    </div>
  );
}

<SegmentedControl label="Schedule view" value={view} onChange={setView} segments={[
  { value: "calendar", label: "Calendar", icon: <Ic n="grid" s={14} /> },
  { value: "list", label: "List", icon: <Ic n="list" s={14} /> },
]} />
```

| Prop | Type | Default |
| --- | --- | --- |
| `label` | `string` | Required. Names the group |
| `value` | `T` | Required |
| `onChange` | `(value: T) => void` | Required |
| `segments` | `{ value, label, icon?, iconOnly? }[]` | Required |

### Accessibility

#### Keyboard interaction

| Key | Action |
| --- | --- |
| Tab, Shift+Tab | Moves focus to each segment in turn |
| Enter, Space | Selects the focused segment and switches the view |

#### Screen readers

- Do. Use `role="group"` on the container and name it: Schedule view, View, Group by.
- Do. Set `aria-pressed` on every segment and keep it in sync with the `.on` class.
- Do. Give icon-only segments an `aria-label` (Register view, Split view) and a descriptive `title`.
- Don’t. Show selection with the class alone. Screen readers only hear `aria-pressed`.
- Don’t. Use `role="tab"` here. A view switch is a set of toggle buttons, not tabs.

#### Contrast and focus

| Pair | Ratio | Requirement |
| --- | --- | --- |
| `--primary` on white (selected) | 9.6:1 | 4.5:1 text |
| `--fg-2` on `--muted` (rest) | 8.1:1 | 4.5:1 text |
| `--fg-2` on `--muted-2` (hover) | 7.4:1 | 4.5:1 text |
| White segment on the container | 1.05:1 | Selection is also shown by navy text and aria-pressed, not the fill alone |
| Focus ring on white | 9.6:1 | 3:1 non-text |
