**QARAR SIDEBAR — COMPACT NAVIGATION WITH HOVER FLYOUT**

---

**CONCEPT:**

Replace the current vertically expanded sidebar with a compact icon-based primary rail. Sub-items appear as hover flyout panels sliding out from the right edge of the rail. This keeps the sidebar narrow at all times, maximizes content area, and still gives full access to all modules.

---

**STRUCTURE: TWO-LAYER NAVIGATION**

```
┌──────┬──────────────────────────────────────────┐
│RAIL  │  CONTENT AREA                            │
│      │                                          │
│ ard. │                                          │
│      │                                          │
│ [🏠] │  ┌─────────────┐                         │
│ [📊] │──│ FLYOUT PANEL │  (appears on hover)    │
│ [⚡] │  │ Dashboard    │                         │
│ [🔗] │  │ Digital Twin │                         │
│ [📋] │  └─────────────┘                         │
│ [⚙️] │                                          │
│      │                                          │
│ 🟢   │                                          │
└──────┴──────────────────────────────────────────┘
```

---

**PRIMARY RAIL (always visible, ~64px wide):**

The rail is a fixed narrow vertical bar showing only icons. No text labels in the default state. Each icon represents a top-level navigation group.

**Rail layout top to bottom:**

```
┌────────┐
│ ard.   │  ← Brand logo (small, square)
│        │
├────────┤
│  🏠    │  ← Command Center
│  ⚡    │  ← Workspaces (active workspace highlighted)
│  🔗    │  ← Shared Operations
│  💬    │  ← Collaboration
│  ⚙️    │  ← Administration
│        │
│        │
│        │
│  🟢    │  ← Live update indicator
└────────┘
```

