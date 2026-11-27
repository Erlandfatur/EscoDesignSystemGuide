# Esco Feedback Components (Web)

Source: [Esco Design System — Components](https://designsystem-pearl.vercel.app/components). All tokens map to `assets/tokens.css` (and `assets/tailwind-v4-theme.css` / `assets/tailwind-v3-preset.ts` when using Tailwind).

## Contents

- [Notification](#notification) — Tells the user what changed since they last looked. Rows open their record; clearing moves them to history, never deletes.
- [Toast](#toast) — Confirms an action the user just took, in a few words, then leaves on its own.
- [Progress and loading](#progress-and-loading) — Shows that work is underway and how far it has come, without moving the layout.
- [Tooltip](#tooltip) — Names the result of an icon-only control on hover or focus. It reinforces the screen; it is never the only instruction.

---

## Notification

> Tells the user what changed since they last looked. Rows open their record; clearing moves them to history, never deletes.

### Usage & Rules

#### Overview

The notification panel opens from the bell in the top bar. It lists what changed for you: an assigned work order, an engineer check-in, a new report. Each row opens its record. Clearing a row moves it to history. Nothing is deleted.
Notification panel Live. Open a row, mark all as read, try selecting mode, or clear the panel.

#### When to use

- Do. Use the panel for events the user should know about later: assignments, check-ins, submitted reports.
- Do. Write the title as what happened, then one description line: the record number and the customer.
- Do. Use a toast to confirm an action the user just took. Use a quiet banner for a fact about the current page.
- Don’t. Send a notification for the action the user just performed. That is a toast.
- Don’t. Add a second line of detail, a status color, or a row tint. The card is three lines: title, description, time.

#### Anatomy

Anatomy Header, action bar, rows, load more.

```
<div class="notif-panel" role="dialog" aria-label="Notifications">
  <div class="notif-head">
    <span class="t">Notifications</span>
    <span class="notif-head-n">3 new</span>
    <button class="notif-head-link">View history (9)</button>
    <button class="sp-icn sm" aria-label="Close notifications"><!-- ic('x',15) --></button>
  </div>
  <div class="notif-actions" role="region" aria-label="Notification actions">
    <button class="notif-act"><!-- ic('checkmini',14) --><span>Mark all as read</span></button>
    <button class="notif-act"><!-- ic('trash',14) --><span>Clear notifications</span></button>
    <span class="notif-actions-sp"></span>
    <button class="notif-act icon ghost tip" data-tip="Select notifications"
            aria-label="Select notifications"><!-- ic('checkmini',15) --></button>
  </div>
  <div class="notif-body">
    <!-- one .ncard per notification -->
    <button class="notif-load-more">Load 6 more<span class="nlm-n">8 left</span></button>
  </div>
</div>
```

| Part | Rule |
| --- | --- |
| Header | Title, unread count as "N new", View history link with the history count, close button |
| Action bar | Directly under the header: Mark all as read, Clear notifications, and Select notifications. Fixed 50px tall |
| Icon tile | 36 × 36 tile with the module icon at 17px. Same for read and unread |
| Title | What happened. Bold when unread |
| Description | One line: "WO-2422 · Lumière Innovations", or "Alejandro Cruz at Aurora Dynamics" without a record number. Truncates with an ellipsis |
| Time | Relative: 2 min ago, Yesterday. History adds "· In history" |
| Right rail | The red unread dot. On hover or focus the more button takes the same slot |
| Load more | Shows six rows per page: "Load 6 more" with how many are left |

#### Variants

Unread and read Unread: bold title and the red dot. Read: regular weight, no dot.

```
<div class="ncard unread" tabindex="0" role="button"
     aria-label="Unread. New work order assigned. WO-2422 · Lumière Innovations. 2 min ago. Press to open.">
  <span class="ncard-ic"><!-- ic('wo',17) --></span>
  <div class="ncard-main">
    <div class="ncard-t">New work order assigned</div>
    <div class="ncard-desc">WO-2422 · Lumière Innovations</div>
    <div class="ncard-time">2 min ago</div>
  </div>
  <span class="ncard-right">
    <span class="ncard-flag" aria-hidden="true"></span>
    <button class="ncard-more" aria-label="Actions for New work order assigned"><!-- ic('more',15) --></button>
  </span>
</div>
```

Selecting mode The action bar turns into the selection bar. Rows become checkboxes.

```
<div class="notif-actions selecting" role="region" aria-label="Selection actions">
  <button class="notif-selall" aria-pressed="false">
    <span class="notif-selall-box" aria-hidden="true"></span>
    2 selected
  </button>
  <span class="notif-actions-sp"></span>
  <button class="notif-act"><!-- ic('checkmini',14) --><span>Mark as read</span></button>
  <button class="notif-act"><!-- ic('trash',14) --><span>Clear</span></button>
  <button class="notif-act icon ghost tip" data-tip="Cancel selection" aria-label="Cancel selection"><!-- ic('x',15) --></button>
</div>
<!-- each row becomes a checkbox: role="checkbox" aria-checked, class "selecting", "picked" when on -->
<div class="ncard picked selecting" tabindex="0" role="checkbox" aria-checked="true" aria-label="…">
  <span class="ncard-pick"><input type="checkbox" tabindex="-1" checked aria-hidden="true"></span>
  …
</div>
```

Empty Says what happened and where cleared rows went.

```
<div class="notif-empty">
  <span class="notif-empty-ic"><!-- ic('bell',22) --></span>
  <h4>You're all caught up</h4>
  <p>New notifications show up here. Cleared ones stay in history.</p>
  <button class="btn btn-sm"><!-- ic('list',13) --> Open history (9)</button>
</div>
```

Loading History shows skeleton rows while the list is assembled.

```
<div class="ncard-skel" aria-hidden="true">
  <div class="skel sk-ic"></div>
  <div class="sk-lines"><div class="skel sk-l1"></div><div class="skel sk-l2"></div><div class="skel sk-l3"></div></div>
</div>
```

History row A cleared row keeps its time and adds where it lives.

Inline banner A quiet fact about the current page. Not a notification.

```
<div class="banner">
  <!-- ic('lock',15) -->
  These are the fixed five-state statuses used across the whole app.
</div>
```

#### Behavior and states

- The bell toggles the panel. The bell badge counts unread rows in the panel and shows 99+ above 99.
- Opening a row marks it read and goes to its record. In selecting mode the whole row toggles its checkbox.
- Mark all as read is disabled when nothing is unread. Clear and Select are disabled when the panel is empty.
- Clear notifications moves every row to history. It is not destructive, so it needs no confirmation.
- Cleared rows slide out (200ms) before the list redraws. Mark as read, clear, and restore end with a toast, such as "3 notifications moved to history".
- The more button opens a menu: Open, Mark as read (unread only), and Clear (move to history), or Restore to panel in history.
- History has search, a module and type filter shown as removable chips, and its own load more. It shows skeleton rows for 280ms while it loads.
- The panel and history open with a 180ms fade and 6px rise. Below 640px they span the screen with 12px side margins.
- Mobile: Notifications is a bottom navigation destination. Each row is a button with an icon tile, title, one line of detail, and a chevron.

#### Related
Toast
Toast confirms the action the user just took; Progress covers skeletons and loading; Menu for the row's more menu.

### Style Tokens & Measurements

#### Screen widths

- Desktop 1180 px and wider The panel opens under the bell: 74 px from the top, 24 px from the right, 392 px wide.
- Small laptop 900 – 1179 px No change
- Tablet 640 – 899 px No change
- Phone (web) Below 640 px The panel and history span the screen with 12 px on each side, 68 px from the top. Mark all as read and Clear show their icon only. The history filter shows one column.

#### Color

| Element | Token | Note |
| --- | --- | --- |
| Panel surface | #FFFFFF, border `--border-2` | Two-layer shadow |
| Unread count | `--error` on `--error-bg` | Red means unread, nothing else |
| Unread dot, bell badge | `--error` | Paired with the bold title |
| Icon tile | `--muted-2`, glyph `--primary` | Unread rows: `--primary-50` |
| Title, description, time | `--fg`, `--fg-3`, `--fg-4` | |
| View history link | `--primary` | Hover `--primary-700`, underlined |
| Action bar | #FFFFFF | Selecting: `--primary-50`, border `--primary-100` |
| Row hover | `--surface-2` | |
| Picked row | `--primary-50` | Inset 1px `--primary-100` |
| Banner | `--primary-50`, border `--primary-100` | Text `--primary-700`, icon `--primary` |

#### Specifications

| Property | Value |
| --- | --- |
| Panel width | min(392px, 100vw − 32px) |
| Panel position | Fixed, 74px from top, 24px from right. Max height 78vh |
| Panel radius | `--radius-card` 10 |
| Header padding | 16 14 14 18; title 14.5 · 600 |
| Action bar | 50 tall; buttons 36 (--h-md), 12 · 500 |
| Row padding, gap | 14 16, gap 12 (history rows: 14 18) |
| Icon tile | 36 × 36, `--radius-panel` 10, glyph 17 |
| Title, description, time | 13.5 · 500 (700 unread), 12, 11 |
| Unread dot | 8 × 8 |
| Page size | 6 rows per load |
| Motion | Open 180ms; hover 150ms; clear 200ms, then redraw at 220ms |
| History width | min(492px, 100vw − 32px), max height 84vh |

### Web Implementation (HTML & React)

**HTML**

```
<div class="notif-panel" role="dialog" aria-label="Notifications">
  <div class="notif-head">
    <span class="t">Notifications</span>
    <span class="notif-head-n">3 new</span>
    <button class="notif-head-link">View history (9)</button>
    <button class="sp-icn sm" aria-label="Close notifications"><!-- ic('x',15) --></button>
  </div>
  <div class="notif-actions" role="region" aria-label="Notification actions">
    <button class="notif-act"><!-- ic('checkmini',14) --><span>Mark all as read</span></button>
    <button class="notif-act"><!-- ic('trash',14) --><span>Clear notifications</span></button>
    <span class="notif-actions-sp"></span>
    <button class="notif-act icon ghost tip" data-tip="Select notifications"
            aria-label="Select notifications"><!-- ic('checkmini',15) --></button>
  </div>
  <div class="notif-body">
    <!-- one .ncard per notification -->
    <button class="notif-load-more">Load 6 more<span class="nlm-n">8 left</span></button>
  </div>
</div>

<div class="ncard unread" tabindex="0" role="button"
     aria-label="Unread. New work order assigned. WO-2422 · Lumière Innovations. 2 min ago. Press to open.">
  <span class="ncard-ic"><!-- ic('wo',17) --></span>
  <div class="ncard-main">
    <div class="ncard-t">New work order assigned</div>
    <div class="ncard-desc">WO-2422 · Lumière Innovations</div>
    <div class="ncard-time">2 min ago</div>
  </div>
  <span class="ncard-right">
    <span class="ncard-flag" aria-hidden="true"></span>
    <button class="ncard-more" aria-label="Actions for New work order assigned"><!-- ic('more',15) --></button>
  </span>
</div>
```

**React (TSX)**

```
import { NotificationPanel } from "@/components/ui/NotificationPanel";

<NotificationPanel
  open={open}
  onClose={() => setOpen(false)}
  items={active}                     // uncleared notifications
  historyCount={cleared.length}
  onOpenItem={(n) => openRecord(n)}  // marks read, then routes
  onMarkAllRead={markAllRead}
  onClear={(ids) => moveToHistory(ids)}
  onOpenHistory={() => setView("history")}
/>
```

| Prop | Type | Default |
| --- | --- | --- |
| `open` | `boolean` | `false` |
| `items` | `Notification[]` | — |
| `historyCount` | `number` | `0` |
| `pageSize` | `number` | `6` |
| `onOpenItem` | `(n: Notification) => void` | — |
| `onMarkAllRead` | `() => void` | — |
| `onClear` | `(ids: number[]) => void` | — |
| `onOpenHistory` | `() => void` | — |

### Accessibility

#### Keyboard interaction

| Key | Action |
| --- | --- |
| Tab | Moves through the header, the action bar, each row, and each row's more button |
| Enter, Space on a row | Opens the record. In selecting mode, toggles the row |
| Enter, Space on a button | Runs the action |

#### Screen readers

- Do. Name the panel: `role="dialog"` with `aria-label="Notifications"`.
- Do. Give each row one spoken sentence: "Unread. New work order assigned. WO-2422 · Lumière Innovations. 2 min ago. Press to open."
- Do. Put the unread count in the bell's name: "Notifications — 3 unread". Hide the badge digits with `aria-hidden`.
- Do. In selecting mode, use `role="checkbox"` and `aria-checked` on each row, and `aria-pressed` on Select all.
- Do. Name each more button after its row: "Actions for New work order assigned".
- Don’t. Rely on the red dot alone. Unread rows also have a bold title and the word "Unread" in their name.

#### Contrast and focus

| Pair | Ratio | Requirement |
| --- | --- | --- |
| `--fg` title on white | 11.6:1 | 4.5:1 text |
| `--fg-3` description on white | 6.2:1 | 4.5:1 text |
| `--fg-4` time on white | 4.7:1 | 4.5:1 text |
| `--error` count on `--error-bg` | 4.7:1 | 4.5:1 text |
| `--error` unread dot on white | 5.4:1 | 3:1 non-text |
| Row focus | Inset 2px primary ring, 9.6:1 on white | 3:1 non-text |

---

## Toast

> Confirms an action the user just took, in a few words, then leaves on its own.

### Usage & Rules

#### Overview

A toast confirms that an action just happened: saved, exported, moved. It appears at the bottom center, says the result in a few words, and leaves on its own. It never asks for a decision.
Toast Live. Press an action to see its confirmation.

Show JavaScript

```
function toast(m){
  const d=document.createElement('div');
  d.textContent=m;
  d.style.cssText='position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#11202c;color:#fff;padding:11px 18px;border-radius:8px;font-size:13px;z-index:90;box-shadow:var(--shadow-lg)';
  document.body.appendChild(d);
  setTimeout(()=>d.remove(),2200);
}

toast('Schedule note saved');
toast(`${n} notification${n===1?'':'s'} marked as read`);
```

#### When to use

- Do. Confirm an action the user just took, with its result: "12 records exported", "Schedule note saved".
- Do. Include the count and the object when there is one: "3 notifications moved to history".
- Do. Say when nothing happened: "Nothing unread", "No read notifications to clear".
- Don’t. Put an error that blocks the user in a toast. Show it inline, next to the control that has to change.
- Don’t. Put information the user must act on later in a toast. It disappears. Use the notification panel.

#### Anatomy

Web One line of text on the ink surface.

Mobile Check icon, message, full width above navigation.

| Part | Rule |
| --- | --- |
| Container | Web: `--ink` surface, 8 radius, large shadow. Mobile: 16 radius, no shadow |
| Message | Plain text, sentence case. The result first, no trailing period |
| Icon | Mobile only: a check circle at 19, before the message |
| Action | None in use. The mobile stylesheet has an action slot (.sAction); snack() shows text only |

#### Variants

Web toast Bottom center of the window, above everything.

```
<!-- toast('Schedule note saved') creates this, then removes it after 2200ms -->
<div style="position:fixed;bottom:24px;left:50%;transform:translateX(-50%);
            background:#11202c;color:#fff;padding:11px 18px;border-radius:8px;
            font-size:13px;z-index:90;box-shadow:var(--shadow-lg)">
  Schedule note saved
</div>
```

Mobile snackbar Live. It takes its own row above navigation, so it never covers records.

```
<!-- FSM-Mobile: one element, placed before the bottom navigation -->
<div class="snackbar" id="snackbar" role="status" aria-live="polite" aria-atomic="true">
  <i data-icon="check-circle"></i><span id="snackText"></span>
</div>
<nav class="navbar" aria-label="Main navigation">…</nav>

<script>
  snack('Schedule note saved');   // adds .show, removes it after 2600ms
</script>
```

#### Behavior and states

- Web: the toast stays for 2.2 seconds, then is removed. It has no close button and takes no focus.
- Mobile: the snackbar stays for 2.6 seconds. A new message replaces the current one and restarts the timer.
- Mobile: the snackbar sits in the layout above the bottom navigation, so content above it stays visible.
- Toasts follow actions, including bulk ones. A destructive action is confirmed in a dialog first; the toast reports the result.

#### Related
Notification
Notification for events the user reads later; Dialog to confirm a destructive action before the toast reports it.

### Style Tokens & Measurements

#### Screen widths

- Desktop 1180 px and wider Fixed 24 px above the bottom of the window, centered. Stays 2.2 seconds.
- Small laptop 900 – 1179 px No change
- Tablet 640 – 899 px No change
- Phone (web) Below 640 px No change

#### Color

| Platform | Surface | Text | Icon |
| --- | --- | --- | --- |
| Web | `--ink` #11202C | #FFFFFF | — |
| Mobile, light | #2B3947 | #F1F4F7 | #7FD1A8 |
| Mobile, dark | #E8EEF4 | #0F151C | #146C34 |

#### Specifications

| Property | Web | Mobile |
| --- | --- | --- |
| Position | Fixed, 24 from the bottom, centered | In flow, before the bottom navigation |
| Padding | 11 18 | 12 16, margin 8 12 |
| Radius | `--radius-field` 8 | 16 |
| Text | 13 | 14 (0.875rem) |
| Icon | — | 19, gap 12 |
| Shadow | `--shadow-lg` | None |
| Layer | z-index 90 | — |
| Duration | 2200ms | 2600ms |

### Web Implementation (HTML & React)

JavaScript js

```
function toast(m){
  const d=document.createElement('div');
  d.textContent=m;
  d.style.cssText='position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#11202c;color:#fff;padding:11px 18px;border-radius:8px;font-size:13px;z-index:90;box-shadow:var(--shadow-lg)';
  document.body.appendChild(d);
  setTimeout(()=>d.remove(),2200);
}

toast('Schedule note saved');
toast(`${n} notification${n===1?'':'s'} marked as read`);
```

**React (TSX)**

```
import { useToast } from "@/components/ui/Toast";

const toast = useToast();

async function save() {
  await saveNote(note);
  toast("Schedule note saved");
}

// in the root layout, once: one polite live region that renders the current message
<ToastRegion />
```

| Prop | Type | Default |
| --- | --- | --- |
| `message` | `string` | — |
| `duration` | `number` | `2200` |

### Accessibility

#### Keyboard interaction

| Key | Action |
| --- | --- |
| None | The toast takes no focus and has no controls. Focus stays on the control that started the action |

#### Screen readers

- Do. Render one live region with `role="status"`, `aria-live="polite"`, and `aria-atomic="true"`, and put the message inside it. The mobile snackbar does this.
- Do. Keep the live region in the page before the message arrives, so screen readers announce the change.
- Do. Write the full result in the text. "Exported" alone does not say what.
- Don’t. Append a new element with no role for each message. Web toast() does this today, so screen readers miss it.
- Don’t. Put a link or button in a toast that disappears. Keyboard and screen reader users cannot reach it in time.

#### Contrast and focus

| Pair | Ratio | Requirement |
| --- | --- | --- |
| White on `--ink` | 16.6:1 | 4.5:1 text |
| Mobile text #F1F4F7 on #2B3947 | 10.7:1 | 4.5:1 text |
| Mobile icon #7FD1A8 on #2B3947 | 6.5:1 | 3:1 non-text |

---

## Progress and loading

> Shows that work is underway and how far it has come, without moving the layout.

### Usage & Rules

#### Overview

Progress tells the user that work is happening and how far it has come. A control that is waiting keeps its size and its name. Content that is loading shows its future shape. A multi-step task shows the steps and where the user is.
Loading button Live. Press Save schedule.

```
<!-- keeps its width; the label stays in the DOM as the accessible name -->
<button type="button" class="btn btn-primary loading" aria-busy="true">Save schedule</button>
<button type="button" class="btn loading" aria-busy="true">Export all</button>
```

#### When to use

- Do. Put the spinner in the button that started the work. The button keeps its width.
- Do. Use a skeleton that mirrors the layout being loaded, so nothing reflows when content arrives.
- Do. Show steps and a determinate bar in a wizard, with "Step 2 of 3" for assistive technology.
- Do. Replace a loading message with a real result, including an empty one: "No attachments have been added to WO-2422."
- Don’t. Cover the page with a spinner, or shrink a control to a spinner. Loading preserves dimensions and the label.

#### Anatomy

| Pattern | Parts | Where |
| --- | --- | --- |
| Button spinner | 14px ring with a transparent top, centered; label kept but transparent | Any .btn while an action runs |
| Skeleton | Shimmering blocks in the shape of the coming content | Calendar grid, notification history, schedule history |
| Loading text | A short sentence in the space the content will fill, with aria-busy | Attachments, history count ("Loading…") |
| Wizard stepper | Numbered dots joined by lines; current step ringed and named in bold blue; finished steps filled | Mobile wizards |
| Linear progress | 4dp track with a determinate fill | Mobile wizards |

#### Variants

Button spinner Primary and secondary. Both keep their width.

```
<!-- keeps its width; the label stays in the DOM as the accessible name -->
<button type="button" class="btn btn-primary loading" aria-busy="true">Save schedule</button>
<button type="button" class="btn loading" aria-busy="true">Export all</button>
```

Skeleton Notification history while it loads.

```
<!-- a skeleton mirrors the shape of what is coming -->
<div class="ncard-skel" aria-hidden="true">
  <div class="skel sk-ic"></div>
  <div class="sk-lines">
    <div class="skel sk-l1"></div><div class="skel sk-l2"></div><div class="skel sk-l3"></div>
  </div>
</div>
```

Layout skeleton The calendar loads as its own grid: header strip, engineer column, rows.

Loading text For short waits inside a section.

```
<div class="jd-attachments-body" aria-busy="true">Loading attachments…</div>
<!-- then -->
<div class="jd-attachments-body">No attachments have been added to WO-2422.</div>
```

Wizard stepper Mobile. Finished, current, and next steps.

```
<!-- renderWizardStepper(host, ['Customer','Delivery','Problem'], 1) -->
<nav class="flow-stepper wizard-stepper" aria-label="Defect report steps">
  <div class="flow-step complete"><span class="flow-step-dot">1</span><span class="flow-step-name">Customer</span></div>
  <span class="flow-step-line complete" aria-hidden="true"></span>
  <div class="flow-step active" aria-current="step"><span class="flow-step-dot">2</span><span class="flow-step-name">Delivery</span></div>
  <span class="flow-step-line" aria-hidden="true"></span>
  <div class="flow-step"><span class="flow-step-dot">3</span><span class="flow-step-name">Problem</span></div>
</nav>
```

Linear progress Mobile. 4dp determinate track.

```
<div class="src-progress" role="progressbar" aria-label="Service report progress"
     aria-valuemin="1" aria-valuemax="3" aria-valuenow="2"
     aria-valuetext="Step 2 of 3, Work orders" style="--src-progress:.66"></div>
```

Mobile wizard Live. Next and Back move the stepper and the progress bar together.

#### Behavior and states

- A loading button ignores pointer input until the work ends. Its label stays as the accessible name.
- The skeleton shimmer runs on a 1.4s loop. The notification history shows it for 280ms; the calendar shows it until the grid is ready.
- Loading text is replaced by the result, including an empty result that says what is missing.
- The stepper marks the current step with `aria-current="step"`. Finished steps fill blue; the line to them turns blue.
- The linear bar animates its width in 320ms. Create service report also announces "Step 1 of 3 · Work orders" in a status region.
- In Create service report the 4dp bar is visually hidden today; the stepper carries the visual progress and the bar keeps the value for assistive technology.
- On mobile, reduced motion turns animations and transitions off.

#### Related
Button
Button for the loading state of an action; Notification for the history skeleton; Toast to confirm the result.

### Style Tokens & Measurements

#### Screen widths

- Desktop 1180 px and wider Loading buttons keep their size. Skeletons take the shape of the content they replace.
- Small laptop 900 – 1179 px No change
- Tablet 640 – 899 px No change
- Phone (web) Below 640 px No change

#### Color

| Element | Token |
| --- | --- |
| Spinner on primary | #FFFFFF ring |
| Spinner on other buttons | `--fg-2` |
| Skeleton shimmer | `--muted-2` to `--border-2` |
| Stepper: current and finished dot | `--esco-blue`, ring `--esco-tint` on the current one |
| Stepper: next dot and line | `--outline-strong` |
| Stepper: current name | `--esco-blue` |
| Linear progress | Fill `--esco-blue`, track `--esco-tint` |

#### Specifications

| Property | Value |
| --- | --- |
| Button spinner | 14 × 14, 2px ring, 0.6s linear rotation |
| Skeleton | `--radius-field` 8, shimmer 1.4s ease, infinite |
| Notification skeleton row | Tile 36 × 36; lines 11, 10, 9 tall at 62%, 44%, 28% width; corners `--radius-field` 8 (the shared .skel rule wins) |
| Stepper dot | 28 × 28, 1.5px border, 13 · 600; current ring 4px |
| Stepper name | 13, current 600 |
| Stepper line | 2 tall, 13 from the top, 2 radius |
| Stepper step | Up to 96 wide, at least 48 |
| Linear progress | 4 tall, fill width animates 320ms |

### Web Implementation (HTML & React)

**HTML**

```
<!-- keeps its width; the label stays in the DOM as the accessible name -->
<button type="button" class="btn btn-primary loading" aria-busy="true">Save schedule</button>
<button type="button" class="btn loading" aria-busy="true">Export all</button>

<!-- a skeleton mirrors the shape of what is coming -->
<div class="ncard-skel" aria-hidden="true">
  <div class="skel sk-ic"></div>
  <div class="sk-lines">
    <div class="skel sk-l1"></div><div class="skel sk-l2"></div><div class="skel sk-l3"></div>
  </div>
</div>

<div class="jd-attachments-body" aria-busy="true">Loading attachments…</div>
<!-- then -->
<div class="jd-attachments-body">No attachments have been added to WO-2422.</div>
```

**React (TSX)**

```
import { Button } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/Skeleton";

<Button variant="primary" loading={saving} onClick={save}>Save schedule</Button>

<section aria-busy={loading}>
  {loading ? <Skeleton rows={4} /> : <NotificationList items={items} />}
</section>
```

| Prop | Type | Default |
| --- | --- | --- |
| Button `loading` | `boolean` | `false` |
| Skeleton `rows` | `number` | — |

### Accessibility

#### Keyboard interaction

| Key | Action |
| --- | --- |
| Tab | A loading button stays in the tab order with its name. Skeletons and progress bars take no focus |
| Enter, Space | Must not start the action twice. pointer-events: none stops the pointer only, so the handler also ignores keys while loading |

#### Screen readers

- Do. Set `aria-busy="true"` on the button or region that is loading, and remove it when done.
- Do. Hide skeleton blocks with `aria-hidden="true"`. They have no meaning to read.
- Do. Give a progress bar `role="progressbar"`, a label, `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, and a text value such as "Step 2 of 3, Work orders".
- Do. Mark the current wizard step with `aria-current="step"`.
- Don’t. Remove the button label while loading. Without it the button has no name.

#### Contrast and focus

| Pair | Ratio | Requirement |
| --- | --- | --- |
| Linear fill `--esco-blue` on track `--esco-tint` | 8.4:1 | 3:1 non-text |
| Current step name `--esco-blue` on white | 9.6:1 | 4.5:1 text |
| Spinner (white) on primary | 9.6:1 | 3:1 non-text |
| Skeleton blocks | Below 3:1 | Decorative and hidden from assistive technology; the region carries aria-busy |

---

## Tooltip

> Names the result of an icon-only control on hover or focus. It reinforces the screen; it is never the only instruction.

### Usage & Rules

#### Overview

A tooltip names the result of an icon-only control when the pointer rests on it or the control gets focus. It reinforces what the screen already shows. It is never the only way to learn what a control does.
Icon-only controls Live. Rest the pointer for under half a second, or tab to a button.

```
<!-- an anchor opts in with BOTH .tip and data-tip -->
<button class="sp-icn sm tip" data-tip="Open full day agenda" aria-label="Open full day agenda">
  <!-- ic('report',15) -->
</button>

<!-- one host at the end of <body>; showTip() renders the bubble here -->
<div id="tipHost"></div>
<!-- <div class="tip-pop on" style="left:…px;top:…px">Open full day agenda</div> -->
```

#### When to use

- Do. Give every icon-only control a tooltip that says the result of pressing it: "Open full day agenda".
- Do. Use icon-only only for universally understood actions, such as open, download, print, refresh, close.
- Do. Use a tip to add detail to a visible label, like the full search scope behind an info button.
- Don’t. Hide the only instruction, a required value, or an error in a tooltip. Touch users never see it.
- Don’t. Put links, buttons, or anything to select inside a tooltip. Use a popover.

#### Anatomy

Anatomy Anchor, then the bubble below it on the ink surface.

| Part | Rule |
| --- | --- |
| Anchor | The control. Opts in with both the .tip class and a data-tip attribute |
| Bubble | .tip-pop, rendered into one fixed #tipHost layer so no card or cell can clip it |
| Text | Sentence case. The result of activating the control. Line breaks in data-tip are kept |
| Placement | Centered below the anchor, 8px away. Flips above when there is no room; stays 8px inside the window |

#### Variants

Icon button The tip repeats the accessible name.

```
<!-- an anchor opts in with BOTH .tip and data-tip -->
<button class="sp-icn sm tip" data-tip="Open full day agenda" aria-label="Open full day agenda">
  <!-- ic('report',15) -->
</button>
```

Labeled button A tip can expand a short label.

```
<button type="button" class="btn btn-sm tb-today tip" data-tip="Jump back to today" aria-label="Jump back to today">Today</button>
```

Extra detail The tip adds to the name, so it is linked as a description.

```
<button type="button" class="ssp-info tip" aria-label="About On-Key Service Schedule Search"
        aria-describedby="ssp-tip"
        data-tip="On-Key Service Schedule Search (Account Name, PO#, SVSO#, Location and Service abbreviation)">i</button>
<div id="ssp-tip" role="tooltip" class="tip-pop">On-Key Service Schedule Search (Account Name, PO#, SVSO#, Location and Service abbreviation)</div>
```

Action bar Icon-only actions in a bar still get tips.

#### Behavior and states

- Hover: the tip appears after the pointer rests 420ms on one anchor, so sweeping across a grid does not flash tips.
- Focus: the tip appears at once. The user landed there on purpose.
- It fades in over 100ms. It hides on pointer down, click, scroll, blur, or when the pointer leaves the anchor.
- Only one tip shows at a time. Nested anchors resolve to the innermost one.
- The bubble ignores the pointer, so it never blocks what is under it.
- Opening a menu from an anchor hides its tip first.
- Escape is not handled by the prototype yet. Add it: a tip that appears on hover or focus must be dismissible.
- Touch has no hover. On touch screens the meaning must already be on screen; the tip adds nothing there.

#### Related
Icon button
Icon button for the controls that need tips; Popover for content the user can act on.

### Style Tokens & Measurements

#### Screen widths

- Desktop 1180 px and wider Appears after 420 ms of hover, or at once on focus. Centered below the control; flips above when there is no room.
- Small laptop 900 – 1179 px No change
- Tablet 640 – 899 px No change
- Phone (web) Below 640 px Touch has no hover, so the meaning must already be on screen. The bubble stays at least 8 px inside the window.

#### Color

| Element | Token |
| --- | --- |
| Bubble | `--ink` |
| Text | #FFFFFF |
| Shadow | `--shadow-lg` |

#### Specifications

| Property | Value |
| --- | --- |
| Padding | 9 12 |
| Radius | `--radius-field` 8 |
| Text | 11.5, line height 1.6, line breaks kept |
| Max width | 270 |
| Offset from anchor | 8, and at least 8 from the window edge |
| Hover delay | 420ms |
| Fade | 100ms opacity |
| Layer | #tipHost, fixed, z-index 95 |

### Web Implementation (HTML & React)

**HTML**

```
<!-- an anchor opts in with BOTH .tip and data-tip -->
<button class="sp-icn sm tip" data-tip="Open full day agenda" aria-label="Open full day agenda">
  <!-- ic('report',15) -->
</button>

<!-- one host at the end of <body>; showTip() renders the bubble here -->
<div id="tipHost"></div>
<!-- <div class="tip-pop on" style="left:…px;top:…px">Open full day agenda</div> -->

<button type="button" class="ssp-info tip" aria-label="About On-Key Service Schedule Search"
        aria-describedby="ssp-tip"
        data-tip="On-Key Service Schedule Search (Account Name, PO#, SVSO#, Location and Service abbreviation)">i</button>
<div id="ssp-tip" role="tooltip" class="tip-pop">On-Key Service Schedule Search (Account Name, PO#, SVSO#, Location and Service abbreviation)</div>
```

**React (TSX)**

```
import { Tooltip } from "@/components/ui/Tooltip";
import { IconButton } from "@/components/ui/Button";

// The tip repeats the name: aria-label is enough.
<Tooltip content="Open full day agenda">
  <IconButton aria-label="Open full day agenda" icon={<Ic n="report" s={15} />} onClick={openAgenda} />
</Tooltip>

// The tip adds detail: link it with aria-describedby.
<Tooltip content="On-Key Service Schedule Search (Account Name, PO#, SVSO#, Location and Service abbreviation)" describes>
  <button type="button" className="ssp-info" aria-label="About On-Key Service Schedule Search">i</button>
</Tooltip>
```

| Prop | Type | Default |
| --- | --- | --- |
| `content` | `string` | — |
| `describes` | `boolean` | `false` |
| `delay` | `number` | `420` |

### Accessibility

#### Keyboard interaction

| Key | Action |
| --- | --- |
| Tab | Focusing the anchor shows its tip at once |
| Shift + Tab | Moving focus away hides it |
| Escape | Should hide the tip and keep focus on the anchor. Not yet in the prototype |

#### Screen readers

- Do. Give every icon-only control a unique `aria-label`. The tooltip does not replace it.
- Do. When the tip only repeats the name, rely on `aria-label`. Don't also link the tip, or it is read twice.
- Do. When the tip adds detail, give it `role="tooltip"` and an id, and point to it with `aria-describedby`.
- Do. Show the tip on keyboard focus, not only on hover.
- Don’t. Use the native `title` attribute as the only name. It is not shown on focus or touch, and screen readers treat it inconsistently.

#### Contrast and focus

| Pair | Ratio | Requirement |
| --- | --- | --- |
| White on `--ink` | 16.6:1 | 4.5:1 text |
| Anchor focus ring | 2px primary, 9.6:1 on white | 3:1 non-text |
