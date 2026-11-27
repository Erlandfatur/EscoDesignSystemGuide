# Esco Navigation Components (Web)

Source: [Esco Design System — Components](https://designsystem-pearl.vercel.app/components). All tokens map to `assets/tokens.css` (and `assets/tailwind-v4-theme.css` / `assets/tailwind-v3-preset.ts` when using Tailwind).

## Contents

- [Navbar](#navbar) — The 64px global bar with logo, search, and notifications, plus the page header that names the page and holds its primary action.
- [Sidebar](#sidebar) — The application’s main navigation: user, grouped module links, and a collapse control. 240px, 72px collapsed, a 260px drawer below 900px.
- [Tabs](#tabs) — Switches between content categories within one surface. The selected tab has navy text and a 2px underline.
- [Breadcrumb](#breadcrumb) — A quiet trail beside the page title that says which record is open.
- [Pagination](#pagination) — The register footer: rows per page, a bounded set of page numbers, Go to, and the visible range. Service Report is the reference.

---

## Navbar

> The 64px global bar with logo, search, and notifications, plus the page header that names the page and holds its primary action.

### Usage & Rules

#### Overview

The navbar is the 64px bar at the top of every screen. It holds the logo, the global search, and notifications. It stays the same in every module. Under it, beside the sidebar, the page header names the current page and carries its one primary action.
User identity is not in the navbar. The product keeps the user and role at the top of the sidebar, so the navbar reads as brand on the left and tools on the right.
Application shell Navbar, sidebar, and page header as they ship. Pick a page in the sidebar; collapse it with the chevron.

```
<header class="navbar">
  <button class="nb-menu-btn" aria-label="Toggle menu">
    <!-- ic('menu', 20) -->
  </button>
  <div class="nb-brand">
    <img src="assets/logo-blue.png" alt="Esco Lifesciences" />
  </div>
  <div class="nb-search tb-search">
    <!-- ic('search') -->
    <input aria-label="Search across the whole application" placeholder="Search everything…" />
  </div>
  <button class="nb-search-btn" aria-label="Search">
    <!-- ic('search', 18) -->
  </button>
  <div class="nb-right">
    <button class="tb-bell" aria-label="Notifications — 3 unread">
      <span class="bell-badge on" aria-hidden="true">3</span>
      <!-- ic('bell', 18) -->
    </button>
  </div>
</header>
```

#### When to use

- Do. Use the one shared navbar on every module, including sibling workspaces such as CSM.
- Do. Name the page in the page header, sentence case, one title per page.
- Do. End the page header with the module’s single primary action on the far right. Put entity scope just before it.
- Don’t. Add module links, tabs, or the user menu to the navbar. Navigation lives in the sidebar.
- Don’t. Add a second page search beside the title. The global search is in the navbar; page search belongs to the toolbar.
- Don’t. Put Export all in the page header when the page has a register toolbar.

#### Anatomy

Navbar

```
<header class="navbar">
  <button class="nb-menu-btn" aria-label="Toggle menu">
    <!-- ic('menu', 20) -->
  </button>
  <div class="nb-brand">
    <img src="assets/logo-blue.png" alt="Esco Lifesciences" />
  </div>
  <div class="nb-search tb-search">
    <!-- ic('search') -->
    <input aria-label="Search across the whole application" placeholder="Search everything…" />
  </div>
  <button class="nb-search-btn" aria-label="Search">
    <!-- ic('search', 18) -->
  </button>
  <div class="nb-right">
    <button class="tb-bell" aria-label="Notifications — 3 unread">
      <span class="bell-badge on" aria-hidden="true">3</span>
      <!-- ic('bell', 18) -->
    </button>
  </div>
</header>
```

| Part | Class | Rule |
| --- | --- | --- |
| Menu button | `.nb-menu-btn` | Hidden on desktop. Opens the sidebar drawer below 900px |
| Logo | `.nb-brand` | 80 × 32, in the same 20px gutter as the sidebar content below |
| Global search | `.nb-search` | Quiet field, muted fill, no border until focus. Searches the whole application |
| Search button | `.nb-search-btn` | Replaces the field below 640px |
| Notifications | `.tb-bell` | 40 × 40 bordered button with the bell icon at 18px |
| Unread count | `.bell-badge` | Count, not a dot. Hidden at zero, capped at 99+ |

Page header

```
<header class="topbar">
  <h1>Work Order</h1>
  <div class="topbar-right">
    <button class="btn btn-primary btn-sm">
      <!-- ic('plus', 15) --> Assign / Create WO
    </button>
  </div>
</header>
```

| Part | Class | Rule |
| --- | --- | --- |
| Title | `.topbar h1` | The page name. One per page |
| Right group | `.topbar-right` | Entity scope, then the one primary action |

#### Variants

Global navbar Unread notifications show a count on the bell.

```
<header class="navbar">
  <button class="nb-menu-btn" aria-label="Toggle menu">
    <!-- ic('menu', 20) -->
  </button>
  <div class="nb-brand">
    <img src="assets/logo-blue.png" alt="Esco Lifesciences" />
  </div>
  <div class="nb-search tb-search">
    <!-- ic('search') -->
    <input aria-label="Search across the whole application" placeholder="Search everything…" />
  </div>
  <button class="nb-search-btn" aria-label="Search">
    <!-- ic('search', 18) -->
  </button>
  <div class="nb-right">
    <button class="tb-bell" aria-label="Notifications — 3 unread">
      <span class="bell-badge on" aria-hidden="true">3</span>
      <!-- ic('bell', 18) -->
    </button>
  </div>
</header>
```

Navbar, no unread At zero the badge is hidden, so a quiet inbox looks quiet.

Page header with entity scope Register modules scope the page by entity. The primary action closes the row.

```
<header class="topbar">
  <h1>Service Report</h1>
  <div class="topbar-right">
    <label class="entity-control btn-md">
      <span class="sr-only">Esco entity</span>
      <!-- ic('building', 14) -->
      <select aria-label="Esco entity">
        <option>All entities</option>
        <option>Esco Micro Pte. Ltd.</option>
      </select>
      <!-- ic('down', 12) -->
    </label>
    <button type="button" class="btn btn-primary btn-md">
      <!-- ic('plus', 16) --> Create service report
    </button>
  </div>
</header>
```

Page header, title only When a page has no primary action, the button is not rendered.

```
<header class="topbar">
  <h1>Dashboard</h1>
  <div class="topbar-right"></div>
</header>
```

#### Behavior and states

- The navbar never changes between modules. Only the page header changes with the page.
- The bell badge updates after every change to the notifications. Its count is part of the bell’s accessible name.
- The global search field has no outline at rest. Hover deepens the fill; focus turns it white with the 2px primary ring.
- Below 900px the menu button appears and opens the sidebar as a 260px drawer beneath the navbar, over a scrim.
- Below 640px the search field becomes a search button. Pressing it opens the field across the bar and hides the logo and the bell until search closes. The page header uses a 16px gutter.
- At 640px and below, the entity control and medium header buttons grow to 44px for touch.
- On mobile, changing screen moves focus to the new page title. The bottom navigation marks the current destination with `aria-current="page"`.

#### Related
Sidebar
Sidebar for module navigation and the user block; Button for the page header action; Select for entity scope.

### Style Tokens & Measurements

#### Screen widths

- Desktop 1180 px and wider No change
- Small laptop 900 – 1179 px No change
- Tablet 640 – 899 px A menu button appears at the left of the bar. It opens the sidebar as a drawer under the bar.
- Phone (web) Below 640 px The search field becomes a search button. Opening it hides the logo and the bell. The page header gutter is 16 px. Entity scope and medium header buttons are 44 px tall.

#### Color

| Element | Background | Border | Text or icon | Hover |
| --- | --- | --- | --- | --- |
| Navbar | #FFFFFF | bottom `--border` | — | — |
| Global search | `--muted` | transparent | placeholder and icon `--fg-3` | `--muted-2` |
| Global search, focus | #FFFFFF | 2px `--primary` ring | `--fg` | — |
| Notifications | `--muted` | `--border` | `--fg-2` | `--muted-2` |
| Unread count | `--primary` | 2px #FFFFFF | #FFFFFF | — |
| Menu and search buttons | transparent | — | `--fg-2` | `--muted` |
| Page header | `--bg` | bottom `--border` | title `--fg` | — |
| Entity scope | #FFFFFF | `--border` | `--fg-2`, icon `--fg-3` | `--muted`, border `--border-hover` |

| Mobile element | Token | Light |
| --- | --- | --- |
| Inactive label | `--nav-muted` | #5D7485 |
| Inactive icon | `--nav-icon-muted` | #738B9D |
| Active label, icon, and dot | `--esco-blue` | #00467F |
| Bar surface | — | #FBFDFF |

#### Specifications

| Property | Value |
| --- | --- |
| Navbar height | 64 |
| Navbar padding · gap | 0 20 · 16 |
| Logo | 80 × 32 |
| Global search width | Up to 260, pushed right |
| Global search height · radius | `--h-sm` 32 · `--radius-field` 8 |
| Global search text | 12.5 · left padding 34 for the 16px icon |
| Right group gap · margin | 10 · 12 |
| Notifications | `--h-lg` 40 × 40 · `--radius-control` 6 · icon 18 |
| Unread count | 20 high, min 20 wide · `--radius-pill` · 11 · 700 · offset −7, −7 |
| Menu and search buttons | 36 × `--h-md` 36 · `--radius-field` 8 · icons 20 and 18 |
| Page header height | 56 |
| Page header padding · gap | 0 24 · 16 (0 16 below 640px) |
| Page title | `--fs-page` 19 · 400 · `--fg` |
| Header action group gap | `--sp-2` 8 |
| Entity scope | `--h-md` 36 · max 230 wide · `--radius-field` 8 · 44 below 640px |

| Mobile property | Value |
| --- | --- |
| App bar min height | 64 |
| Root page title | 20 · 500, leading |
| Pushed page title | Centred, 48px action slots on both sides |
| Bottom bar radius | 24, inset 16 from the screen edges |
| Destination min height | 56 |
| Destination icon | 21 |
| Label | 13 · 400; active 600 |
| Active dot | 4 × 4 |
| Touch target | 48 × 48 minimum |

### Web Implementation (HTML & React)

**HTML**

```
<header class="navbar">
  <button class="nb-menu-btn" aria-label="Toggle menu">
    <!-- ic('menu', 20) -->
  </button>
  <div class="nb-brand">
    <img src="assets/logo-blue.png" alt="Esco Lifesciences" />
  </div>
  <div class="nb-search tb-search">
    <!-- ic('search') -->
    <input aria-label="Search across the whole application" placeholder="Search everything…" />
  </div>
  <button class="nb-search-btn" aria-label="Search">
    <!-- ic('search', 18) -->
  </button>
  <div class="nb-right">
    <button class="tb-bell" aria-label="Notifications — 3 unread">
      <span class="bell-badge on" aria-hidden="true">3</span>
      <!-- ic('bell', 18) -->
    </button>
  </div>
</header>

<header class="topbar">
  <h1>Service Report</h1>
  <div class="topbar-right">
    <label class="entity-control btn-md">
      <span class="sr-only">Esco entity</span>
      <!-- ic('building', 14) -->
      <select aria-label="Esco entity">
        <option>All entities</option>
        <option>Esco Micro Pte. Ltd.</option>
      </select>
      <!-- ic('down', 12) -->
    </label>
    <button type="button" class="btn btn-primary btn-md">
      <!-- ic('plus', 16) --> Create service report
    </button>
  </div>
</header>
```

**React (TSX)**

```
import { AppNavbar, PageHeader } from "@/components/ui/AppShell";

<AppNavbar unread={unreadCount} onMenu={openDrawer} onSearch={search} onNotifications={openPanel} />

<PageHeader
  title="Service Report"
  scope={<EntityScope value={entity} onChange={setEntity} />}
  action={<Button variant="primary" size="md" icon={<Ic n="plus" s={16} />}>Create service report</Button>}
/>
```

| Prop | Component | Type | Default |
| --- | --- | --- | --- |
| `unread` | AppNavbar | `number` | `0` |
| `onMenu` | AppNavbar | `() => void` | — |
| `onSearch` | AppNavbar | `(q: string) => void` | — |
| `onNotifications` | AppNavbar | `() => void` | — |
| `title` | PageHeader | `string` | — |
| `scope` | PageHeader | `ReactNode` | — |
| `action` | PageHeader | `ReactNode` | — |

### Accessibility

#### Keyboard interaction

| Key | Action |
| --- | --- |
| Tab | Moves through menu button (below 900px), search, and notifications, in that order |
| Enter, Space | Activates the focused button |
| Typing in search | Searches across the whole application |
| Tab in the page header | Reaches entity scope, then the primary action |

#### Screen readers

- Do. Give every icon-only control a name: Toggle menu, Search, Notifications.
- Do. Put the unread count in the bell’s name, for example “Notifications — 3 unread”. Hide the badge itself from assistive technology.
- Do. Label the global search field: “Search across the whole application”. The placeholder is not a label.
- Do. Use one `h1` per page, in the page header.
- Do. On mobile, label the bottom bar as a navigation landmark and mark the current destination with `aria-current="page"`.
- Don’t. Rely on the logo as the page name, or announce the badge number twice.

#### Contrast and focus

| Pair | Ratio | Requirement |
| --- | --- | --- |
| Page title `--fg` on white | 11.5:1 | 4.5:1 text |
| Bell icon `--fg-2` on `--muted` | 8.1:1 | 3:1 non-text |
| Search placeholder `--fg-3` on `--muted` | 5.9:1 | 4.5:1 text |
| White count on primary | 9.6:1 | 4.5:1 text |
| Focus ring on white | 9.6:1 | 3:1 non-text |
| Mobile inactive label `--nav-muted` on #FBFDFF | 4.8:1 | 4.5:1 text |
| Mobile inactive icon `--nav-icon-muted` on #FBFDFF | 3.5:1 | 3:1 non-text |

---

## Sidebar

> The application’s main navigation: user, grouped module links, and a collapse control. 240px, 72px collapsed, a 260px drawer below 900px.

### Usage & Rules

#### Overview

The sidebar is the application’s main navigation. It sits on the left under the navbar and holds the signed-in user, the module links in groups, a collapse control, and the workspace name. Every FSM workspace uses this one sidebar.
Sidebar Choose a page to move the current item. Use the chevron to collapse to icons and back.

```
<aside class="sidebar" id="sidebar">
  <div class="sidebar-user" role="button" tabindex="0">
    <div class="av">FA</div>
    <div class="profile-txt">
      <div class="un">Frilyan J. Adios</div>
      <div class="ur">Coordinator</div>
    </div>
    <span class="profile-chev"><!-- ic('down', 14) --></span>
  </div>
  <nav class="nav" aria-label="Main navigation">
    <div class="nav-group">Overview</div>
    <a class="nav-item" href="#dashboard" title="Dashboard"><!-- ic('dashboard', 18) --><span>Dashboard</span></a>
    <div class="nav-group">Operations</div>
    <a class="nav-item active" href="#servicereport" title="Service Report" aria-current="page">
      <!-- ic('report', 18) --><span>Service Report</span>
    </a>
    …
  </nav>
  <button class="sidebar-collapse-btn" aria-label="Collapse sidebar" aria-expanded="true">
    <!-- ic('cleft', 16); ic('cright', 16) when collapsed -->
  </button>
  <div class="sidebar-footer">
    <div class="sf-title">Field Service Management</div>
    <div class="sf-sub">Service Management System</div>
  </div>
</aside>
```

#### When to use

- Do. Use the sidebar for moving between modules and workspaces.
- Do. In a sibling workspace such as CSM, keep the same classes and geometry. Change only labels, icons, user role, and footer name.
- Do. Group items under short labels: Overview, Operations, Customer Service, Account.
- Don’t. Build a module-prefixed copy of the sidebar, or change its spacing for one module.
- Don’t. Replace the collapse chevron with a module-specific glyph.
- Don’t. Use the sidebar for page actions or filters. Those belong in the page header or toolbar.

#### Anatomy

| Part | Class | Rule |
| --- | --- | --- |
| User block | `.sidebar-user` | 36px avatar with initials, name, role, and a chevron. Opens the user menu |
| Navigation | `.nav` | Scrolls when the window is short. The scrollbar is not drawn |
| Group label | `.nav-group` | Short, sentence case. Not a link |
| Item | `.nav-item` | Icon at 18px, then the label. The current page is filled |
| Collapse control | `.sidebar-collapse-btn` | Centred 36px square with the shared left or right chevron |
| Footer | `.sidebar-footer` | Workspace name and system name |

#### Variants

Expanded 240px. The default on desktop.

```
<aside class="sidebar">…</aside>
```

Collapsed 72px. Icons stay, labels, groups, and footer hide.

```
<aside class="sidebar collapsed">…</aside>   <!-- 72px: icons stay, labels hide -->
```

##### Drawer, below 900px
At widths below 900px the same sidebar becomes a 260px off-canvas drawer beneath the 64px navbar. The navbar’s menu button opens it over the scrim; tapping the scrim closes it. The drawer always shows the full layout, even if the sidebar was collapsed on desktop, and the collapse control is hidden.
**Drawer (HTML)**

```
<!-- below 900px: the same aside, off-canvas under the navbar -->
<div class="sidebar-overlay show" onclick="closeMobileSidebar()"></div>
<aside class="sidebar mobile-open">…</aside>
```

#### Behavior and states

- Hover fills an item with the navy hover tint. The current page uses the stronger active fill and medium weight.
- Collapsing animates the width over 200ms. Labels, group names, user text, and the footer hide; items centre their icons.
- The collapse button swaps its chevron and its name: Collapse sidebar, Expand sidebar.
- Collapsed items keep the label in `title`, so pointer users get a tooltip and the link keeps a name.
- The drawer slides in over 220ms; the scrim fades over 180ms.
- Do not compress the desktop spacing for small screens. The drawer keeps it.
States Rest, hover, and current. Hover over an item to see it.

#### Related
Navbar
Navbar for the global bar above it and the page header beside it; Dialog for the scrim the drawer shares.

### Style Tokens & Measurements

#### Screen widths

- Desktop 1180 px and wider 240 px wide. The chevron collapses it to 72 px, icons only.
- Small laptop 900 – 1179 px No change
- Tablet 640 – 899 px Becomes a 260 px drawer under the 64 px navbar. The navbar menu button opens it over a scrim. The collapse control is hidden.
- Phone (web) Below 640 px The same 260 px drawer as on tablet. Spacing is not compressed.

#### Color

| Element | Token | Value |
| --- | --- | --- |
| Sidebar background | `--navy` | #00467F |
| Item and name text | `--navy-text` | #FFFFFF |
| Item hover | `--navy-hover` | rgba(20,97,150,.5) |
| Current item | `--navy-active` | #146196 |
| Group label, footer subtitle | `--navy-muted` | #BCBCBC |
| Dividers | `--navy-border` | #365C8E |
| Avatar | `--primary-50` fill, `--navy` initials | — |
| Role | White at 65% | — |
| Collapse chevron | White at 75%; white on hover | — |
| Drawer scrim | `--scrim` | rgba(17,32,44,.42) |

#### Specifications

| Property | Value |
| --- | --- |
| Width · collapsed · drawer | 240 · 72 · 260 |
| User block height | 70 |
| User block padding · gap | 16 20 · 12 (collapsed 16 8) |
| Avatar | 36 · 12.5 · 600 |
| Name · role | 13 · 500 · role 11 |
| Navigation padding | `--sp-4` 16 sides and top, `--sp-2` 8 bottom |
| Item height | 36 |
| Item padding · gap · spacing | 8 · 12 icon to label · 8 to the next item |
| Item radius | `--radius-control` 6 |
| Item text | `--fs-body` 13.5 · 400; current 500 |
| Item icon | 18 |
| Group label | 11.5 · 400 · padding 18 8 10 (first group 2 on top) |
| Collapse control | 36 × `--h-md` 36 · `--radius-field` 8 · margin 10 auto · icon 16 |
| Footer padding | 12 20 16 |
| Footer title · subtitle | 11.5 · 600 · subtitle 10 |
| Collapse transition | Width 200ms ease |
| Drawer transition | Transform 220ms ease; scrim 180ms |

### Web Implementation (HTML & React)

**HTML**

```
<aside class="sidebar" id="sidebar">
  <div class="sidebar-user" role="button" tabindex="0">
    <div class="av">FA</div>
    <div class="profile-txt">
      <div class="un">Frilyan J. Adios</div>
      <div class="ur">Coordinator</div>
    </div>
    <span class="profile-chev"><!-- ic('down', 14) --></span>
  </div>
  <nav class="nav" aria-label="Main navigation">
    <div class="nav-group">Overview</div>
    <a class="nav-item" href="#dashboard" title="Dashboard"><!-- ic('dashboard', 18) --><span>Dashboard</span></a>
    <div class="nav-group">Operations</div>
    <a class="nav-item active" href="#servicereport" title="Service Report" aria-current="page">
      <!-- ic('report', 18) --><span>Service Report</span>
    </a>
    …
  </nav>
  <button class="sidebar-collapse-btn" aria-label="Collapse sidebar" aria-expanded="true">
    <!-- ic('cleft', 16); ic('cright', 16) when collapsed -->
  </button>
  <div class="sidebar-footer">
    <div class="sf-title">Field Service Management</div>
    <div class="sf-sub">Service Management System</div>
  </div>
</aside>
```

**React (TSX)**

```
import { Sidebar } from "@/components/ui/Sidebar";

const NAV = [
  { group: "Overview", items: [{ id: "dashboard", label: "Dashboard", icon: "dashboard" }] },
  { group: "Operations", items: [
    { id: "workorder", label: "Work Order", icon: "wo" },
    { id: "servicereport", label: "Service Report", icon: "report" },
  ]},
];

<Sidebar
  user={{ initials: "FA", name: "Frilyan J. Adios", role: "Coordinator" }}
  nav={NAV}
  current={page}
  collapsed={collapsed}
  onCollapsedChange={setCollapsed}
  footer={{ title: "Field Service Management", subtitle: "Service Management System" }}
/>
```

| Prop | Type | Default |
| --- | --- | --- |
| `user` | `{ initials, name, role }` | — |
| `nav` | `{ group, items: { id, label, icon, href? }[] }[]` | — |
| `current` | `string` | — |
| `collapsed` | `boolean` | `false` |
| `onCollapsedChange` | `(collapsed: boolean) => void` | — |
| `footer` | `{ title, subtitle }` | — |

### Accessibility

#### Keyboard interaction

| Key | Action |
| --- | --- |
| Tab | Moves through the user block, each item, then the collapse control |
| Enter | Opens the item’s page, or the user menu from the user block |
| Enter, Space on the collapse control | Collapses or expands the sidebar |
| Escape (drawer) | Should close the drawer and return focus to the menu button |

#### Screen readers

- Do. Wrap the items in a `nav` landmark with a name, such as “Main navigation”.
- Do. Use links for items and mark the current page with `aria-current="page"`, not only the fill.
- Do. Keep a name on collapsed items. The visible label is hidden, so keep the label in `title` or `aria-label`.
- Do. Name the collapse control by what it does, and report the state with `aria-expanded`.
- Don’t. Build items as clickable divs. They are not reachable by keyboard and have no role.
- Don’t. Read group labels as links. They are plain text.

#### Contrast and focus

| Pair | Ratio | Requirement |
| --- | --- | --- |
| White item text on `--navy` | 9.6:1 | 4.5:1 text |
| White on the current item `--navy-active` | 6.6:1 | 4.5:1 text |
| White on hover `--navy-hover` over navy | 7.9:1 | 4.5:1 text |
| Group label `--navy-muted` on navy | 5.1:1 | 4.5:1 text |
| Role, white at 65%, on navy | 5.0:1 | 4.5:1 text |
| Collapse chevron, white at 75%, on navy | 6.1:1 | 3:1 non-text |
| `--navy-active` against `--navy` | 1.5:1 | The fill alone does not mark the current page. Weight and aria-current do |

Known gap. The product’s shared focus rule gives a focused `.nav-item` the light `--muted-2` fill, which leaves white text unreadable, and the 2px `--primary` ring matches the navy background. A keyboard user cannot see focus on sidebar items. Give sidebar items a focus style that works on navy before shipping.

---

## Tabs

> Switches between content categories within one surface. The selected tab has navy text and a 2px underline.

### Usage & Rules

#### Overview

Tabs switch between content categories within the same surface. They sit directly above the content they control. The selected tab has navy text and a 2px underline.
Field operations Click a tab, or focus one and use the arrow keys.

```
<div class="tabs" role="tablist" aria-label="Field operations">
  <button type="button" role="tab" id="tab-map" class="on" aria-selected="true" aria-controls="panel" tabindex="0">Map</button>
  <button type="button" role="tab" id="tab-eng" aria-selected="false" aria-controls="panel" tabindex="-1">Engineer</button>
  <button type="button" role="tab" id="tab-att" aria-selected="false" aria-controls="panel" tabindex="-1">Check-in / out</button>
</div>
<div role="tabpanel" id="panel" aria-labelledby="tab-map" tabindex="0">…</div>
```

#### When to use

- Do. Use tabs for categories of the same content: Map, Engineer, Check-in / out.
- Do. Use them to filter a register by status, with the count in each tab.
- Do. Place them above the content they control, with sentence case labels.
- Don’t. Use tabs for actions, or to reach unrelated destinations. Use buttons or the sidebar.
- Don’t. Use tabs to change how the same data is shown. Use a segmented control.

#### Anatomy

Anatomy A row of tab buttons on a 1px divider, and the panel below.

| Part | Rule |
| --- | --- |
| Tab list | `.tabs` with `role="tablist"` and a name. 1px `--border` divider underneath |
| Tab | Real `<button>` with `role="tab"`. The selected tab gets `.on` and `aria-selected="true"` |
| Underline | 2px `--primary` on the selected tab, sitting on the divider |
| Count | Optional, in a `<b>` after the label, inside a `.rp-tools` toolbar |
| Panel | `role="tabpanel"`, labelled by its tab, 20px below the tab list |

#### Variants

Categories Content categories within one surface.

```
<div class="tabs" role="tablist" aria-label="Field operations">
  <button type="button" role="tab" id="tab-map" class="on" aria-selected="true" aria-controls="panel" tabindex="0">Map</button>
  <button type="button" role="tab" id="tab-eng" aria-selected="false" aria-controls="panel" tabindex="-1">Engineer</button>
  <button type="button" role="tab" id="tab-att" aria-selected="false" aria-controls="panel" tabindex="-1">Check-in / out</button>
</div>
<div role="tabpanel" id="panel" aria-labelledby="tab-map" tabindex="0">…</div>
```

Status filter with counts In a register toolbar. The count turns navy with its tab.

```
<div class="rp-tools">
  <div class="tabs" role="tablist" aria-label="Test report status">
    <button type="button" role="tab" class="on" aria-selected="true" tabindex="0">All <b>24</b></button>
    <button type="button" role="tab" aria-selected="false" tabindex="-1">Pass <b>17</b></button>
    <button type="button" role="tab" aria-selected="false" tabindex="-1">Conditional <b>4</b></button>
    <button type="button" role="tab" aria-selected="false" tabindex="-1">Fail <b>3</b></button>
    <button type="button" role="tab" aria-selected="false" tabindex="-1">Expiring <b>2</b></button>
  </div>
  <!-- search sits beside the tabs in the same row -->
</div>
```

#### Behavior and states

- Selecting a tab swaps the panel straight away. There is no apply step.
- Unselected tabs use `--fg-3` text. The selected tab uses `--primary` text and underline.
- Keyboard focus shows the 2px primary ring plus the `--muted-2` fill.
- In a `.rp-tools` toolbar the tab list drops its bottom margin and wraps when space runs out.

#### Related
Segmented control
Segmented control for switching how the same data is shown; Breadcrumb for where the page sits.

### Style Tokens & Measurements

#### Screen widths

- Desktop 1180 px and wider No change
- Small laptop 900 – 1179 px No change
- Tablet 640 – 899 px Tabs keep their size. In a register toolbar they wrap to a new row when they do not fit.
- Phone (web) Below 640 px Tabs keep their size. In a register toolbar they wrap to a new row when they do not fit.

#### Color

| Part | Text | Underline | Count |
| --- | --- | --- | --- |
| Tab at rest | `--fg-3` | transparent | `--fg-3` |
| Selected tab | `--primary` | `--primary` | `--primary` |
| Focus | Fill `--muted-2` | — | Ring `--primary` |
| Divider | — | `--border` | — |

#### Specifications

| Property | Value |
| --- | --- |
| Tab height | 40 (padding, line height, and the 2px underline) |
| Tab padding | 10 vertical, 16 horizontal |
| Label | `--fs-body` 13.5 · 500 |
| Count | 700, tabular numerals, 5px after the label |
| Gap between tabs | 2 |
| Underline | 2px, overlaps the 1px divider |
| Space below the tab list | 20 (0 inside a toolbar) |

### Web Implementation (HTML & React)

**HTML**

```
<div class="tabs" role="tablist" aria-label="Field operations">
  <button type="button" role="tab" id="tab-map" class="on" aria-selected="true" aria-controls="panel" tabindex="0">Map</button>
  <button type="button" role="tab" id="tab-eng" aria-selected="false" aria-controls="panel" tabindex="-1">Engineer</button>
  <button type="button" role="tab" id="tab-att" aria-selected="false" aria-controls="panel" tabindex="-1">Check-in / out</button>
</div>
<div role="tabpanel" id="panel" aria-labelledby="tab-map" tabindex="0">…</div>

<div class="rp-tools">
  <div class="tabs" role="tablist" aria-label="Test report status">
    <button type="button" role="tab" class="on" aria-selected="true" tabindex="0">All <b>24</b></button>
    <button type="button" role="tab" aria-selected="false" tabindex="-1">Pass <b>17</b></button>
    <button type="button" role="tab" aria-selected="false" tabindex="-1">Conditional <b>4</b></button>
    <button type="button" role="tab" aria-selected="false" tabindex="-1">Fail <b>3</b></button>
    <button type="button" role="tab" aria-selected="false" tabindex="-1">Expiring <b>2</b></button>
  </div>
  <!-- search sits beside the tabs in the same row -->
</div>
```

**React (TSX)**

```
export function Tabs<T extends string>({ label, value, onChange, tabs }: {
  label: string; value: T; onChange: (v: T) => void; tabs: { value: T; label: string; count?: number }[];
}) {
  const id = useId();
  const move = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const n = tabs.length;
    const next = { ArrowRight: (i + 1) % n, ArrowLeft: (i - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    onChange(tabs[next].value);
    (e.currentTarget.parentElement?.children[next] as HTMLElement | undefined)?.focus();
  };
  return (
    <div className="tabs" role="tablist" aria-label={label}>
      {tabs.map((t, i) => (
        <button key={t.value} type="button" role="tab" id={`${id}-${t.value}`}
          aria-selected={t.value === value} aria-controls={`${id}-panel`}
          tabIndex={t.value === value ? 0 : -1} className={t.value === value ? "on" : undefined}
          onClick={() => onChange(t.value)} onKeyDown={(e) => move(e, i)}>
          {t.label}{t.count !== undefined && <> <b>{t.count}</b></>}
        </button>
      ))}
    </div>
  );
}
```

| Prop | Type | Default |
| --- | --- | --- |
| `label` | `string` | Required. Names the tab list |
| `value` | `T` | Required |
| `onChange` | `(value: T) => void` | Required |
| `tabs` | `{ value, label, count? }[]` | Required |

### Accessibility

#### Keyboard interaction

| Key | Action |
| --- | --- |
| Tab | Moves focus into the tab list, onto the selected tab. Tab again moves to the panel |
| Left arrow, Right arrow | Moves to the previous or next tab and selects it. Wraps at the ends |
| Home, End | Moves to the first or last tab and selects it |

#### Screen readers

- Do. Use `role="tablist"` with an `aria-label`, `role="tab"` on each button, and `role="tabpanel"` on the content.
- Do. Keep `aria-selected` in sync with the `.on` class, and link tab and panel with `aria-controls` and `aria-labelledby`.
- Do. Keep the count inside the tab, so it is read with the label: Pass 17.
- Don’t. Show selection with the class or the underline alone.
- Don’t. Put every tab in the Tab order. Only the selected tab is reachable with Tab; arrows move between tabs.

#### Contrast and focus

| Pair | Ratio | Requirement |
| --- | --- | --- |
| `--primary` on white (selected) | 9.6:1 | 4.5:1 text |
| `--fg-3` on white (rest) | 6.2:1 | 4.5:1 text |
| Underline on white | 9.6:1 | 3:1 non-text |
| Focus ring on white | 9.6:1 | 3:1 non-text |

---

## Breadcrumb

> A quiet trail beside the page title that says which record is open.

### Usage & Rules

#### Overview

A breadcrumb is the quiet trail beside a module's page title. On a record it reads module, record number, then whose record it is. It tells people where they are. The Back to List button takes them back.
Record header Breakdown Log, one record open.

```
<header class="topbar">
  <div class="bd-title">
    <h1>Breakdown Log</h1>
    <nav class="bd-crumb" aria-label="Breadcrumb">
      <!-- ic('chev', 13), aria-hidden -->
      <b aria-current="page">202507-001</b>
      <!-- ic('chev', 13), aria-hidden -->
      <span>Hobert Testing Account #1</span>
    </nav>
  </div>
  <div class="topbar-right">
    <button type="button" class="btn btn-sm"><!-- ic('back', 14) -->Back to List</button>
  </div>
</header>
```

#### When to use

- Do. Use it in the page header of a register module when a record is open: number, then company.
- Do. Use it for the scope that gives every number on the page its meaning, like the date range on NPS Survey.
- Do. Keep the module name as the page title. The trail starts after it.
- Don’t. Use it as the only way back. Pair it with a Back to List button.
- Don’t. Show it on a register's list view. The page title is enough there.

#### Anatomy

Anatomy Title, separator, current record, separator, context.

| Part | Rule |
| --- | --- |
| Page title | The module name in the header's `h1`, 19px regular |
| Separator | Shared `chev` icon at 13px in `--icon-quiet`. Decorative, hidden from screen readers |
| Current record | The record number in `<b>`, 500 weight, `--fg-2`. Truncates with an ellipsis |
| Context | Company or date range, 12.5px `--fg-3` |

#### Variants

Record Module, record number, company.

```
<header class="topbar">
  <div class="bd-title">
    <h1>Breakdown Log</h1>
    <nav class="bd-crumb" aria-label="Breadcrumb">
      <!-- ic('chev', 13), aria-hidden -->
      <b aria-current="page">202507-001</b>
      <!-- ic('chev', 13), aria-hidden -->
      <span>Hobert Testing Account #1</span>
    </nav>
  </div>
  <div class="topbar-right">
    <button type="button" class="btn btn-sm"><!-- ic('back', 14) -->Back to List</button>
  </div>
</header>
```

Scope NPS Survey shows the date range that every number on the page depends on.

```
<header class="topbar">
  <div class="sv-title">
    <h1>NPS Survey</h1>
    <div class="sv-crumb">
      <!-- ic('chev', 13), aria-hidden -->
      <span>July 1, 2025 — July 31, 2025</span>
    </div>
  </div>
</header>
```

#### Behavior and states

- The trail is text, not links. Back to List in the header actions returns to the register.
- The module builds the trail from the route: empty on the list, filled when a record opens.
- Long record numbers truncate with an ellipsis.
- Service Report replaces the trail on an open record with a Back to list button, a divider, and the report number.

#### Related
Button
Button for Back to List; Tabs for moving between categories on the same page.

### Style Tokens & Measurements

#### Screen widths

- Desktop 1180 px and wider No change
- Small laptop 900 – 1179 px No change
- Tablet 640 – 899 px In Service Report, below 900 px the header actions move to their own row, which scrolls sideways. Header buttons grow to 44 px. The record line stays visible.
- Phone (web) Below 640 px Page gutters are 16 px. The rest is as on tablet.

#### Color

| Part | Color |
| --- | --- |
| Page title | `--fg` |
| Current record | `--fg-2` |
| Context text | `--fg-3` |
| Separator | `--icon-quiet` |

#### Specifications

| Property | Value |
| --- | --- |
| Header height | 56 |
| Title to trail gap | 10, baseline aligned |
| Gap between parts | 7 |
| Trail text | `--fs-sub` 12.5 · 400 |
| Current record | 12.5 · 500 |
| Separator icon | 13 |

Module CSS css

```
.bd-title { display: flex; align-items: baseline; gap: 10px; min-width: 0; }
.bd-crumb { display: flex; align-items: center; gap: 7px; font-size: 12.5px; color: var(--fg-3); min-width: 0; }
.bd-crumb svg { color: var(--icon-quiet); flex-shrink: 0; }
.bd-crumb b { font-weight: 500; color: var(--fg-2); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
```

### Web Implementation (HTML & React)

**HTML**

```
<header class="topbar">
  <div class="bd-title">
    <h1>Breakdown Log</h1>
    <nav class="bd-crumb" aria-label="Breadcrumb">
      <!-- ic('chev', 13), aria-hidden -->
      <b aria-current="page">202507-001</b>
      <!-- ic('chev', 13), aria-hidden -->
      <span>Hobert Testing Account #1</span>
    </nav>
  </div>
  <div class="topbar-right">
    <button type="button" class="btn btn-sm"><!-- ic('back', 14) -->Back to List</button>
  </div>
</header>
```

**React (TSX)**

```
export function Breadcrumb({ current, context }: { current: string; context?: string }) {
  return (
    <nav className="bd-crumb" aria-label="Breadcrumb">
      <Ic n="chev" s={13} />
      <b aria-current="page">{current}</b>
      {context && <><Ic n="chev" s={13} /><span>{context}</span></>}
    </nav>
  );
}

<div className="bd-title">
  <h1>Breakdown Log</h1>
  {record && <Breadcrumb current={record.no} context={record.company} />}
</div>
```

| Prop | Type | Default |
| --- | --- | --- |
| `current` | `string` | Required. The open record's number |
| `context` | `string` | — |

### Accessibility

#### Keyboard interaction

| Key | Action |
| --- | --- |
| Tab | Skips the trail, which has no links, and reaches the header actions |
| Enter, Space | On Back to List, returns to the register |

#### Screen readers

- Do. Wrap the trail in `<nav aria-label="Breadcrumb">` so it can be found as a landmark.
- Do. Mark the open record with `aria-current="page"`.
- Do. Hide the chevron separators with `aria-hidden="true"`. They are decoration.
- Don’t. Rely on the trail for navigation. Keep a labelled Back to List button.
- Don’t. Put meaning in the separator color or shape.

#### Contrast and focus

| Pair | Ratio | Requirement |
| --- | --- | --- |
| `--fg-2` on white (record) | 8.4:1 | 4.5:1 text |
| `--fg-3` on white (context) | 6.2:1 | 4.5:1 text |
| `--icon-quiet` on white (separator) | 3.0:1 | Decorative only. Never used for text |

---

## Pagination

> The register footer: rows per page, a bounded set of page numbers, Go to, and the visible range. Service Report is the reference.

### Usage & Rules

#### Overview

Pagination sits in the footer of a register. It sets how many rows show, moves between pages, jumps to a page, and says which rows are on screen. Service Report is the reference; every register uses the same controls and order.
Register footer Live: change rows per page, step through pages, or type a page in Go to and press Enter.

```
<div class="sr-foot">
  <span class="lbl">Rows per page</span>
  <select class="finp" aria-label="Rows per page">
    <option>10</option><option selected>20</option><option>25</option><option>50</option><option>100</option>
  </select>
  <div class="sr-pg">
    <button disabled aria-label="Previous page"><!-- ic('cleft', 15) --></button>
    <button class="on" aria-current="page">1</button>
    <button>2</button>
    <button>3</button>
    <button>4</button>
    <button>5</button>
    <button>6</button>
    <button>7</button>
    <span class="lbl">…</span><button>21</button>
    <button aria-label="Next page"><!-- ic('cright', 15) --></button>
  </div>
  <label class="sr-goto"><span class="lbl">Go to</span>
    <input class="finp" inputmode="numeric" value="1" aria-label="Go to page" />
  </label>
  <div class="sp"></div>
  <span class="sr-total">Showing <b>1–20</b> of <b>415</b> · Esco Micro Pte. Ltd.</span>
</div>
```

#### When to use

- Do. Use it under any register that can hold more rows than one page.
- Do. Keep the order: Rows per page, page navigation, Go to, optional business scope, then Showing X–Y of Z.
- Do. Include Go to when there are many pages. A 415-row register at 20 rows is 21 pages; stepping is not enough.
- Do. In a narrow rail, show the range, current and total pages, and previous and next only.
- Don’t. Render every page number. Use the bounded window.
- Don’t. Shrink labels or targets to fit the footer on one line.

#### Anatomy

| Part | Class | Rule |
| --- | --- | --- |
| Rows per page | `.lbl` + `select.finp` | 10, 20, 25, 50, or 100. Default 20. Changing it returns to page 1 |
| Previous, next | `.sr-pg button` | Chevron icons at 15px with names. Disabled on the first and last page |
| Page numbers | `.sr-pg button` | Up to seven around the current page, plus first and last with an ellipsis |
| Current page | `.sr-pg button.on` | Filled primary |
| Go to | `.sr-goto` | Numeric field, 60px wide. Enter or leaving the field jumps; out-of-range values clamp |
| Spacer | `.sp` | Pushes the total to the right |
| Total | `.sr-total` | Showing X–Y of Z, with the entity when one is chosen |

Page window js

```
// sr/sr-list.js — at most seven numbers around the current page
const from = Math.max(1, Math.min(p - 3, pages - 6));
const to = Math.min(pages, from + 6);
// first page and "…" before the window when from > 1,
// "…" and last page after it when to < pages
```

#### Variants

Middle of a long register First and last stay reachable; the window follows the current page.

```
<div class="sr-pg">
  <button aria-label="Previous page">…</button>
  <button>1</button><span class="lbl">…</span>
  <button>7</button><button>8</button><button>9</button>
  <button class="on" aria-current="page">10</button>
  <button>11</button><button>12</button><button>13</button>
  <span class="lbl">…</span><button>21</button>
  <button aria-label="Next page">…</button>
</div>
```

Few pages With seven pages or fewer, every number shows and no ellipsis appears.

Narrow rail For a side rail such as the Service Schedule work-order queue. No page-number list.

```
<div class="wo-queue-pagination" aria-label="Work order pagination">
  <span>1–5 of 23</span>
  <div class="sr-pg">
    <button disabled aria-label="Previous work order page"><!-- ic('cleft', 15) --></button>
    <span class="wo-page-label">1 / 5</span>
    <button aria-label="Next work order page"><!-- ic('cright', 15) --></button>
  </div>
</div>
```

#### Behavior and states

- Hover gives a page button a quiet `--muted-2` fill. Focus shows the shared 2px primary ring.
- Previous is disabled on page 1 and next on the last page. Disabled buttons drop to 40% opacity.
- Go to ignores anything that is not a number and clamps to the first or last page.
- Changing rows per page returns to page 1.
- Below 900px the footer stops wrapping and scrolls sideways.
- Below 600px Go to hides first. Labels and targets keep their size.
- The narrow rail keeps previous and next pinned to the bottom of the rail.

#### Related
Table
Table for the register above it; Select for rows per page; Text field for Go to.

### Style Tokens & Measurements

#### Screen widths

- Desktop 1180 px and wider No change
- Small laptop 900 – 1179 px No change
- Tablet 640 – 899 px Below 900 px the footer stays on one line and scrolls sideways. It is 68 px tall.
- Phone (web) Below 640 px Below 600 px Go to is hidden first. Labels and 40 px targets keep their size; the footer scrolls.

#### Color

| Element | Background | Text | Hover |
| --- | --- | --- | --- |
| Footer | #FFFFFF, top border `--border` | — | — |
| Page button | transparent | `--fg-2` | `--muted-2` |
| Current page | `--primary` | #FFFFFF | — |
| Labels: Rows per page, Go to, ellipsis | — | `--fg-3` | — |
| Total | — | `--fg-3`; numbers `--fg-2` | — |
| Rows per page, Go to fields | #FFFFFF | `--fg`, border `--border-input` | — |
| Narrow rail page label | — | `--fg-2` | — |

#### Specifications

| Property | Value |
| --- | --- |
| Footer height | 59: 40 px controls, 9 px above and below, 1 px top border. Minimum 58 (68 below 900px) |
| Footer padding · gap | 9 `--gutter` 24 · 8 |
| Page buttons gap | 3 |
| Page button | min 40 × 40 · padding 0 8 · `--radius-control` 6 |
| Page button text | 12.5 · 500 |
| Disabled | 40% opacity |
| Rows per page field | Min height 40 · 12.5 |
| Go to field | 60 wide · min height 40 · centred, tabular numbers |
| Labels | 12 |
| Total | `--fs-help` 11.5 · numbers 600 · tabular |
| Arrow icons | 15 |

| Narrow rail property | Value |
| --- | --- |
| Height · padding · gap | 53: 40 px buttons, 6 px above and below, 1 px top border. Minimum 52 · 6 10 · 8 |
| Buttons | 40 × 40 |
| Range text | `--fs-help` 11.5 · `--fg-3` · tabular |
| Page label | min 38 wide · 600 · `--fg-2` |

### Web Implementation (HTML & React)

**HTML**

```
<div class="sr-foot">
  <span class="lbl">Rows per page</span>
  <select class="finp" aria-label="Rows per page">
    <option>10</option><option selected>20</option><option>25</option><option>50</option><option>100</option>
  </select>
  <div class="sr-pg">
    <button disabled aria-label="Previous page"><!-- ic('cleft', 15) --></button>
    <button class="on" aria-current="page">1</button>
    <button>2</button>
    <button>3</button>
    <button>4</button>
    <button>5</button>
    <button>6</button>
    <button>7</button>
    <span class="lbl">…</span><button>21</button>
    <button aria-label="Next page"><!-- ic('cright', 15) --></button>
  </div>
  <label class="sr-goto"><span class="lbl">Go to</span>
    <input class="finp" inputmode="numeric" value="1" aria-label="Go to page" />
  </label>
  <div class="sp"></div>
  <span class="sr-total">Showing <b>1–20</b> of <b>415</b> · Esco Micro Pte. Ltd.</span>
</div>

<div class="wo-queue-pagination" aria-label="Work order pagination">
  <span>1–5 of 23</span>
  <div class="sr-pg">
    <button disabled aria-label="Previous work order page"><!-- ic('cleft', 15) --></button>
    <span class="wo-page-label">1 / 5</span>
    <button aria-label="Next work order page"><!-- ic('cright', 15) --></button>
  </div>
</div>
```

**React (TSX)**

```
import { Pagination } from "@/components/ui/Pagination";

<Pagination
  total={rows.length}
  page={page}
  pageSize={pageSize}
  onPageChange={setPage}
  onPageSizeChange={(n) => { setPageSize(n); setPage(1); }}
  scope={entity === ALL_ENTITIES ? undefined : entity}
/>

<Pagination variant="rail" total={queue.length} page={page} pageSize={5} onPageChange={setPage} />
```

| Prop | Type | Default |
| --- | --- | --- |
| `total` | `number` | — |
| `page` | `number` | `1` |
| `pageSize` | `10 | 20 | 25 | 50 | 100` | `20` |
| `onPageChange` | `(page: number) => void` | — |
| `onPageSizeChange` | `(size: number) => void` | — |
| `scope` | `string` | — |
| `goTo` | `boolean` | `true` |
| `variant` | `"register" | "rail"` | `"register"` |

### Accessibility

#### Keyboard interaction

| Key | Action |
| --- | --- |
| Tab | Moves through rows per page, previous, each page number, next, then Go to |
| Enter, Space | Activates the focused page button |
| Arrow keys on rows per page | Changes the page size |
| Enter in Go to | Jumps to the typed page |

#### Screen readers

- Do. Wrap the page buttons in a `nav` with a name, such as “Pagination”, or a specific one such as “Work order pagination”.
- Do. Mark the current page with `aria-current="page"`. The fill alone is not enough.
- Do. Name the arrows: Previous page, Next page. Name the fields: Rows per page, Go to page.
- Do. Announce the new range in a polite status region after a page change.
- Do. Use real `disabled` on previous and next at the ends.
- Don’t. Let the ellipsis be read as content. Hide it from assistive technology.

#### Contrast and focus

| Pair | Ratio | Requirement |
| --- | --- | --- |
| White on the current page (primary) | 9.6:1 | 4.5:1 text |
| Page numbers `--fg-2` on white | 8.4:1 | 4.5:1 text |
| Page numbers `--fg-2` on hover `--muted-2` | 7.4:1 | 4.5:1 text |
| Labels and total `--fg-3` on white | 6.2:1 | 4.5:1 text |
| Focus ring on white | 9.6:1 | 3:1 non-text |
| Disabled arrows | Exempt | Inactive controls have no contrast requirement |