**Rail styling:**
- Background: darkest teal (#0A2E2E or similar, darker than the current sidebar)
- Width: 64px fixed
- Icons: 24px, light teal/white color, centered horizontally
- Active group: icon gets bright green/accent (#2AA5A5) color + subtle left border accent (3px bright teal)
- Hover state: icon brightens, subtle background highlight on the icon row
- Tooltip on hover if flyout is disabled (e.g., on touch devices): show group name
- Each icon row height: ~56px for comfortable click targets
- Subtle separator lines between groups (1px, very dark teal)

**Icon assignments:**

| Position | Icon | Group | Badge |
|---|---|---|---|
| 1 | Home/grid icon | Command Center | — |
| 2 | Lightning/radar icon | Workspaces | Active workspace dot |
| 3 | Link/chain icon | Shared Operations | Red count badge (combines incidents + alerts count) |
| 4 | Chat bubble icon | Collaboration | Unread message count badge |
| 5 | Gear icon | Administration | — |

---

**FLYOUT PANEL (appears on hover):**

When the user hovers over any rail icon, a flyout panel slides out from the right edge of the rail. The flyout is ~240px wide and shows the group's children.

**Flyout behavior:**
- Trigger: mouse enter on rail icon
- Appear: slide right 240px, 150ms ease-out animation, subtle shadow on the left edge
- Stay open: as long as cursor is on the rail icon OR inside the flyout panel
- Dismiss: mouse leaves both the rail icon and the flyout, 200ms delay before closing (prevents accidental close when moving cursor to flyout)
- On click of any flyout item: navigate to that page, flyout closes
- Mobile/tablet: tap rail icon to toggle flyout open/close instead of hover

**Flyout styling:**
- Background: sidebar teal (#0F3D3D, current sidebar color)
- Width: 240px
- Top-aligned with the hovered rail icon
- Border-radius: 0 8px 8px 0 (rounded on the right side only)
- Shadow: 4px 0 16px rgba(0,0,0,0.3) on the right/bottom
- Max height: viewport height minus header, scrollable if content overflows

---

**FLYOUT CONTENT PER GROUP:**

**1. Command Center (Home icon hover):**

```
┌──────────────────────┐
│  COMMAND CENTER       │
│                       │
│  🏠  Home             │  ← active = bright text + left accent
│  📊  Dashboard Center │
│  🌐  Digital Twin     │
└──────────────────────┘
```

**2. Workspaces (Lightning icon hover):**

This is the most important flyout. It shows available workspaces, and when a workspace is selected, it shows that workspace's internal navigation.

```
┌──────────────────────────┐
│  WORKSPACES               │
│                           │
│  ⚡ Early Warning    ●    │  ← active workspace indicator (green dot)
│                           │
│  ── MONITOR ──────────    │  ← subgroup header
│     Overview              │
│     Operations Center     │
│     Risk Maps             │
│     Forecast Details      │
│                           │
│  ── ANALYZE ──────────    │
│     AI Predictive         │
│     Impact Assessment     │
│     Flood & Hydrology     │
│     Historical Analytics  │
│     Forecast Accuracy     │
│                           │
│  ── RESPOND ──────────    │
│     Escalation Engine     │
│     Response Planning     │
│     Resource Readiness    │
│                           │
│  ── COMMUNICATE ──────    │
│     Notifications Center  │
│     Public Dissemination  │
│                           │
│  ── REVIEW ───────────    │
│     Post-Event Analysis   │
│                           │
│  ─────────────────────    │
│  🚗  Traffic     قريباً   │  ← grayed out, Arabic "Coming Soon"
│  🛡️  Public Safety قريباً │  ← grayed out
└──────────────────────────┘
```

**Key behavior for Workspaces flyout:**
- The active workspace (Early Warning) is highlighted with a green dot and its sub-navigation is expanded below
- Future workspaces (Traffic, Public Safety) are shown dimmed with "قريباً" badges
- The subgroup headers (MONITOR, ANALYZE, RESPOND, COMMUNICATE, REVIEW) use the accent teal color, smaller font, uppercase
- The active page within the workspace has a bright text color + left accent bar
- The subgroups are NOT collapsible in the flyout — all items are visible for quick scanning. The flyout is scrollable if needed
- Clicking "Early Warning" label itself navigates to the Overview page (default landing)

**3. Shared Operations (Link icon hover):**

```
┌──────────────────────────┐
│  SHARED OPERATIONS        │
│                           │
│  ⚠️  Incidents       (4) │  ← red count badge
│  🔔  Alerts          (7) │  ← red count badge
│  📋  SOP Plans            │
│  📊  Reports              │
│  📝  Surveys              │
└──────────────────────────┘
```

Count badges show live numbers (4 active incidents, 7 unresolved alerts). These update in real-time.

**4. Collaboration (Chat icon hover):**

```
┌──────────────────────────┐
│  COLLABORATION            │
│                           │
│  ✉️  Inbox           (3) │  ← unread count
│  💬  QTalk           (1) │  ← unread count
│  ✅  My Tasks        (5) │  ← pending count
│  📜  Activity Feed        │
└──────────────────────────┘
```

**5. Administration (Gear icon hover):**

```
┌──────────────────────────┐
│  ADMINISTRATION           │
│                           │
│  👥  User Management      │
│  📦  Asset Management     │
│  ⚙️  System Config        │
│  📋  Audit Trail          │
└──────────────────────────┘
```

---

**FLYOUT ITEM STYLING:**

- Each item: 40px row height, icon (20px) + label text, full-width clickable area
- Default: light gray text (#B0D4D4)
- Hover: white text, subtle row background highlight (#1E6868)
- Active page: white text, bold, 3px left accent border (bright green #2AA5A5)
- Group headers: uppercase, smaller font (11px), accent teal color, no click action, with subtle horizontal line
- Count badges: small red circles with white text, right-aligned
- Coming Soon items: 50% opacity, no hover effect, "قريباً" badge right-aligned in muted teal

---

**WHEN INSIDE EWS WORKSPACE — RAIL BEHAVIOR:**

When the user has navigated into the Early Warning System, the Workspaces rail icon should show an active state (bright teal, left accent). The current EWS subgroup (Monitor/Analyze/Respond/Communicate/Review) that the user is in should be subtly indicated on the rail icon — for example, a tiny dot below the workspace icon showing the active group color.

This way, even with the flyout closed, the user has a visual cue of where they are in the system.

---

**SPECIAL INTERACTION — QUICK ACCESS ON DOUBLE-CLICK:**

If the user double-clicks the Workspaces rail icon (instead of hovering), it navigates directly to the EWS Overview page (the workspace default landing). Single hover shows the flyout. This gives power users a shortcut.

---

**COLLAPSED RAIL vs CURRENT SIDEBAR — CONTENT AREA GAIN:**

Current sidebar width: ~260px
New rail width: 64px
Content area gained: ~196px

This is significant for data-heavy screens like Operations Center and Risk Maps where every pixel of map/table space matters.

---

**TRANSITION FROM IMAGE 1 (EWS sidebar) AND IMAGE 2 (Platform sidebar):**

The two sidebars you see in your screenshots merge into one unified rail:
- Image 2 (platform navigation) becomes the rail icon groups: Command Center, Workspaces, Shared Operations, Collaboration, Administration
- Image 1 (EWS sidebar) becomes the Workspaces flyout content when hovering the Workspaces icon, showing Monitor/Analyze/Respond/Communicate/Review with all EWS modules

One rail. One interaction pattern. Full platform + workspace access from the same 64px strip.

---

**RESPONSIVE BEHAVIOR:**

- Desktop (>1440px): Rail always visible, flyout on hover
- Tablet (768-1440px): Rail always visible, flyout on tap (toggle)
- If user prefers expanded sidebar: clicking the collapse/expand toggle (currently shown as the bracket icon in your screenshots) switches between the 64px rail and the full 260px expanded sidebar from Image 1/Image 2. The toggle state persists across sessions