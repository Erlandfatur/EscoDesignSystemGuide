# Esco Overlay Components (Web)

Source: [Esco Design System — Components](https://designsystem-pearl.vercel.app/components). All tokens map to `assets/tokens.css` (and `assets/tailwind-v4-theme.css` / `assets/tailwind-v3-preset.ts` when using Tailwind).

## Contents

- [Dialog](#dialog) — Holds one focused task or decision over the page. Header, scrolling body, footer, and four ways out.
- [Popover](#popover) — A small panel anchored to its trigger, for a quick choice or a quick comparison. Never nested.
- [Menu](#menu) — A short list of actions or one choice, anchored to its trigger. Destructive items confirm first.

---

## Dialog

> Holds one focused task or decision over the page. Header, scrolling body, footer, and four ways out.

### Usage & Rules

#### Overview

A dialog holds one focused task or one decision on top of the current page: export a list, confirm a cancellation, edit a profile. The page stays behind a scrim. The user finishes or leaves, then returns to where they were.
Dialog Open it, press Tab to move through it, then Escape or Cancel to close. Focus returns to the button.

```
<div class="ov">                                  <!-- scrim; a click on it closes -->
  <div class="modal" role="dialog" aria-modal="true" aria-labelledby="dlg-title" tabindex="-1">
    <div class="mh">
      <span class="mi"><!-- ic('download', 17) --></span>
      <h3 id="dlg-title">Export schedules</h3>
      <button type="button" class="x" aria-label="Close dialog"><!-- ic('x', 17) --></button>
    </div>
    <div class="mb">
      …scrollable body…
    </div>
    <div class="mf">
      <button type="button" class="btn">Cancel</button>
      <button type="button" class="btn btn-primary">Export CSV</button>
    </div>
  </div>
</div>
```

#### When to use

- Do. Use a dialog for a short task or a decision that must be finished or abandoned before going on.
- Do. Use it for every destructive action. The confirmation states the result and that it cannot be undone.
- Do. Keep one concise title. Put account, date, or counts in the body, not in a subtitle.
- Don’t. Open a dialog inside a dialog. Expand inline, or switch to a child view with a Back action.
- Don’t. Use a dialog for a quick choice next to a control. Use a popover or a menu, anchored to the trigger.

| Surface | Use for | Anchored |
| --- | --- | --- |
| Dialog | A focused task or a confirmation that blocks the page | No. Centered over a scrim |
| Popover | A quick choice or a quick comparison | Yes, to its trigger |
| Menu | A short list of actions or one choice | Yes, to its trigger |
| Bottom sheet (mobile) | Every “pick one” on the phone: a date, an entity, an action list | Bottom edge of the screen |

#### Anatomy

Anatomy Header, scrollable body, footer, over a scrim.

| Part | Rule |
| --- | --- |
| Scrim | `.ov`. Fills the viewport with `--scrim` and keeps 24px around the dialog |
| Container | `.modal`. White, 1px `--border`, `--radius-card`, `--shadow-lg` |
| Icon tile | 30px, `--primary` icon on `--primary-50`. Omit it only when an avatar or record icon already identifies the content |
| Title | One concise `h3`, `--fs-section` 600 in `--fg`. It names the dialog through `aria-labelledby` |
| Close | The final, far-right control. 32px bordered icon button with `aria-label="Close dialog"` |
| Body | `.mb`. The only part that scrolls |
| Footer | `.mf`. White with a top border. Actions right-aligned: secondary first, primary last |

#### Variants

##### Sizes
Pick the width from the content. Header, body, and footer stay the same at every size.

| Size | Class | Width | Use |
| --- | --- | --- | --- |
| Default | `.modal` | 440 | A short form or one decision. The guideline range is 440–560 |
| Wide | `.modal.wide` | 620 | Two columns, a list with detail. The guideline range is about 620–760 |
| Extra large | `.modal.xl` | min(1040px, 94vw) | Review or comparison that needs the room |

**Sizes (HTML)**

```
<div class="modal">…</div>      <!-- default · 440 -->
<div class="modal wide">…</div> <!-- wide · 620 -->
<div class="modal xl">…</div>   <!-- extra large · min(1040px, 94vw) -->
```

##### Confirmation
A destructive action opens a confirmation. It names the record, states what will happen, says it cannot be undone, and asks for a reason when the product requires one. Cancel schedule requires a reason.
Confirm a destructive action Try Cancel schedule with an empty reason: the error appears and focus moves to the field.

```
<div class="modal cancel-prompt-modal" role="dialog" aria-modal="true" aria-labelledby="dlg-title">
  <div class="mh state-danger">
    <span class="mi"><!-- ic('calx', 17) --></span>
    <h3 id="dlg-title">Cancel schedule?</h3>
    <button type="button" class="x" aria-label="Close dialog"><!-- ic('x', 17) --></button>
  </div>
  <div class="mb cancel-prompt">
    <div class="cancel-context"><b>Helix Biomed</b><span>SCH-2431 · 3 work orders</span></div>
    <p><b>All work orders (3)</b> in this schedule will return to <b>Pending</b>.</p>
    <div class="cancel-warning">
      <!-- ic('alert', 15) -->
      <span><b>You cannot undo this action.</b><small>The schedule will be marked Cancelled.</small></span>
    </div>
    <label class="nt-lbl" for="cancel-reason">Reason for cancellation <span aria-hidden="true">*</span></label>
    <textarea class="ftext" id="cancel-reason" rows="3" maxlength="500" required
              aria-describedby="cancel-error"></textarea>
    <p class="nt-err" id="cancel-error" role="alert" hidden>Enter a reason for cancellation.</p>
  </div>
  <div class="mf">
    <button type="button" class="btn">Keep schedule</button>
    <button type="button" class="btn btn-solid-danger">Cancel schedule</button>
  </div>
</div>
```

- The header tile turns `--rejected-fg` on `--rejected-bg`. The title stays `--fg`.
- The final action is the solid destructive button. The way out keeps the record: Keep schedule.
- A menu item never changes status directly. It opens this confirmation.

##### Child view
A step inside a dialog flow replaces the content in place. A visible Back returns to the parent. Close still exits the whole flow. Done never leaves the user outside the parent.
Child view with Back

```
<div class="mh">
  <div>
    <h3 class="a11y-only" id="dlg-title">All schedules</h3>
    <button type="button" class="modal-drill-back">
      <!-- ic('cleft', 14) --><span>Back to schedule details</span>
    </button>
  </div>
  <button type="button" class="x" aria-label="Close dialog"><!-- ic('x', 17) --></button>
</div>
```

#### Behavior and states

- Opening moves focus into the dialog, to the first meaningful control. Tab and Shift+Tab stay inside.
- Escape, the close button, and a click on the scrim close it. Focus returns to the control that opened it.
- Maximum height is 90vh, inside 24px of scrim. Header and footer stay visible; only the body scrolls.
- The scrim fades in over 150ms.
- Menus and dropdowns opened from inside a dialog sit above it: z-index 84 over the scrim’s 78.
- Inline validation stays in the body. The dialog stays open until the error is fixed or the user leaves.

##### Responsive

- Below 640px the dialog goes full width, up to 94dvh tall, with only its top corners rounded.
- Footer buttons grow to 44px (`--h-xl`) touch targets.
- On the mobile app, use the bottom sheet above instead of a centered dialog.

#### Related
Popover
Popover for a quick anchored choice; Menu for actions on a record; Button for the destructive and primary actions in the footer.

### Style Tokens & Measurements

#### Screen widths

- Desktop 1180 px and wider No change
- Small laptop 900 – 1179 px No change
- Tablet 640 – 899 px No change
- Phone (web) Below 640 px The dialog fills the width. Only its top corners are rounded. It can be up to 94% of the screen tall. Footer buttons become 44 px tall.

#### Color

| Part | Background | Border | Text or icon |
| --- | --- | --- | --- |
| Scrim | `--scrim` | — | — |
| Container | #FFFFFF | `--border` | — |
| Header | #FFFFFF | bottom `--border` | title `--fg` |
| Icon tile | `--primary-50` | — | `--primary` |
| Icon tile, destructive | `--rejected-bg` | — | `--rejected-fg` |
| Close | #FFFFFF | `--border` | `--fg-2` |
| Close, hover | `--muted` | `--border-hover` | `--fg` |
| Footer | #FFFFFF | top `--border` | — |
| Warning block | `--error-bg` | `--error-line` | `--error-700` |

#### Specifications

| Property | Value |
| --- | --- |
| Width | 440 default · 620 wide · min(1040px, 94vw) extra large |
| Maximum height | 90vh, inside 24px scrim padding |
| Radius | `--radius-card` 10 |
| Shadow | `--shadow-lg` 0 14px 40px rgba(16,32,44,.16) |
| Scrim | `--scrim` rgba(17,32,44,.42) |
| Header | Minimum 58 tall, 12px 18px padding, 10 gap |
| Icon tile | 30 × 30, 6 padding, 6 radius, 17px icon |
| Title | `--fs-section` 16 · 600 · line height 1.4 |
| Close button | `--h-sm` 32 × 32, `--radius-control` 6, 1px border |
| Body padding | `--sp-4` 16 · `--sp-5` 24 |
| Footer | 61 tall with 40 px buttons (minimum 58), 10px 18px padding, `--sp-2` 8 gap |
| Below 640px | Full width, 94dvh maximum, top corners only, footer buttons `--h-xl` 44 |
| Mobile sheet | 28 top radius, 32 × 4 handle, 40 × 40 back button, 48 rows |

### Web Implementation (HTML & React)

**HTML**

```
<div class="ov">                                  <!-- scrim; a click on it closes -->
  <div class="modal" role="dialog" aria-modal="true" aria-labelledby="dlg-title" tabindex="-1">
    <div class="mh">
      <span class="mi"><!-- ic('download', 17) --></span>
      <h3 id="dlg-title">Export schedules</h3>
      <button type="button" class="x" aria-label="Close dialog"><!-- ic('x', 17) --></button>
    </div>
    <div class="mb">
      …scrollable body…
    </div>
    <div class="mf">
      <button type="button" class="btn">Cancel</button>
      <button type="button" class="btn btn-primary">Export CSV</button>
    </div>
  </div>
</div>
```

**React (TSX)**

```
import { Dialog } from "@/components/ui/Dialog";

<Dialog
  open={exporting}
  onClose={() => setExporting(false)}
  title="Export schedules"
  icon={<Ic n="download" s={17} />}
  footer={
    <>
      <Button onClick={() => setExporting(false)}>Cancel</Button>
      <Button variant="primary" onClick={exportCsv}>Export CSV</Button>
    </>
  }
>
  <ExportOptions />
</Dialog>
```

| Prop | Type | Default |
| --- | --- | --- |
| `open` | `boolean` | — |
| `onClose` | `() => void` | — |
| `title` | `string` | — |
| `icon` | `ReactNode` | — |
| `footer` | `ReactNode` | — |
| `children` | `ReactNode` | — |

### Accessibility

#### Keyboard interaction

| Key | Action |
| --- | --- |
| Tab, Shift+Tab | Moves between controls inside the dialog. Focus wraps; it never reaches the page behind |
| Escape | Closes the dialog. Focus returns to the trigger |
| Enter, Space | Activates the focused button |

#### Screen readers

- Do. Set `role="dialog"`, `aria-modal="true"`, and `aria-labelledby` pointing at the title.
- Do. Give the close button `aria-label="Close dialog"`. Every icon-only control needs a name.
- Do. In a child view, keep a visually hidden title so the dialog still has a name.
- Do. Announce a validation error with `role="alert"` and tie it to the field with `aria-describedby`.
- Don’t. Leave focus on the page behind, or drop it on the body when the dialog closes.

#### Contrast and focus

| Pair | Ratio | Requirement |
| --- | --- | --- |
| Title `--fg` on white | 11.5:1 | 4.5:1 text |
| Body `--fg-2` on white | 8.4:1 | 4.5:1 text |
| Tile icon `--primary` on `--primary-50` | 8.4:1 | 3:1 non-text |
| Warning text `--error-700` on `--error-bg` | 5.9:1 | 4.5:1 text |
| Focus ring on white | 9.6:1 | 3:1 non-text |

The close button shows the 2px `--primary` ring with a 2px offset on keyboard focus. Ratios are computed from the token values.

---

## Popover

> A small panel anchored to its trigger, for a quick choice or a quick comparison. Never nested.

### Usage & Rules

#### Overview

A popover is a small panel anchored to the control that opened it. Use it for a quick choice or a quick comparison without leaving the page. The page behind stays visible and usable.
Popover Open it, pick a template, or press Escape. Focus returns to the trigger.

```
<button type="button" class="selbox trigger-open" aria-haspopup="dialog" aria-expanded="true" aria-controls="tpl-pop">
  <!-- ic('report', 14) --> Default Template <!-- ic('down', 14) -->
</button>

<div class="sr-pop" id="tpl-pop" role="dialog" aria-labelledby="tpl-title"
     style="left:…px; top:…px; width:280px; max-height:…px">
  <div class="sr-pop-h">
    <!-- ic('report', 14) -->
    <b id="tpl-title">Report template</b>
    <button type="button" class="popover-close" aria-label="Close popover"><!-- ic('x', 14) --></button>
  </div>
  <div class="sr-pop-b">
    <button type="button" class="sr-opt on" aria-pressed="true">
      <span class="sr-radio"></span><span class="sr-opt-t"><b>Default Template</b></span>
    </button>
    <button type="button" class="sr-opt" aria-pressed="false">
      <span class="sr-radio"></span><span class="sr-opt-t"><b>UK / Europe Template</b></span>
    </button>
  </div>
</div>
```

#### When to use

- Do. Use a popover for a quick choice tied to one control: a template, a filter, a date.
- Do. Use a preview popover to compare a record without leaving the list. End it with one route to full details.
- Do. Keep the header to an icon, one concise title, and the close button.
- Don’t. Open a popover from inside a popover. Expand inline, step in place with Back, or open a dialog.
- Don’t. Rely on hover to open it. Hover fails on touch and keyboard, and long content needs a click.
- Don’t. Use a popover for a task that must be finished or abandoned. That is a dialog.

#### Anatomy

Anatomy Trigger in its open state, header, body.

| Part | Rule |
| --- | --- |
| Trigger | Stays visibly open while the popover exists. Carries `aria-expanded` and a chevron |
| Surface | White, 1px `--border`, `--radius-card`, `--shadow-lg`. Aligned to the trigger’s edge |
| Header | Optional. Icon, one concise title, optional quiet action such as Clear all, then the close button |
| Close | Final, far-right control. 30px bordered icon button with `aria-label="Close popover"` |
| Body | Scrolls inside the panel. Choices apply at once, or the footer holds the actions |
| Footer | Optional. Shared `.btn` variants only, never restyled |

#### Variants

##### Quick choice
The `.sr-pop` grammar: a header and a list of options. Picking an option applies it and closes the popover. A filter popover may apply choices at once and offer Reset and Done.
**Quick choice (HTML)**

```
<button type="button" class="selbox trigger-open" aria-haspopup="dialog" aria-expanded="true" aria-controls="tpl-pop">
  <!-- ic('report', 14) --> Default Template <!-- ic('down', 14) -->
</button>

<div class="sr-pop" id="tpl-pop" role="dialog" aria-labelledby="tpl-title"
     style="left:…px; top:…px; width:280px; max-height:…px">
  <div class="sr-pop-h">
    <!-- ic('report', 14) -->
    <b id="tpl-title">Report template</b>
    <button type="button" class="popover-close" aria-label="Close popover"><!-- ic('x', 14) --></button>
  </div>
  <div class="sr-pop-b">
    <button type="button" class="sr-opt on" aria-pressed="true">
      <span class="sr-radio"></span><span class="sr-opt-t"><b>Default Template</b></span>
    </button>
    <button type="button" class="sr-opt" aria-pressed="false">
      <span class="sr-radio"></span><span class="sr-opt-t"><b>UK / Europe Template</b></span>
    </button>
  </div>
</div>
```

##### Preview
A preview popover shows a compact read of one record next to its card. It ends with one explicit route to the full record, here Open this schedule. The source card stays marked while the preview is open.
Preview popover Open the preview. The footer holds the one route to details.

```
<aside class="jd-quick-pop shared-schedule-preview" role="dialog" aria-label="Quick view Helix Biomed"
       style="left:…px; top:…px">
  <div class="jdqp-head">
    <span>Schedule preview</span>
    <span class="pill b-issued"><span class="d"></span>Confirmed</span>
    <button type="button" aria-label="Close quick view"><!-- ic('x', 14) --></button>
  </div>
  <div class="jdqp-body">…compact schedule details…</div>
  <div class="jdqp-foot">
    <button type="button" class="btn btn-primary btn-sm jdqp-open">Open this schedule <!-- ic('cright', 12) --></button>
  </div>
</aside>
```

##### Step in place
When a choice needs a second screen, such as a date inside search filters, replace the panel content in place. A Back control returns to the previous content. Never open a second popover somewhere else on the screen.
**Drill-in step (HTML)**

```
<!-- a drill-in step replaces the panel content in place -->
<div class="csf-date-step-head">
  <button type="button" class="icon-btn sm" aria-label="Back to search filters"><!-- ic('cleft', 14) --></button>
  <b>Choose date</b>
</div>
```

##### Menu
A list of actions or a single choice with no header uses the `.menu` grammar. See Menu.

#### Behavior and states

- Opens 6px below the trigger, aligned to its left edge, or to its right edge when the panel would not fit.
- Clamped 12px inside the viewport on both axes. Flips above the trigger when there is less than 260px below and more room above.
- Clicking the same trigger again closes it. Clicking another trigger swaps it.
- Click outside or Escape closes it. Focus returns to the trigger. A window resize closes it.
- Opens with a 120ms fade. The body scrolls; the header stays.
- It never opens another popover. A second screen steps in place, with Back.

#### Related
Menu
Menu for actions and single choices without a header; Dialog for a task that blocks the page; Tooltip for a short label on hover and focus.

### Style Tokens & Measurements

#### Screen widths

- Desktop 1180 px and wider No change
- Small laptop 900 – 1179 px No change
- Tablet 640 – 899 px No change
- Phone (web) Below 640 px No change

#### Color

| Part | Background | Border | Text or icon |
| --- | --- | --- | --- |
| Surface | #FFFFFF | `--border` | — |
| Header | #FFFFFF | bottom `--border` | title `--fg` |
| Header icon tile | `--primary-50` | — | `--primary` |
| Header action (Clear all) | transparent | — | `--primary` |
| Close | #FFFFFF | `--border` | `--fg-2` |
| Option, hover | `--muted` | — | `--fg` |
| Option, selected | — | — | radio `--primary`, label 600 |

#### Specifications

| Property | Value |
| --- | --- |
| Width | 260 default, set per popover (280 for the template choice) |
| Offset from trigger | 6 |
| Viewport margin | 12 |
| Radius | `--radius-card` 10 |
| Shadow | `--shadow-lg` 0 14px 40px rgba(16,32,44,.16) |
| Header | 47 tall: the 30 px close button, 8 px above and below, and a 1 px bottom border. 10 px left and right, 8 gap; title 12.5 · 600 |
| Header icon tile | 28 × 28, 6 padding, 6 radius |
| Close button | 30 × 30, 6 radius, 1px border |
| Body padding | 8, 2 between options |
| Option | Minimum 44 tall, 11px 12px padding, 8 radius, 16px radio |
| Preview popover | 430 wide, up to 548 tall, footer action full width |
| Enter | Fade, 120ms |

### Web Implementation (HTML & React)

**HTML**

```
<button type="button" class="selbox trigger-open" aria-haspopup="dialog" aria-expanded="true" aria-controls="tpl-pop">
  <!-- ic('report', 14) --> Default Template <!-- ic('down', 14) -->
</button>

<div class="sr-pop" id="tpl-pop" role="dialog" aria-labelledby="tpl-title"
     style="left:…px; top:…px; width:280px; max-height:…px">
  <div class="sr-pop-h">
    <!-- ic('report', 14) -->
    <b id="tpl-title">Report template</b>
    <button type="button" class="popover-close" aria-label="Close popover"><!-- ic('x', 14) --></button>
  </div>
  <div class="sr-pop-b">
    <button type="button" class="sr-opt on" aria-pressed="true">
      <span class="sr-radio"></span><span class="sr-opt-t"><b>Default Template</b></span>
    </button>
    <button type="button" class="sr-opt" aria-pressed="false">
      <span class="sr-radio"></span><span class="sr-opt-t"><b>UK / Europe Template</b></span>
    </button>
  </div>
</div>
```

**React (TSX)**

```
import { Popover } from "@/components/ui/Popover";

<Popover
  trigger={<SelectBox icon={<Ic n="report" s={14} />}>{template}</SelectBox>}
  title="Report template"
  icon={<Ic n="report" s={14} />}
  width={280}
>
  {(close) =>
    TEMPLATES.map((t) => (
      <Option key={t} selected={t === template} onSelect={() => { setTemplate(t); close(); }}>
        {t}
      </Option>
    ))
  }
</Popover>
```

| Prop | Type | Default |
| --- | --- | --- |
| `trigger` | `ReactElement` | — |
| `title` | `string` | — |
| `icon` | `ReactNode` | — |
| `width` | `number` | `260` |
| `align` | `"start" | "end"` | Fits the viewport |
| `children` | `(close: () => void) => ReactNode` | — |

### Accessibility

#### Keyboard interaction

| Key | Action |
| --- | --- |
| Enter, Space | On the trigger, opens or closes the popover. On an option, picks it |
| Tab, Shift+Tab | Moves through the controls inside the popover |
| Escape | Closes the popover. Focus returns to the trigger |

#### Screen readers

- Do. Give the trigger `aria-haspopup="dialog"`, `aria-expanded`, and `aria-controls` while open.
- Do. Give the panel `role="dialog"` and name it from its title with `aria-labelledby`, or with `aria-label`.
- Do. Mark the chosen option in code, with `aria-pressed` or `aria-checked`, not by color alone.
- Do. Name every icon-only control: Close popover, Close quick view, Back to search filters.
- Don’t. Set `aria-modal` on a popover. The page behind stays available.

#### Contrast and focus

| Pair | Ratio | Requirement |
| --- | --- | --- |
| Title `--fg` on white | 11.5:1 | 4.5:1 text |
| Header action `--primary` on white | 9.6:1 | 4.5:1 text |
| Header icon `--primary` on `--primary-50` | 8.4:1 | 3:1 non-text |
| Panel edge `--border` on white | 1.2:1 | Below 3:1. The `--shadow-lg` and the open trigger separate it from the page |
| Focus ring on white | 9.6:1 | 3:1 non-text |

Keyboard focus shows the 2px `--primary` ring. Ratios are computed from the token values.

---

## Menu

> A short list of actions or one choice, anchored to its trigger. Destructive items confirm first.

### Usage & Rules

#### Overview

A menu is a short list of actions or one choice, anchored to the button that opens it. Use it to keep secondary actions out of the way: the actions on one record, display options for a table, or a status.
Menu Open it with a click, Enter, or Down arrow. Arrow keys move; Escape closes and returns focus.

```
<button type="button" class="sp-icn sm" aria-label="Manage schedule" title="Manage schedule"
        aria-haspopup="menu" aria-expanded="true" aria-controls="sched-menu">
  <!-- ic('more', 15) -->
</button>

<div class="mgmt-menu" id="sched-menu" role="menu" aria-label="Manage schedule"
     style="top:…px; left:…px; width:250px">
  <div class="mgmt-h" aria-hidden="true">Manage schedule</div>
  <button type="button" role="menuitem" tabindex="-1">Add work order</button>
  <button type="button" role="menuitem" tabindex="-1">Email schedule details</button>
  <div class="mgmt-div" role="separator"></div>
  <button type="button" role="menuitem" tabindex="-1">Close schedule</button>
  <button type="button" role="menuitem" tabindex="-1" class="danger">Cancel schedule</button>
</div>
```

#### When to use

- Do. Use a menu for the record actions of one item, opened from its header or detail view.
- Do. Separate a destructive item with a divider, last in the list. It opens the confirmation dialog.
- Do. Keep a table’s overflow to display preferences only: row height and the column filter row.
- Don’t. Put a kebab on every row when the row has one clear destination. Make the row the route and put record actions on the detail screen.
- Don’t. Let a menu item change status or delete straight away. A context menu never mutates status directly.
- Don’t. Repeat refresh, reset table, or table settings in the overflow. They already have their own controls.
- Don’t. Make a read-only status look like a dropdown. Only a status the user can change gets a chevron.

#### Anatomy

Anatomy Trigger, optional header, items, divider, destructive item.

| Part | Rule |
| --- | --- |
| Trigger | A labeled button with a chevron, or an icon-only kebab with an accessible name. Carries `aria-haspopup="menu"` and `aria-expanded` |
| Surface | White, 1px `--border`, `--radius-card`, `--shadow-lg` |
| Header | Optional. Names the menu in one short line |
| Item | Sentence case, verb first. Optional 14px icon before the label |
| Divider | Separates safe items from items that change the record’s state |
| Destructive item | Last, in the error color. Opens a confirmation |

#### Variants

##### Record actions
The kebab on a record’s header opens its actions. Safe items come first. A divider separates the items that change the record’s state.
**Record actions (HTML)**

```
<button type="button" class="sp-icn sm" aria-label="Manage schedule" title="Manage schedule"
        aria-haspopup="menu" aria-expanded="true" aria-controls="sched-menu">
  <!-- ic('more', 15) -->
</button>

<div class="mgmt-menu" id="sched-menu" role="menu" aria-label="Manage schedule"
     style="top:…px; left:…px; width:250px">
  <div class="mgmt-h" aria-hidden="true">Manage schedule</div>
  <button type="button" role="menuitem" tabindex="-1">Add work order</button>
  <button type="button" role="menuitem" tabindex="-1">Email schedule details</button>
  <div class="mgmt-div" role="separator"></div>
  <button type="button" role="menuitem" tabindex="-1">Close schedule</button>
  <button type="button" role="menuitem" tabindex="-1" class="danger">Cancel schedule</button>
</div>
```

##### Table overflow
The last control in a register toolbar. It holds how the table is drawn and nothing that filters data. Table settings and refresh keep their own buttons.
Table overflow The toolbar order: export, table settings, then overflow.

```
<button type="button" class="icon-btn" aria-label="More table options" title="More table options"
        aria-haspopup="menu" aria-expanded="true" aria-controls="table-menu">
  <!-- ic('more', 16) -->
</button>

<div class="menu wo-menu" id="table-menu" role="menu" aria-label="More table options"
     style="position:fixed; top:…px; left:…px">
  <div role="group" aria-labelledby="rh-head">
    <div class="wo-menu-head" id="rh-head">Row height</div>
    <button type="button" role="menuitemradio" aria-checked="true" class="on" tabindex="-1">
      <!-- ic('grid', 14) --> <span>Comfortable</span>
    </button>
    <button type="button" role="menuitemradio" aria-checked="false" tabindex="-1">
      <!-- ic('list', 14) --> <span>Compact</span>
    </button>
  </div>
  <div class="wo-menu-sep" role="separator"></div>
  <button type="button" role="menuitem" tabindex="-1">
    <!-- ic('table', 14) --> <span>Show column filter row</span>
  </button>
</div>
```

##### Status selector
A status the user can change is a `.statectl`: a compact rounded rectangle with a chevron. It opens a menu of the allowed states. The schedule status menu holds only Tentative and Confirmed. Closing and cancelling go through their own workflows.
Status selector The current state is checked. Choosing applies it and closes the menu.

```
<button type="button" class="statectl b-revision" aria-haspopup="menu" aria-expanded="false"
        aria-label="Schedule status: Tentative. Change status">
  <span class="d"></span>Tentative <!-- ic('down', 12) -->
</button>

<div class="mgmt-menu stm" role="menu" aria-label="Schedule status" style="top:…px; right:…px; width:232px">
  <div class="mgmt-h" aria-hidden="true">Schedule status</div>
  <button type="button" role="menuitemradio" aria-checked="true" class="on">
    <span class="stm-dot st-revision"></span>Tentative <!-- ic('checkmini', 13) -->
  </button>
  <button type="button" role="menuitemradio" aria-checked="false">
    <span class="stm-dot st-issued"></span>Confirmed
  </button>
</div>
```

##### Entity menu
A long list of one choice gets a search field on top that narrows the list as you type. The panel is a dialog holding a menu, so focus starts in the search field.
Entity menu Type to narrow. Down arrow moves into the list.

```
<button type="button" class="selbox trigger-open" aria-haspopup="dialog" aria-expanded="true"
        aria-label="Entity: Esco Micro Pte. Ltd.. Change entity">
  <!-- ic('building', 14) --><span>Esco Micro Pte. Ltd.</span><!-- ic('down', 12) -->
</button>

<div class="menu entity-menu" role="dialog" aria-label="Entity" style="position:fixed; top:…px; right:…px">
  <div class="em-search">
    <!-- ic('search', 14) -->
    <input class="finp" placeholder="Search entity…" aria-label="Search entity">
  </div>
  <div class="em-list" role="menu" aria-label="Entities">
    <button type="button" class="sf-ent on" role="menuitemradio" aria-checked="true">
      <span>Esco Micro Pte. Ltd.</span><!-- ic('checkmini', 14) -->
    </button>
    …
  </div>
  <div class="em-empty" role="status" hidden>No entity matches</div>
</div>
```

#### Behavior and states

- Opens 6–8px below the trigger and is pulled back inside the viewport when it would overflow.
- The trigger shows an open state while the menu exists.
- Every menu is a toggle. The same trigger closes it; another trigger swaps it.
- Click outside or Escape closes it. Choosing an item closes it and runs the action.
- A long menu scrolls inside a 320px maximum height.
- A `.menu` opened from inside a dialog sits above it: z-index 84 over the scrim’s 78.

##### Responsive

- Below 780px, toolbars may move optional controls into the overflow menu.
- On the mobile app, kebab menus open as action sheets with large, full-width rows.

#### Related
Dialog
Popover for a choice that needs a header or a preview; Dialog for the confirmation a destructive item opens; Status pill for read-only status.

### Style Tokens & Measurements

#### Screen widths

- Desktop 1180 px and wider No change
- Small laptop 900 – 1179 px No change
- Tablet 640 – 899 px Below 780 px, toolbars may move optional controls into the overflow menu.
- Phone (web) Below 640 px No change

#### Color

| Part | Background | Border | Text |
| --- | --- | --- | --- |
| Surface | #FFFFFF | `--border` | — |
| Item | transparent | — | `--fg-2` |
| Item, hover (`.menu`) | `--muted` | — | `--fg-2` |
| Item, hover (`.mgmt-menu`) | `--primary-50` | — | `--primary` |
| Item, selected | `--primary-50` | — | `--primary` with a check |
| Header | `--muted` | bottom `--border` | `--fg-2` |
| Divider | `--border` | — | — |
| Destructive item | transparent | — | `--error` or `--rejected-fg` |
| Destructive item, hover | `--rejected-bg` | — | `--rejected-fg` |

#### Specifications

| Property | .menu | .mgmt-menu |
| --- | --- | --- |
| Width | Minimum 190 | Set per menu, 230–250 |
| Maximum height | 320, scrolls | — |
| Padding | 6 | 0, items run edge to edge |
| Radius | `--radius-card` 10 | `--radius-card` 10 |
| Shadow | `--shadow-lg` | `--shadow-lg` |
| Item padding | 8 × 10 | 11 × 14 |
| Item text | 13 · 400 | 12.5 · 500 |
| Item radius | `--radius-control` 6 | 0, 1px rule between items |
| Icon | 14, 8 gap | — |
| Header | — | 11 × 14 padding, 11.5 · 700 |
| Offset from trigger | 6 | 6–8 |

| Part | Value |
| --- | --- |
| Status selector | `--statectl-h` 28 tall, 0 6 0 10 padding, `--radius-control` 6, `--statectl-fs` 11.5 · 600 |
| Selector dot | 6, current color |
| Menu dot | 8, the status family’s foreground |
| Entity menu | Minimum 300 wide, up to min(70vh, 440px) tall, 8 padding, 36 search field |

### Web Implementation (HTML & React)

**HTML**

```
<button type="button" class="sp-icn sm" aria-label="Manage schedule" title="Manage schedule"
        aria-haspopup="menu" aria-expanded="true" aria-controls="sched-menu">
  <!-- ic('more', 15) -->
</button>

<div class="mgmt-menu" id="sched-menu" role="menu" aria-label="Manage schedule"
     style="top:…px; left:…px; width:250px">
  <div class="mgmt-h" aria-hidden="true">Manage schedule</div>
  <button type="button" role="menuitem" tabindex="-1">Add work order</button>
  <button type="button" role="menuitem" tabindex="-1">Email schedule details</button>
  <div class="mgmt-div" role="separator"></div>
  <button type="button" role="menuitem" tabindex="-1">Close schedule</button>
  <button type="button" role="menuitem" tabindex="-1" class="danger">Cancel schedule</button>
</div>
```

**React (TSX)**

```
import { Menu, MenuItem, MenuSeparator } from "@/components/ui/Menu";

<Menu label="Manage schedule" trigger={<IconButton label="Manage schedule" icon={<Ic n="more" s={15} />} />}>
  <MenuItem onSelect={addWorkOrder}>Add work order</MenuItem>
  <MenuItem onSelect={emailDetails}>Email schedule details</MenuItem>
  <MenuSeparator />
  <MenuItem onSelect={openCloseSchedule}>Close schedule</MenuItem>
  <MenuItem danger onSelect={openCancelConfirmation}>Cancel schedule</MenuItem>
</Menu>
```

| Prop | Type | Default |
| --- | --- | --- |
| `label` | `string` | — |
| `trigger` | `ReactElement` | — |
| `align` | `"start" | "end"` | `"start"` |
| `MenuItem.danger` | `boolean` | `false` |
| `MenuItem.checked` | `boolean` | — (makes it a radio item) |
| `MenuItem.onSelect` | `() => void` | — |

### Accessibility

#### Keyboard interaction

| Key | Action |
| --- | --- |
| Enter, Space, Down arrow | On the trigger, opens the menu and focuses the first item, or the checked one |
| Up arrow | On the trigger, opens the menu and focuses the last item |
| Down arrow, Up arrow | Moves to the next or previous item, wrapping at the ends |
| Home, End | Moves to the first or last item |
| Enter, Space | Runs the focused item and closes the menu |
| Escape | Closes the menu. Focus returns to the trigger |
| Tab | Closes the menu and moves on |

#### Screen readers

- Do. Give the menu `role="menu"` and a name, and each item `role="menuitem"`.
- Do. Use `menuitemradio` with `aria-checked` for one choice, such as a status or row height.
- Do. Name a kebab trigger for what it opens: Manage schedule, More table options. Add a tooltip with the same words.
- Do. Name a status selector with its current value and the action: Schedule status: Tentative. Change status.
- Don’t. Rely on the red color alone for a destructive item. Its label says what it does.

#### Contrast and focus

| Pair | Ratio | Requirement |
| --- | --- | --- |
| Item `--fg-2` on white | 8.4:1 | 4.5:1 text |
| Header `--fg-2` on `--muted` | 8.0:1 | 4.5:1 text |
| Hover `--primary` on `--primary-50` | 8.4:1 | 4.5:1 text |
| Destructive `--error` on white | 5.4:1 | 4.5:1 text |
| Destructive hover `--rejected-fg` on `--rejected-bg` | 4.6:1 | 4.5:1 text |
| Tentative selector `--revision-fg` on `--revision-bg` | 4.5:1 | 4.5:1 text |

Keyboard focus on an item shows the 2px `--primary` ring. Ratios are computed from the token values.
