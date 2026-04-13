# Qarar Smart City Platform — FigmaMake Design Prompt

---

## PROJECT OVERVIEW

Design a complete **enterprise-grade Smart City Command Center Platform** called **"Qarar"** under the **Smart Cities Sector** by **Ard Group**.

Qarar is a city-wide operational command platform that manages multiple risk domains, emergency response, and municipal operations. The platform uses a layered architecture: a persistent global shell, a command center, shared operational services, self-contained domain workspaces, collaboration tools, and administration.

The **Early Warning System (EWS)** is the first fully developed domain workspace — a multi-risk operational intelligence workspace covering weather, floods, hydrology, environmental hazards, and emergency response. It contains 15 internal modules organized into 5 workflow groups.

---

## DESIGN DIRECTION

### Visual Identity
- **Aesthetic:** Dark-themed command center / control room interface
- **Primary palette:** Deep teal (#0D3B3E) background, teal (#1A6B6E) accents, bright green (#00E676) for active/live indicators
- **Supporting colors:** Dark backgrounds with light text, color-coded severity system (red for critical/urgent, orange for high, yellow for medium, green for low, gray for no impact)
- **Feel:** Professional government-grade operational dashboard — not consumer, not playful. Think military command center meets modern SaaS
- **Dark mode is default** — this is a 24/7 monitoring system used in low-light control rooms

### Typography
- Clean sans-serif system. Arabic + English bilingual support required
- Recommended: Cairo (for Arabic/English bilingual), or similar professional Arabic-supporting typeface
- Data-heavy tables use condensed type. Headers use bold weights. Body uses regular weight
- Numbers in dashboards should use tabular (monospace) figures for alignment

### Layout Philosophy
- **Desktop-first** — this is an operational control system, not a mobile app
- **Data-dense but readable** — operators monitor many data points simultaneously
- Card-based panels within dark background containers
- Generous use of subtle borders and surface elevation to separate data zones
- Sidebar navigation on left, content fills remaining space, contextual drawers slide from right

### Interaction Patterns
- **Right-side drawer panels** for quick actions (create incident, send alert) — main page stays visible
- **Embedded panels** for extended workflows (SOP viewer inside Response Planning)
- **Modal overlays** for one-time configuration (deploy survey, configure escalation rule)
- **Collapsible accordion sidebar** for EWS navigation groups
- **Hover states** on all interactive elements (cards, table rows, buttons, map markers)
- **Live update indicators** — green dot pulsing next to "Live update is active" label

---

## GLOBAL SHELL (persistent across entire platform)

### Global Header Bar
Design a persistent top header that never changes regardless of which page the user is on.

**Left side:**
- "ard." brand logo (small, rounded)
- "Smart Cities Sector" label text
- Decorative separator pattern (diagonal teal lines)
- "Qarar" platform name (prominent, centered or center-left)

**Right side (icon buttons with tooltips):**
- Inbox icon (envelope)
- QTalk icon (chat bubble)
- Notifications bell with red unread count badge (e.g., "7")
- Main Menu grid launcher icon (4x4 dots)
- Fullscreen toggle icon (expand arrows)
- User Profile avatar circle with initial letter

**Header styling:**
- Dark teal background matching the platform theme
- Height approximately 56-64px
- Subtle bottom border or shadow separating from content
- Icons are light/white with hover highlights

### Main Menu Launcher
When the grid icon is clicked, a **fullscreen dark overlay** appears with the module grid.

**Top area:**
- Search bar (centered, with placeholder "Search...")
- Close button (X) top-right

**Filter tabs below search:**
- All / Plan / Prepare / Detect / Respond / Recover
- "All" is selected by default with a pill/badge highlight

**Module grid organized by sections:**

```
COMMAND CENTER (row 1)
[Home]  [Dashboard Center]  [Simulation]

WORKSPACES (row 2)
[Early Warning]  [Traffic - Coming Soon]  [Public Safety - Coming Soon]

SHARED OPERATIONS (row 3)
[Incidents]  [Alerts]  [SOP Plans]  [Reports]  [Surveys]

COLLABORATION (row 4)
[Inbox]  [QTalk]  [My Tasks]

ADMINISTRATION (row 5)
[Users]  [Assets]  [System Admin]
```

**Each module tile:**
- Rounded square icon container (~80x80px) with teal gradient background
- Unique icon per module (matching current Qarar icon style — teal/green icons on darker teal backgrounds)
- Module name label below
- "Coming Soon" modules show slightly dimmed/blurred state with Arabic "قريباً" badge
- Three-dot menu indicator on tiles that have sub-options

**Section headers:** Small, light gray uppercase labels above each group

---

## COMMAND CENTER SCREENS

### Screen: Home Dashboard (/panel)

**Header area:**
- "Good morning, {Username} 👋" greeting with waving hand emoji
- Current date/time display
- "Live update is active" with green dot indicator on the right

**Quick-link icons row:** 5 square icon buttons in a horizontal row
- Dashboard Center
- Reports Center  
- Survey Center
- Manage Users
- Alerts Management

**Widget panels (5 drag-and-drop rearrangeable panels):**

1. **Activity Logs** — Timeline list grouped by date headers. Each entry: user avatar circle, username, action text ("User Login", "Dashboard Created", "Survey Created"), timestamp, metadata badges (OS, Browser, Location, User ID)

2. **Active Users** — Grid of user cards showing avatar, name, "Active" green badge, device type icon, last-seen time

3. **My Requests** — Tab bar (All Requests / New / Under Review / Needs Modification / Completed) with count badges. Below: vertical list of request cards showing type icon, status badge, title, requester with avatar, request number, time elapsed

4. **Incident Logs** — Compact table/list showing incident type icon, description, risk level badge (Medium=yellow, High=red), location, timestamp

5. **Inbox** — Message preview list or empty state illustration

Each widget has a drag handle icon (top-left) and an expand/navigate link (top-right).

---

### Screen: Dashboard Center (/dashboard)

**Tab bar at top:**
- Screen / Crisis Room A / Crisis Room B / Emergency Desk / ASA / Custom tabs
- "Edit" mode toggle button on the right

**Dashboard content area:**
- KPI summary cards in a top row (e.g., "Water Drainage Station Statistics", "Collected Rainfall Volume", "Recorded Accidents", "New Accidents"). Each card: icon, metric label, large number, trend indicator
- Chart widgets below — bar charts, time-series charts (e.g., "Traffic Safety" showing hourly congestion data)
- Embedded interactive map widget with satellite/weather overlay and timeline scrubber
- All widgets are resizable and rearrangeable in Edit mode

---

### Screen: Simulation / Digital Twin (/panel/smart-city)

**Full-screen 3D city aerial view** (dark-themed map visualization)

**Left overlay panel — Weather Event:**
- Event type label (e.g., "Rainstorm")
- Intensity: "Medium Intensity"
- Likelihood: "High"
- Temperature display
- Countdown timer (Day:Hour:Min:Sec)

**Right overlay panel — Readiness Level:**
- "Equipment & Vehicles" — progress bar with percentage
- "Human Resources" — progress bar with percentage

**Bottom bar — Incident Counters:**
- 4 counter cards: Urgent Incidents / Medium Incidents / Minor Incidents / Resolved Incidents

**Right sidebar — Layer Toggles:**
- Toggle switches for: Affected Schools, Affected Hospitals, Affected Airports, Critical Points, Affected Main Roads, Affected Manholes, Surveillance Cameras
- Below toggles: live CCTV camera feed thumbnails with red "LIVE" badge

**Map markers:** Heat map zones for critical areas, infrastructure point markers

---

## SHARED OPERATIONS SCREENS

### Screen: Incident Management (/panel/incidents)

**Top bar:** Search field | Municipality dropdown | Risk Level dropdown | List/Grid toggle | "New Incident" button (teal/green accent)

**Table columns:** Incident Type | Description | Risk Level | Injuries | Deaths | Street Name | Date/Time | Municipality

**Table styling:**
- Alternating row backgrounds (subtle)
- Risk level shown as colored badges (Medium=yellow, High=red)
- Incident type with icon (flood icon, fire icon, earthquake icon)
- Three-dot options menu per row
- Sortable column headers

**Bottom:** Pagination with record count

---

### Screen: Alerts Management (/panel/alerts)

**Top bar:** Search field | Alert type dropdown | "Create Alert" button

**Alert list (vertical cards):**
- Urgent alerts: Red-accented left border, red triangle icon, "Urgent" red badge
- Update alerts: Blue-accented left border, info circle icon, "Update" blue/green badge
- Each card: severity icon + badge, timestamp, alert title/description, creator name, three-dot menu

---

### Screen: SOP Plans (/panel/plans)

**Top bar:** Search | List/Grid toggle | "Add Plan" button

**Grid view:** Cards with document icon thumbnail, plan title, creator name, options menu

**Detail view (when plan opened):** Full PDF document viewer with:
- Page navigation (Page X of Y)
- Zoom controls
- Annotation toolbar
- Download + Print buttons
- Undo/Redo
- Right sidebar: version history list with dates, "Add New Document" upload button

---

### Screen: Reports Center (/panel/reports-center)

**Top bar:** Search | List/Grid toggle | "Create Report" button

**Grid/List of report cards:** Thumbnail preview image, report title, creation date, three-dot options menu

**Pagination at bottom**

---

### Screen: Survey Center (/panel/survey-center)

Same pattern as Reports Center but for surveys. Custom image thumbnails on cards. "Create Survey" button.

---

## EARLY WARNING SYSTEM WORKSPACE

This is the most complex and important section of the platform. When users enter EWS from the main menu, the layout becomes:

```
┌─────────────────────────────────────────────────┐
│ GLOBAL HEADER (always visible)                  │
├────────────┬────────────────────────────────────┤
│ EWS LEFT   │ EWS CONTENT AREA                  │
│ SIDEBAR    │                                    │
│            │ (page content renders here)        │
│ ▼ MONITOR  │                                    │
│   Overview │                                    │
│   Ops Ctr  │                                    │
│   Risk Maps│                                    │
│   Forecast │                                    │
│            │                                    │
│ ▶ ANALYZE  │                                    │
│ ▶ RESPOND  │                                    │
│ ▶ COMMUNI..│                                    │
│ ▶ REVIEW   │                                    │
│            │                                    │
│   ···      │                                    │
└────────────┴────────────────────────────────────┘
```

### EWS Left Sidebar Navigation

**Sidebar styling:**
- Dark teal background (slightly lighter than the global header)
- Width approximately 240px expanded, 60px collapsed (icon-only mode)
- Collapse/expand toggle chevron button
- Each module: icon + label text
- Active page: highlighted background + left accent border (bright green/teal)
- Hover state: subtle background lighten

**Navigation structure (collapsible accordion groups):**

```
EARLY WARNING SYSTEM (workspace title at top)

▼ MONITOR (expanded by default, has eye/radar icon)
    ◎ Overview
    ◎ Operations Center
    ◎ Risk Maps
    ◎ Forecast Details

▶ ANALYZE (collapsed, has brain/chart icon)
    ◎ AI Predictive Analytics
    ◎ Impact Assessment
    ◎ Flood & Hydrology
    ◎ Historical Analytics
    ◎ Forecast Accuracy

▶ RESPOND (collapsed, has shield/checkmark icon)
    ◎ Escalation Engine
    ◎ Response Planning
    ◎ Resource Readiness

▶ COMMUNICATE (collapsed, has megaphone/bell icon)
    ◎ Notifications Center
    ◎ Public Dissemination

▶ REVIEW (collapsed, has clipboard/document icon)
    ◎ Post-Event Analysis

··· (three dots at bottom — additional options)
```

**Group header styling:**
- Uppercase small text
- Chevron arrow (▼ expanded / ▶ collapsed)
- Group icon on the left
- Subtle separator line between groups

**Collapsed sidebar (icon-only):**
- Only group icons visible
- Hover on icon shows flyout with group items
- Active page icon highlighted

---

### Screen: EWS Overview (/home?group=2)

**Sub-header area:**
- "Good morning, {Username} 👋" greeting
- Center: "--" separator (current municipality or context)
- Right: "Live update is active" with green pulsing dot

**Toggle bar (centered):**
- Two-button toggle: "Table View" (selected/filled) | "Map View" (outline)

**Main content area (Table View selected):**
- Large card: "Severity for Municipalities Over the Next 5 Days"
- Table showing municipalities as rows, days as columns, severity color coding per cell
- Trend arrows (↑ rising red, ↓ falling green, → stable gray) next to severity counts
- Empty state: illustration with stacked document icons + "No Data" text

**Right sidebar panel: "5-Day Overview"**
- 5 stacked donut gauge cards:
  - Very High: donut ring + center number + "Mun." label
  - High Impact: same pattern
  - Medium Impact: same pattern
  - Low Impact: green-accented donut ring (partially filled)
  - No Impact: white/gray donut ring
- Each gauge uses the severity color for its ring fill

**Below main content:**
- ">> Operations View <<" button (full-width teal/green gradient banner with arrows)
- "Notifications Center" section with "Show More" link
  - Alert cards: severity badge (red "Urgent" or green "Update"), timestamp ("5 months ago"), bold title, description text, "Affected Areas:" chips with "+15" expandable indicator

**Map View (when toggled):**
- "Overview Maps" label
- Full interactive weather map (world view centered on Middle East/Saudi Arabia)
- Map controls: fullscreen icon, target/location icon, history icon (left side)
- Timeline scrubber at bottom: day labels (Wed 01/04, Thu 02/04, etc.) with play button
- Data label overlay: "Wed 01/04 17:28 | ARDME1 MSLP" with "Last Updated" timestamp
- Color scale legend bar at bottom-right

---

### Screen: EWS Operations Center (/operations?group=2)

**Most data-dense screen in the system. Full operational dashboard.**

**Top section — Climate Forecasts:**
- 4 donut gauges in a row (semi-circle style, colored by severity)
- Each shows municipality count with "Mun." label
- Date/time selector dropdowns: "Today" | time selector

**Center section — Upcoming Days Risk Levels:**
- Horizontal scrollable panel with 5 columns:
  - "No Impact (17)" — municipality list with location pin icons
  - "Low Impact (2)" — municipalities + precipitation rate badges (e.g., "0.5 mm/h", "2 mm/h")
  - "Medium Impact (0)" — empty state with dashed icon + "0 municipalities affected"
  - "High Impact (0)" — same empty state
  - "Very High" — same empty state
- Date selector on the right side

**Municipality action buttons (on each municipality card):**
- Create Incident button (→ opens right-side drawer)
- Send Alert button (→ opens right-side drawer)
- View Details button (→ navigates to Municipality Deep-Dive)

**Right column — Severity Levels gauges:**
- "Severity Levels (Municipalities) During 24 Hours"
  - High Impact: semi-circle gauge meter (red/orange gradient)
  - Medium Impact: semi-circle gauge meter (yellow gradient)
- "Severity Levels (Municipalities) During Next 5 Days"
  - Same two gauges

**Middle section — Overview Maps:**
- 5 side-by-side map thumbnail cards (one per day)
  - Day labels: "Wed 1/4", "Thu 2/4", "Fri 3/4", "Sat 4/4", "Sun 5/4"
  - Mini map previews with municipality icons
  - Color legend per card: Green (count) | Yellow (count) | Red (count) | Dark red (count)
- Below: "Severity for Municipalities Over the Next 5 Days" data table

**Bottom section — Full Interactive Weather Map:**
- Same map component as Overview Map View
- Timeline with day/hour scrubber, play button, date navigation popup

**Bottom — Notifications Center feed** with "Show More" link

---

### Screen: EWS Risk Maps (/forecast-map?group=2)

**Full-screen map interface — the sidebar collapses to icon-only mode here.**

**Map fills entire content area** (world map centered on Middle East/Arabian Peninsula)

**Left side controls (floating over map):**
- Fullscreen toggle button
- Play/Timer button (target icon)
- History/Refresh button (clock icon)

**Right side — Map Settings Panel (floating card):**
Tab bar: Models | Satellite | Stations | Infrastructure | Flood Modeling | Impact | Risk | Settings

**Models tab content:**
- Model source selector tabs: ARDME1 | ARDME2 | EC25 | GFS | ICON
- Layer Opacity slider (teal fill)
- Layer toggle list with thumbnail previews:
  - PCP [mm] — toggle switch
  - 10m Wind [KT] — toggle switch
  - 10m Gusts [KT]
  - MSLP (shown as active/checked with green toggle)
  - 500 HGT
  - 500 RH
  - 500 WIND [KT]
  - 500 TMP [C]
  - 2mTMP [C]
  - 2mRH

**Satellite tab:** 6 layer toggles with image thumbnails:
Cloud Temperature, Infrared, Fog, Dust Formation Areas, Air Mass Distribution, Natural Color Images

**Stations tab:** 4 simple toggles: Temperature, Wind, Visibility, Show Lightning

**Infrastructure tab (NEW):** GIS overlay toggles: Roads, Drainage Networks, Schools, Hospitals, Airports, Critical Facilities

**Flood Modeling tab (NEW):** Layer toggles: Wadi Flow Prediction, Flood Inundation Map, Soil Saturation Index, Flash Flood Risk

**Impact tab (NEW):** Impact Heat Map overlay toggle (data from Impact Assessment)

**Risk tab:** Show Stations toggle

**Settings tab:** Show Labels toggle, Show Boundaries toggle (with green checked state)

**Bottom timeline scrubber:**
- Play button (triangle) on left
- Day labels: Wed 01/04, Thu 02/04, Fri 03/04, Sat 04/04, Sun 05/04, Mon 06/04
- Timestamp indicator floating above scrubber: "Wed, 14:25"
- Data label bottom-right: "Wed 01/04 14:26 | ARDME1 MSLP" + "Last Updated - Wed 01/04 00"
- Color scale bar (rainbow gradient for the active layer)

**Analyst drawing tools (NEW — floating toolbar):**
- Polygon draw tool
- Marker placement tool
- Text annotation tool
- Clear annotations button

**Saved View Presets (NEW):** Dropdown or button bar to switch between saved layer configurations

**Ensemble Split-Screen (NEW):** Button to split map into two panes, each showing a different model

---

### Screen: EWS Forecast Details (/forecast-details?group=2)

**Day tabs at top:** Day 1 | Day 2 | Day 3 | Day 4 | Day 5 (with dates)

**Data table:**
- Columns: Time (Asia/Riyadh) | Weather Status (icon) | Precipitation Rate (mm/h) | Temperature | Relative Humidity | Wind Speed (km/h) | Wind Direction
- Rows: hourly time slots
- Threshold highlighting: cells exceeding user limits show colored backgrounds (red for dangerous, yellow for warning)

**Multi-Municipality Comparison (NEW):** Toggle to add municipality columns side-by-side

**Above table:** Charts toggle button | Download XLS button | Download PDF button

**Charts view:** Interactive line/bar charts with zoom, pan, and metric selector dropdown

**Bottom:** Embedded Overview Map with timeline

---

### Screen: EWS AI Predictive Analytics (/ai-analytics?group=2)

**Ensemble Confidence Dashboard:**
- 5 model cards (ARDME1, ARDME2, EC25, GFS, ICON) showing prediction summary and confidence percentage
- Model agreement indicator: circular gauge showing convergence %
- Per-municipality confidence table

**Anomaly Detection Panel:**
- Active anomalies list with deviation bars
- Alert trigger indicators

**Daily Risk Summary:**
- Natural language narrative card (auto-generated text block)
- Key risk highlights as bullet cards
- Recommended actions list

**Forecast Reliability Scores:** Horizontal bar charts per municipality and per model

**AI Chatbot Interface:**
- Chat-style input at bottom: "Ask about current risk conditions..."
- Message bubbles for Q&A responses

---

### Screen: EWS Impact Assessment (/impact-assessment?group=2)

**Selector bar:** Municipality dropdown | Event/Date range selector

**Population Exposure Panel:** Large number cards (total affected, vulnerable), mini heat map

**Infrastructure Risk Scoring:** Card grid — Schools (count + severity badge), Hospitals, Airports, Roads (km), Drainage (%), Overall Risk Score (gauge)

**Resource Requirement Projections:** Table — Vehicles, Personnel, Equipment with type and count columns

**Impact Comparison Matrix:** Side-by-side municipality ranking table with color-coded severity

**Export button:** "Export Impact Report" → Reports Center

---

### Screen: EWS Flood & Hydrology (/flood-modeling?group=2)

**Map-centric interface** similar to Risk Maps but focused on hydrology:
- Wadi network overlay on map
- Flow rate indicators along wadi lines
- Flood inundation shading (blue gradient for water extent)
- Scenario selector: Light | Moderate | Heavy | Extreme (button group)
- Drainage network overlay with capacity utilization color coding
- Soil saturation index heat map layer
- Flash Flood Risk Calculator panel: input sliders for rainfall intensity, terrain slope, urbanization factor → combined risk score output
- Flood progression animation: play button with hour-by-hour timeline

---

### Screen: EWS Historical Analytics (/historical-analytics?group=2)

**Selectors:** Municipality dropdown | Parameter dropdown (precipitation, temperature, wind, humidity) | Date range

**Trend Visualization:** Multi-year line charts with trend indicators

**Seasonal Pattern Analysis:** Monthly heatmap grid (12 months × risk levels), high-risk period calendar view

**Year-over-Year:** Grouped bar charts comparing event frequency and severity across years

**Statistical Dashboard:** Metric cards (mean, median, std dev), percentile distribution chart, outlier markers

**Correlation Analysis:** Scatter plot or matrix showing parameter relationships

**Export buttons:** PDF and XLS

---

### Screen: EWS Forecast Accuracy (/forecast-accuracy?group=2)

**Date range picker:** From calendar | To calendar | Search button

**Statistical Metrics Cards:** RMSE, MAE, Bias, Skill Score — each as a metric card with the value and model name

**Per-Model Breakdown:** 5 columns (one per model) showing accuracy bars or gauges

**Per-Municipality Ranking:** Ranked table with accuracy percentages, color-coded (green=high accuracy, red=low)

**Comparison Charts:** Overlaid line charts — predicted line vs actual line with shaded difference area

**Export button:** "Export Verification Report"

---

### Screen: EWS Escalation Engine (/escalation?group=2)

**Rule Builder (top section):**
- Visual condition editor: dropdown (weather parameter) + dropdown (operator: >, <, =) + input (value)
- AND/OR logic buttons between conditions
- Municipality scope selector: All / Regional / Specific dropdown
- Active/Inactive toggle switch per rule
- "Save Rule" button

**Escalation Chains (middle section):**
- Visual flow: Level 1 → Level 2 → Level 3 (connected with arrows)
- Each level card shows: time delay, auto-actions (notification icon, alert icon, incident icon, SOP icon), recipient list count
- Configurable per level

**De-Escalation Rules:** Similar condition builder with stand-down triggers

**Active Escalations Dashboard:** Cards showing currently escalated events with level indicator (red badges), time since escalation, event summary

**Audit Trail:** Scrollable log table — timestamp, event, condition triggered, action taken, recipients

---

### Screen: EWS Response Planning (/response-planning?group=2)

**Active Responses Dashboard (top):**
- Cards per municipality with active response
- Each card: municipality name, SOP title, completion progress bar (%), status badge (Active/Monitoring/Completed)

**Embedded SOP Viewer (center):**
- Document viewer (embedded from SOP Plans module)
- Checklist overlay: step-by-step items with checkboxes, assignee avatar, status badge
- Step notes area and photo attachment thumbnails

**Task Assignment Panel (right side):**
- Assignable step list
- User search/select dropdown
- Status indicators: Pending (gray), In Progress (yellow), Done (green)

**Response Timeline (bottom):**
- Horizontal timeline visualization
- Markers: Detection → Escalation → SOP Activated → Steps Completed → Closed
- Timestamps at each marker

---

### Screen: EWS Resource Readiness (/resource-readiness?group=2)

**Equipment & Vehicles Panel:** Table by municipality — type, count, availability %, maintenance status badges

**Human Resources Panel:** Cards per municipality — on-duty count, specialization breakdown, shift indicators

**Resource Gap Analysis:** Comparison bars — Required (from Impact Assessment) vs Available, gap highlighted in red

**Pre-Positioning Map:** Map view with recommended resource position markers and redeployment arrows

**Deployment Tracker (during active events):** Real-time map with moving resource markers, utilization percentage gauges

**Mutual Aid Panel:** Neighboring municipality cards with available resource counts and "Request Aid" button

---

### Screen: EWS Notifications Center (/timeline?group=2)

**Alert card list (vertical timeline):**
Each card:
- Severity badge: Critical (dark red) / Urgent (red) / Warning (orange) / Watch (yellow) / Advisory (blue) / Update (green)
- Timestamp: "5 months ago" or exact date
- Bold alert title
- Description paragraph
- Optional attached image thumbnail
- "Affected Areas:" row with area name chips + "+15" expandable badge with chevron
- Acknowledgment status: "Read by X of Y" indicator

**Alert Template button:** Quick-select from pre-approved message templates

**Bottom:** Pagination (First / Previous / 1 2 3 ... / Next / Last) + "Items Per Page" dropdown (default: 10)

---

### Screen: EWS Public Alert Dissemination (/public-alerts?group=2)

**Alert Composer (top section):**
- Bilingual text editor: Arabic (RTL) / English (LTR) toggle or split view
- Template selector dropdown
- Severity level selector (radio buttons or dropdown)
- Affected municipalities: multi-select with chips
- Attachment upload area (images, maps)

**Distribution Channels (middle section):**
4 channel cards with toggle switches and configuration:
- SMS Broadcast: citizen count per municipality, delivery status indicator
- Email Distribution: recipient group tags (Government, Utilities, Emergency)
- API Push: endpoint status indicators (Civil Defense, News Orgs)
- Social Media: channel icons with posting status

**Public Alert Status Page Preview:** Mini preview card showing how the public page looks

**Acknowledgment Tracking:** Dashboard showing per-channel delivery rate bars

**Distribution History:** Table with past disseminations — date, severity, channels used, reach count

---

### Screen: EWS Post-Event Analysis (/post-event?group=2)

**Event Selector (top):** Recent events dropdown | Date range picker | Municipality filter

**Auto-Generated Report Card:**
- Sections: Weather Summary, Alerts Issued (count), SOPs Activated (count), Incidents Logged (count), Response Timeline
- Auto-populated from system data

**Forecast Accuracy Panel:** Predicted vs Actual comparison — two columns with severity badges and timing differences

**Response Timeline Reconstruction:** Horizontal timeline — Detection → Escalation → Action → Resolution with time gaps highlighted in red

**Damage Documentation:** Photo grid with geo-tag labels, damage category tags, impact quantification numbers

**Lessons Learned Form:** Structured input form with sections: Detection, Communication, Response, Recovery — each with "What worked" and "What needs improvement" text areas

**Improvement Actions:** Table — action item description, assigned owner (avatar + name), due date, status badge (Open/In Progress/Done)

**Export button:** "Export Full Report" → Reports Center

---

### Screen: Municipality Deep-Dive (/municipality-detail?group=2&id={id})

**This is a contextual page — accessed by clicking any municipality name.**

**Header bar:**
- Municipality name (large) + Region label
- Current risk level badge (color-coded)
- Risk trend sparkline chart (30-day mini line chart)

**5-Day Hourly Forecast:** Day tabs with hourly data table (same format as Forecast Details but for this municipality only)

**Precipitation Chart:** Line chart showing cumulative precipitation with horizontal threshold lines (warning, danger)

**Infrastructure Panel:** Card grid — Schools (count), Hospitals (count), Airports (count), Main Roads (status), Drainage (capacity %), Manholes (status)

**Historical Events Timeline:** Vertical timeline of past weather events with severity dots and impact descriptions

**Active Alerts:** Filtered alert cards (same style as Notifications Center)

**Active SOPs:** Response status cards (same style as Response Planning)

**Quick Actions Bar (sticky or prominent):**
- "Create Incident" button (accent color)
- "Trigger SOP" button
- "Send Alert" button  
- "Export Report" button

**Resource Status:** Mini dashboard cards — available equipment count, vehicle count, personnel count

---

## COLLABORATION SCREENS

### Screen: Inbox (/panel/inbox)
**Split-pane layout:**
- Left: message list with avatars, subjects, previews, timestamps. Tabs: All / Sent / Unread / Starred / Deleted. Floating compose (+) button
- Right: reading pane or empty state prompt

### Screen: QTalk (/panel/messages)
**Split-pane chat:**
- Left: conversation list with avatars, names, last message preview, online indicators. Search bar. New conversation button
- Right: chat thread with message bubbles, typing area, send button

### Screen: My Tasks (/panel/survey-requests)
**Task management list:**
- Status tabs: All / New / Under Review / Needs Modification / Draft / Completed (with counts)
- Vertical card list: type icon, status badge, title, requester avatar, task number, timestamp
- Pagination

### Screen: Activity Feed (/panel/activity-log)
**Full-page audit log:**
- Search + Filters dropdown + Calendar picker
- Entries grouped by date headers
- Each entry: avatar, username, action type, timestamp, metadata badges (OS, Browser, Location, User ID), "More info" expand link

---

## ADMINISTRATION SCREENS

### Screen: User Management (/panel/users)
- Search + Group dropdown + Status dropdown
- View mode toggles: List / Grid / Card-Photo / Photo-Only
- "Add User" button
- User cards: avatar photo, "Active" green badge, full name, email, three-dot menu
- Pagination

### Screen: Asset Management
- Placeholder page with "Coming Soon" state

### Screen: System Administration
- Placeholder page with "Restricted Access" state

---

## RIGHT-SIDE DRAWER PATTERN

When users click "Create Incident", "Send Alert", or similar quick actions from within EWS:

**Drawer slides in from the right (~400px wide):**
- Dark overlay dims the EWS page underneath (still visible)
- Drawer has its own header with title ("Create Incident") and close (X) button
- Form fields inside the drawer
- Submit button at bottom
- On submit: drawer closes, EWS page refreshes relevant data

---

## RESPONSIVE STATES TO DESIGN

For each screen, provide:
- **Default state** (populated with data)
- **Empty state** (no data — with illustration and message)
- **Loading state** (skeleton placeholders)
- **Hover states** (buttons, cards, table rows, map markers)
- **Active/Selected states** (sidebar items, tabs, toggles)
- **Error states** (connection issues, service unavailable)

---

## COLOR REFERENCE

| Usage | Color | Hex |
|---|---|---|
| Background (primary) | Deep dark teal | #0D2B2E or similar |
| Background (cards/panels) | Slightly lighter teal | #0F3538 |
| Background (header) | Dark teal | #0D3B3E |
| Accent / Active | Bright teal | #1A6B6E |
| Live/Active indicator | Bright green | #00E676 |
| Text (primary) | White/Light | #FFFFFF |
| Text (secondary) | Light gray | #A0AEC0 |
| Severity: Critical | Dark red | #B71C1C |
| Severity: Urgent | Red | #E53935 |
| Severity: Warning | Orange | #FF8F00 |
| Severity: Watch | Yellow | #FDD835 |
| Severity: Advisory | Blue | #1565C0 |
| Severity: Update | Green | #00C853 |
| Risk: Very High | Dark red | #B71C1C |
| Risk: High | Red | #E53935 |
| Risk: Medium | Yellow/Orange | #FF8F00 |
| Risk: Low | Green | #00C853 |
| Risk: No Impact | Gray | #546E7A |
| Interactive hover | Lighten 10% | — |
| Borders/Dividers | Subtle teal | #1A3A3D |

---

## ICON REFERENCE

| Module / Function | Icon Type |
|---|---|
| Overview | Dashboard/grid icon |
| Operations Center | Command/radar icon |
| Risk Maps | Map/globe icon |
| Forecast Details | Table/chart icon |
| AI Predictive | Brain/spark icon |
| Impact Assessment | Target/heatmap icon |
| Flood & Hydrology | Water/wave icon |
| Historical Analytics | Clock/trend icon |
| Forecast Accuracy | Checkmark/target icon |
| Escalation Engine | Warning triangle/levels icon |
| Response Planning | Checklist/clipboard icon |
| Resource Readiness | Truck/tools icon |
| Notifications Center | Bell icon |
| Public Dissemination | Megaphone/broadcast icon |
| Post-Event Analysis | Document/report icon |
| Municipality Deep-Dive | Pin/location icon |

---

## DELIVERABLES EXPECTED

Generate the following Figma screens:

1. Global Header Bar (component)
2. Main Menu Launcher (fullscreen overlay)
3. EWS Left Sidebar Navigation (expanded + collapsed states)
4. Home Dashboard
5. Dashboard Center (with Crisis Room view)
6. Simulation / Digital Twin
7. Incident Management
8. Alerts Management
9. SOP Plans (grid + PDF viewer)
10. Reports Center
11. Survey Center
12. EWS Overview (Table View + Map View)
13. EWS Operations Center
14. EWS Risk Maps (with Map Settings panel — Models, Satellite, Stations tabs)
15. EWS Forecast Details
16. EWS AI Predictive Analytics
17. EWS Impact Assessment
18. EWS Flood & Hydrology
19. EWS Historical Analytics
20. EWS Forecast Accuracy
21. EWS Escalation Engine
22. EWS Response Planning
23. EWS Resource Readiness
24. EWS Notifications Center
25. EWS Public Alert Dissemination
26. EWS Post-Event Analysis
27. Municipality Deep-Dive
28. Right-Side Drawer (Create Incident example)
29. Inbox
30. QTalk
31. My Tasks
32. Activity Feed
33. User Management