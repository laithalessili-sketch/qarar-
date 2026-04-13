# Qarar Smart City Platform — Complete Architecture & Site Map

> **Platform:** Qarar Smart City (`smart-city.qarar.co`)  
> **Organization:** Ard Group — Smart Cities Sector  
> **Version:** 2.0 — Final  
> **Date:** April 2026  

---

## Platform Architecture

Qarar is a **city-wide command center platform** designed to manage multiple risk domains, operational workflows, and emergency response functions across municipalities.

The platform follows a layered architecture:

```
┌─────────────────────────────────────────────────────────────┐
│                     GLOBAL SHELL                            │
│  Header · Notifications · Messages · Search · User Profile  │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  COMMAND CENTER          SHARED OPERATIONS                  │
│  Home · Dashboards       Incidents · Alerts                 │
│  Crisis Rooms            SOPs · Reports                     │
│  Simulation / Twin       Surveys                            │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  DOMAIN WORKSPACES                                          │
│                                                             │
│  ┌───────────────────────────────────────────┐              │
│  │  Early Warning System (Multi-Risk)        │              │
│  │  Monitor → Analyze → Respond              │              │
│  │  → Communicate → Review                   │              │
│  └───────────────────────────────────────────┘              │
│                                                             │
│  ┌─────────────────┐  ┌─────────────────┐                  │
│  │  Traffic Mgmt   │  │  Public Safety  │   [Future]       │
│  │  [Future]       │  │  [Future]       │                  │
│  └─────────────────┘  └─────────────────┘                  │
│                                                             │
│  ┌─────────────────┐  ┌─────────────────┐                  │
│  │  Infrastructure │  │  Utilities      │   [Future]       │
│  │  [Future]       │  │  [Future]       │                  │
│  └─────────────────┘  └─────────────────┘                  │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  COLLABORATION             ADMINISTRATION                   │
│  Inbox · QTalk             Users · Assets                   │
│  My Tasks · Activity       System Config · Audit            │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Key architectural principles:**

- **Domain Workspaces** are self-contained operational environments with their own internal navigation. EWS is the first fully developed domain workspace. Each workspace follows the same internal workflow: Monitor → Analyze → Respond → Communicate → Review.
- **Shared Operations** are platform-level services consumed by all domain workspaces. Incidents, alerts, SOPs, and reports are not owned by any single domain — a flood incident, a fire incident, and a traffic incident all flow through the same shared systems.
- **Command Center** provides the cross-domain operational picture. Dashboards pull widgets from any workspace. The digital twin visualizes data from all domains simultaneously. Crisis rooms combine indicators from weather, traffic, public safety, and infrastructure.
- **Collaboration and Administration** serve all users regardless of which domain they work in.

---

## EWS as a Multi-Risk Domain Workspace

The Early Warning System is not a weather-only module. It is a **multi-risk, multi-data early warning workspace** covering weather events, floods, hydrology, environmental hazards, and emergency response. It integrates multiple types of data and risk sources into one cohesive operational workflow.

**Data types handled by EWS:**

- Meteorological forecasts from five weather models (ARDME1, ARDME2, EC25, GFS, ICON)
- Satellite imagery (cloud temperature, infrared, fog, dust, air mass, natural color)
- Station observations (temperature, wind, visibility, lightning)
- Hydrological modeling (wadi flow, flood inundation, drainage capacity, soil saturation)
- Population and demographic data for exposure analysis
- Infrastructure data (schools, hospitals, airports, roads, drainage, manholes)
- Historical event records and pattern data
- AI/ML predictions and anomaly detection
- Resource inventory and readiness status

**EWS internal workflow:**

```
Monitor → Analyze → Respond → Communicate → Review
```

Each verb-based stage maps to a user action:

| Stage | User Action | Modules |
|---|---|---|
| **Monitor** | Real-time situational awareness | Overview, Operations Center, Risk Maps, Forecast Details |
| **Analyze** | Decision-support and intelligence | AI Predictive, Impact Assessment, Flood & Hydrology, Historical Analytics, Forecast Accuracy |
| **Respond** | Operational execution | Escalation Engine, Response Planning, Resource Readiness |
| **Communicate** | Internal + public notification | Notifications Center, Public Dissemination |
| **Review** | After-action reporting and learning | Post-Event Analysis |

This workflow pattern is the template that future domain workspaces will follow.

---

## Complete Site Map

```
Qarar Smart City Platform (smart-city.qarar.co)
│
│
│ ══════════════════════════════════════════════════
│  GLOBAL SHELL
│ ══════════════════════════════════════════════════
│
├── Global Header (persistent across entire platform)
│   ├── ard. Brand Logo
│   ├── Smart Cities Sector Label
│   ├── Qarar Platform Name
│   ├── Workspace Switcher (Early Warning / [Future domains])
│   ├── Global Search / Command Palette
│   ├── Inbox Quick Access
│   ├── QTalk Quick Access
│   ├── Notifications Bell (unified — all domains)
│   ├── Main Menu Launcher
│   │   ├── Grouped Module Grid
│   │   │   ├── Operations: Home, Dashboards, Simulation, EWS, [Future Workspaces]
│   │   │   ├── Shared: Incidents, Alerts, SOPs, Reports, Surveys
│   │   │   ├── Collaboration: Inbox, QTalk, My Tasks
│   │   │   └── Admin: Users, Assets, System, Audit
│   │   └── Lifecycle Filters: All / Plan / Prepare / Detect / Respond / Recover
│   ├── AI Assistant (floating, context-aware across platform)
│   ├── Fullscreen Toggle
│   └── User Profile + Settings
│
│
│ ══════════════════════════════════════════════════
│  COMMAND CENTER
│ ══════════════════════════════════════════════════
│
├── Home (/panel)
│   ├── Welcome Banner (username + last login timestamp)
│   ├── Quick-Link Icons
│   │   ├── Dashboard Center
│   │   ├── Reports Center
│   │   ├── Survey Center
│   │   ├── Manage Users
│   │   └── Alerts Management
│   ├── Activity Logs Widget (all user actions, grouped by date)
│   ├── Active Users Widget (online status, device, last seen)
│   ├── My Requests Widget
│   │   └── Tabs: All / New / Under Review / Needs Modification / Completed
│   ├── Incident Logs Widget (all types — flood, fire, earthquake, etc.)
│   └── Inbox Widget (latest messages or empty state)
│
├── Dashboard Center (/dashboard)
│   ├── Main Screen (default operational dashboard)
│   ├── Crisis Room A (pre-configured multi-domain view)
│   ├── Crisis Room B (pre-configured multi-domain view)
│   ├── Emergency Desk
│   ├── Custom Dashboards
│   │   ├── Edit Mode (layout customization)
│   │   ├── KPI Summary Cards (from any domain)
│   │   ├── Chart Widgets (traffic, drainage, weather, incidents)
│   │   ├── Embedded Interactive Maps
│   │   └── Widget Library (configurable per view)
│   └── Additional Tabs (ASA, custom views)
│
├── Simulation / Digital Twin (/panel/smart-city)
│   ├── 3D Smart City Aerial Visualization
│   ├── Weather Event Overlay
│   │   ├── Event Type (Rainstorm, Dust Storm, etc.)
│   │   ├── Intensity Level
│   │   ├── Likelihood Rating
│   │   └── Event Countdown Timer
│   ├── Readiness Level Gauges
│   │   ├── Equipment & Vehicles (%)
│   │   └── Human Resources (%)
│   ├── Incident Counters
│   │   ├── Urgent Incidents
│   │   ├── Medium Incidents
│   │   ├── Minor Incidents
│   │   └── Resolved Incidents
│   ├── Infrastructure Layer Toggles
│   │   ├── Affected Schools
│   │   ├── Affected Hospitals
│   │   ├── Affected Airports
│   │   ├── Critical Points
│   │   ├── Affected Main Roads
│   │   ├── Affected Manholes
│   │   └── Surveillance Cameras
│   ├── Live CCTV Camera Feeds
│   ├── Domain Data Overlays
│   │   ├── EWS: Flood Zone Predictions (← Flood & Hydrology)
│   │   ├── EWS: Impact Heat Maps (← Impact Assessment)
│   │   ├── EWS: Risk Level Overlays (← Risk Maps)
│   │   └── [Future: Traffic, Safety, Infrastructure overlays]
│   └── Critical Zone Heat Map Markers
│
│
│ ══════════════════════════════════════════════════
│  SHARED OPERATIONS
│ ══════════════════════════════════════════════════
│
├── Incident Management (/panel/incidents)
│   ├── Search
│   ├── Filters
│   │   ├── Municipality Dropdown
│   │   └── Risk Level Dropdown
│   ├── List / Grid View Toggle
│   ├── New Incident Button
│   ├── Sortable Table
│   │   ├── Incident Type (Flood, Earthquake, Fire, ...)
│   │   ├── Incident Description
│   │   ├── Risk Level (Medium, High)
│   │   ├── Number of Injuries
│   │   ├── Number of Deaths
│   │   ├── Street Name
│   │   ├── Incident Date and Time
│   │   └── Group (municipality)
│   ├── Three-dot Options Menu per row
│   ├── Pagination
│   │
│   │   Sources that create incidents:
│   │   ├── Manual creation (New Incident button)
│   │   ├── EWS Escalation Engine (auto-create on threshold breach)
│   │   ├── EWS Operations Center (action button)
│   │   ├── EWS Municipality Deep-Dive (quick action)
│   │   └── [Future domain workspaces]
│
├── Alerts Management (/panel/alerts)
│   ├── Search
│   ├── Alert Type Filter Dropdown
│   ├── Create Alert Button
│   ├── Alert List
│   │   ├── Severity Icon (red triangle = Urgent, blue circle = Update)
│   │   ├── Severity Badge Label
│   │   ├── Timestamp
│   │   ├── Alert Title / Description
│   │   ├── Creator Name
│   │   └── Three-dot Options Menu
│   │
│   │   Sources that create alerts:
│   │   ├── Manual creation (Create Alert button)
│   │   ├── EWS Escalation Engine (auto-create)
│   │   ├── EWS Operations Center (action button)
│   │   ├── EWS Public Alert Dissemination (external distribution)
│   │   └── [Future domain workspaces]
│
├── SOP Plans (/panel/plans)
│   ├── Search
│   ├── List / Grid View Toggle
│   ├── Add Plan Button
│   ├── Plan Cards
│   │   ├── Document Icon Thumbnail
│   │   ├── Plan Title
│   │   │   ├── Emergency Response SOP
│   │   │   ├── Fire Safety SOP
│   │   │   ├── Disaster Recovery SOP
│   │   │   ├── Crisis Management SOP
│   │   │   ├── Communication & Escalation SOP
│   │   │   ├── Issue & Incident Management SOP
│   │   │   ├── Natural Disaster SOP
│   │   │   └── Health & Safety SOP
│   │   ├── Creator Name
│   │   └── Options Menu
│   ├── PDF Document Viewer
│   │   ├── Page Navigation
│   │   ├── Zoom Controls
│   │   ├── Annotation Tools
│   │   ├── Download / Print
│   │   ├── Undo / Redo
│   │   └── Version Sidebar (version labels, dates, upload)
│   │
│   │   Consumed by:
│   │   ├── EWS Response Planning (embedded viewer + checklist)
│   │   └── [Future domain workspaces]
│
├── Reports Center (/panel/reports-center)
│   ├── Search
│   ├── List / Grid View Toggle
│   ├── Create Report Button
│   ├── Report Cards (thumbnail, title, date, options)
│   ├── Pagination
│   │
│   │   Receives reports from:
│   │   ├── EWS Impact Assessment (impact reports)
│   │   ├── EWS Post-Event Analysis (post-event reports)
│   │   ├── EWS Historical Analytics (trend exports)
│   │   ├── EWS Municipality Deep-Dive (municipality reports)
│   │   └── [Future domain workspaces]
│
├── Survey Center (/panel/survey-center)
│   ├── Search
│   ├── List / Grid View Toggle
│   ├── Create Survey Button
│   ├── Survey Cards (thumbnail, title, date, options)
│   ├── Pagination
│   │
│   │   Triggered by:
│   │   ├── EWS Response Planning (post-response evaluation)
│   │   ├── EWS Post-Event Analysis (damage assessment surveys)
│   │   └── [Future domain workspaces]
│
│
│ ══════════════════════════════════════════════════
│  DOMAIN WORKSPACE: EARLY WARNING SYSTEM
│ ══════════════════════════════════════════════════
│
├── Early Warning System (/home?group=2)
│   │
│   │   Internal navigation: collapsible sidebar with verb-based groups
│   │   Workflow: Monitor → Analyze → Respond → Communicate → Review
│   │
│   │
│   ├── ◆ MONITOR
│   │   │
│   │   │   Purpose: Real-time situational awareness.
│   │   │   Users observe current conditions, track developing risks,
│   │   │   and maintain the common operating picture.
│   │   │
│   │   ├── Overview (/home?group=2)
│   │   │   ├── Table View
│   │   │   │   ├── Severity for Municipalities Over the Next 5 Days
│   │   │   │   └── Trend Arrows (↑↓→) per severity count
│   │   │   ├── Map View
│   │   │   │   └── Interactive Weather Map with Timeline
│   │   │   ├── 5-Day Overview Panel
│   │   │   │   ├── Very High (donut gauge + count)
│   │   │   │   ├── High Impact (donut gauge + count)
│   │   │   │   ├── Medium Impact (donut gauge + count)
│   │   │   │   ├── Low Impact (donut gauge + count)
│   │   │   │   └── No Impact (donut gauge + count)
│   │   │   ├── Role-Based Default Views
│   │   │   │   ├── Meteorologist View
│   │   │   │   ├── Operations Manager View
│   │   │   │   └── Executive View
│   │   │   ├── Configurable Dashboard Layout (drag-and-drop)
│   │   │   ├── Operations Center Quick Link
│   │   │   └── Notifications Feed + "Show More"
│   │   │
│   │   ├── Operations Center (/operations?group=2)
│   │   │   ├── Climate Forecasts (donut gauges + date/time selector)
│   │   │   ├── Upcoming Days Risk Levels
│   │   │   │   ├── No Impact (municipality names)
│   │   │   │   ├── Low Impact (municipalities + precipitation mm/h)
│   │   │   │   ├── Medium Impact
│   │   │   │   ├── High Impact
│   │   │   │   └── Very High
│   │   │   ├── Municipality Action Buttons
│   │   │   │   ├── Create Incident (→ drawer → Shared: Incident Management)
│   │   │   │   ├── Send Alert (→ drawer → Shared: Alerts Management)
│   │   │   │   └── View Details (→ Municipality Deep-Dive)
│   │   │   ├── Severity Levels During 24 Hours
│   │   │   │   ├── High Impact gauge (customizable thresholds)
│   │   │   │   └── Medium Impact gauge (customizable thresholds)
│   │   │   ├── Severity Levels During Next 5 Days
│   │   │   │   ├── High Impact gauge (customizable thresholds)
│   │   │   │   └── Medium Impact gauge (customizable thresholds)
│   │   │   ├── Overview Maps (5-day color-coded thumbnails)
│   │   │   │   └── Scale: No Impact / Green / Yellow / Red / Dark Red
│   │   │   ├── Severity Table
│   │   │   ├── Interactive Weather Map with Timeline + Model Info
│   │   │   └── Notifications Feed with Pagination
│   │   │
│   │   ├── Risk Maps (/forecast-map?group=2)
│   │   │   ├── Full-Screen Interactive Weather Map
│   │   │   ├── Map Controls
│   │   │   │   ├── Fullscreen Toggle
│   │   │   │   ├── Play / Timer Button
│   │   │   │   ├── History / Refresh Button
│   │   │   │   └── Analyst Drawing Tools
│   │   │   │       ├── Polygon Drawing
│   │   │   │       ├── Marker Placement
│   │   │   │       └── Text Annotations
│   │   │   ├── Run Time Selector (historical model run dates/times)
│   │   │   ├── Run Interval Selector (60 min / 180 min)
│   │   │   ├── Timeline Scrubber (date navigation + playback)
│   │   │   ├── Saved View Presets
│   │   │   ├── Ensemble Model Comparison Split-Screen
│   │   │   └── Map Settings Panel
│   │   │       ├── Models Tab
│   │   │       │   ├── Sources: ARDME1, ARDME2, EC25, GFS, ICON
│   │   │       │   ├── Layer Opacity Slider
│   │   │       │   └── Layers: PCP [mm], 10m Wind [KT], 10m Gusts [KT],
│   │   │       │       MSLP, 500 HGT, 500 RH, 500 WIND [KT],
│   │   │       │       500 TMP [C], 2mTMP [C], 2mRH
│   │   │       ├── Satellite Tab
│   │   │       │   └── Cloud Temperature, Infrared, Fog,
│   │   │       │       Dust Formation, Air Mass, Natural Color
│   │   │       ├── Stations Tab
│   │   │       │   └── Temperature, Wind, Visibility, Lightning
│   │   │       ├── Infrastructure Tab
│   │   │       │   └── GIS: Roads, Drainage, Schools, Hospitals,
│   │   │       │       Airports, Critical Facilities
│   │   │       ├── Flood Modeling Tab
│   │   │       │   ├── Wadi Flow Prediction Layer
│   │   │       │   ├── Flood Inundation Map Layer
│   │   │       │   ├── Soil Saturation Index Layer
│   │   │       │   └── Flash Flood Risk Layer
│   │   │       ├── Impact Tab
│   │   │       │   └── Impact Heat Map (← Impact Assessment)
│   │   │       ├── Risk Tab
│   │   │       │   └── Show Stations Toggle
│   │   │       └── Settings Tab
│   │   │           ├── Show Labels Toggle
│   │   │           └── Show Boundaries Toggle
│   │   │
│   │   └── Forecast Details (/forecast-details?group=2)
│   │       ├── 5-Day Forecast Table
│   │       │   ├── Day Tabs (Day 1 through Day 5)
│   │       │   ├── Columns: Time (Asia/Riyadh), Weather Status,
│   │       │   │   Precipitation Rate (mm/h), Temperature,
│   │       │   │   Relative Humidity, Wind Speed (km/h), Wind Direction
│   │       │   └── Threshold Highlighting (auto-color exceeding limits)
│   │       ├── Multi-Municipality Comparison Mode
│   │       ├── Interactive Charts View
│   │       │   ├── Zoom & Pan
│   │       │   └── Configurable Metric Selection
│   │       ├── Download XLS
│   │       ├── Download PDF
│   │       └── Embedded Overview Map with Timeline
│   │
│   │
│   ├── ◆ ANALYZE
│   │   │
│   │   │   Purpose: Decision-support and intelligence.
│   │   │   Users assess risk depth, model accuracy, predicted impact,
│   │   │   and historical patterns to inform response decisions.
│   │   │
│   │   ├── AI Predictive Analytics (/ai-analytics?group=2)
│   │   │   ├── Ensemble Confidence Dashboard
│   │   │   │   ├── Per-Model Prediction Summary
│   │   │   │   ├── Model Agreement Indicator (convergence %)
│   │   │   │   └── Confidence Score per Municipality
│   │   │   ├── Anomaly Detection Panel
│   │   │   │   ├── Active Anomalies List
│   │   │   │   ├── Deviation Magnitude
│   │   │   │   └── Anomaly Alert Triggers
│   │   │   ├── Daily Risk Summary (natural language)
│   │   │   │   ├── Auto-Generated Narrative per Region
│   │   │   │   ├── Key Risk Highlights
│   │   │   │   └── Recommended Actions
│   │   │   ├── Forecast Reliability Scores
│   │   │   │   ├── Per-Municipality (← Forecast Accuracy history)
│   │   │   │   └── Per-Model
│   │   │   ├── Pattern-Based Predictions
│   │   │   │   ├── Historical Pattern Matches
│   │   │   │   ├── Predicted Event Probability
│   │   │   │   └── Lead-Time Recommendations
│   │   │   └── AI Chatbot Interface
│   │   │       ├── Natural Language Query Input
│   │   │       ├── Risk Q&A
│   │   │       └── Data Lookup
│   │   │
│   │   ├── Impact Assessment (/impact-assessment?group=2)
│   │   │   ├── Municipality / Event Selector
│   │   │   ├── Population Exposure Panel
│   │   │   │   ├── Total Population Affected
│   │   │   │   ├── Vulnerable Population (elderly, children)
│   │   │   │   └── Population Density Heat Map
│   │   │   ├── Infrastructure Risk Scoring
│   │   │   │   ├── Schools at Risk
│   │   │   │   ├── Hospitals at Risk
│   │   │   │   ├── Airports at Risk
│   │   │   │   ├── Roads at Risk (km)
│   │   │   │   ├── Drainage Systems (capacity %)
│   │   │   │   └── Overall Infrastructure Risk Score
│   │   │   ├── Resource Requirement Projections
│   │   │   │   ├── Vehicles (type + count)
│   │   │   │   ├── Personnel (role + count)
│   │   │   │   └── Equipment (type + count)
│   │   │   ├── Impact Comparison Matrix (municipality ranking)
│   │   │   ├── Impact Heat Map (→ Risk Maps layer)
│   │   │   └── Export Report (→ Shared: Reports Center)
│   │   │
│   │   ├── Flood & Hydrology (/flood-modeling?group=2)
│   │   │   ├── Wadi Flow Prediction
│   │   │   │   ├── Wadi Network Map
│   │   │   │   ├── Flow Rate Predictions per Wadi
│   │   │   │   └── Historical Flow Data Overlay
│   │   │   ├── Flood Inundation Mapping
│   │   │   │   ├── Predicted Water Extent
│   │   │   │   ├── Scenario Selector (light / moderate / heavy / extreme)
│   │   │   │   └── Affected Area Polygon Overlay
│   │   │   ├── Drainage Capacity Analysis
│   │   │   │   ├── Urban Stormwater Network Map
│   │   │   │   ├── Current Capacity Utilization (%)
│   │   │   │   └── Overflow Risk Zones
│   │   │   ├── Soil Saturation Index
│   │   │   │   ├── Cumulative Rainfall Tracker
│   │   │   │   ├── Ground Absorption Estimate
│   │   │   │   └── Saturation Threshold Indicators
│   │   │   ├── Flash Flood Risk Calculator
│   │   │   │   ├── Rainfall Intensity
│   │   │   │   ├── Terrain Slope Factor
│   │   │   │   ├── Urbanization Factor
│   │   │   │   └── Combined Risk Score
│   │   │   ├── Flood Progression Animation (hour-by-hour)
│   │   │   └── Risk Maps Integration (→ Risk Maps layers)
│   │   │
│   │   ├── Historical Analytics (/historical-analytics?group=2)
│   │   │   ├── Trend Visualization (multi-year per parameter)
│   │   │   ├── Seasonal Pattern Analysis
│   │   │   │   ├── Monthly Risk Distribution Heatmap
│   │   │   │   ├── Recurring Pattern Identification
│   │   │   │   └── High-Risk Period Calendar
│   │   │   ├── Year-over-Year Comparison
│   │   │   │   ├── Event Frequency
│   │   │   │   ├── Severity Distribution
│   │   │   │   └── Trend Direction Indicators
│   │   │   ├── Statistical Dashboard
│   │   │   │   ├── Mean, Median, Std Deviation
│   │   │   │   ├── Percentile Distributions
│   │   │   │   └── Outlier Identification
│   │   │   ├── Correlation Analysis
│   │   │   └── Export (PDF / XLS)
│   │   │
│   │   └── Forecast Accuracy (/forecast-accuracy?group=2)
│   │       ├── Date Range Selection (From / To / Search)
│   │       ├── Statistical Accuracy Metrics
│   │       │   ├── RMSE
│   │       │   ├── MAE
│   │       │   ├── Bias
│   │       │   └── Skill Scores per Model
│   │       ├── Per-Model Accuracy Breakdown
│   │       │   ├── ARDME1
│   │       │   ├── ARDME2
│   │       │   ├── EC25
│   │       │   ├── GFS
│   │       │   └── ICON
│   │       ├── Per-Municipality Accuracy Ranking
│   │       ├── Visual Comparison Charts (predicted vs actual)
│   │       └── Export Verification Reports (PDF / XLS)
│   │
│   │
│   ├── ◆ RESPOND
│   │   │
│   │   │   Purpose: Operational execution.
│   │   │   Users escalate events, activate response plans,
│   │   │   assign tasks, and manage resource deployment.
│   │   │
│   │   ├── Escalation Engine (/escalation?group=2)
│   │   │   ├── Visual Rule Builder
│   │   │   │   ├── Condition Editor (parameter + operator + value)
│   │   │   │   ├── Multi-Condition Logic (AND / OR)
│   │   │   │   ├── Municipality Scope (specific / regional / all)
│   │   │   │   └── Active / Inactive Toggle
│   │   │   ├── Escalation Chains
│   │   │   │   ├── Level 1 → Level 2 → Level 3
│   │   │   │   ├── Time Delay Between Levels
│   │   │   │   ├── Auto-Actions per Level
│   │   │   │   │   ├── Send Notification (in-app / email / SMS / QTalk)
│   │   │   │   │   ├── Create Alert (→ Shared: Alerts Management)
│   │   │   │   │   ├── Create Incident (→ Shared: Incident Management)
│   │   │   │   │   └── Trigger SOP (→ Response Planning)
│   │   │   │   └── Recipient Lists per Level
│   │   │   ├── De-Escalation Rules
│   │   │   │   ├── Condition-Based Stand-Down Triggers
│   │   │   │   ├── De-Escalation Notification
│   │   │   │   └── Auto-Close Linked Incidents/Alerts
│   │   │   ├── Active Escalations Dashboard
│   │   │   │   ├── Currently Escalated Events
│   │   │   │   ├── Current Level per Event
│   │   │   │   └── Time Since Last Escalation
│   │   │   └── Escalation Audit Trail
│   │   │       ├── Full Action History
│   │   │       ├── Timestamps + Trigger Conditions
│   │   │       └── Export Audit Log
│   │   │
│   │   ├── Response Planning (/response-planning?group=2)
│   │   │   ├── Severity-to-SOP Mapping Rules
│   │   │   │   ├── Rule Configuration (admin)
│   │   │   │   ├── Event Type Selector
│   │   │   │   ├── Severity Threshold Selector
│   │   │   │   └── SOP Assignment per Rule
│   │   │   ├── Active Responses Dashboard
│   │   │   │   ├── Response Cards per Municipality
│   │   │   │   ├── SOP Completion % per Response
│   │   │   │   └── Status: Active / Monitoring / Completed
│   │   │   ├── Embedded SOP Viewer (← Shared: SOP Plans)
│   │   │   │   ├── Document Viewer
│   │   │   │   ├── Checklist Tracking (step-by-step)
│   │   │   │   └── Step Notes + Photo Attachments
│   │   │   ├── Task Assignment Panel
│   │   │   │   ├── Assign Steps to Users
│   │   │   │   ├── Status: Pending / In Progress / Done
│   │   │   │   └── Notifications (→ Collaboration: My Tasks, QTalk)
│   │   │   ├── Response Timeline
│   │   │   │   ├── Detection Timestamp
│   │   │   │   ├── Escalation Timestamps
│   │   │   │   ├── SOP Activation Timestamp
│   │   │   │   ├── Step Completion Timestamps
│   │   │   │   └── Close-Out Timestamp
│   │   │   └── Post-Response Evaluation (→ Shared: Survey Center)
│   │   │
│   │   └── Resource Readiness (/resource-readiness?group=2)
│   │       ├── Equipment & Vehicles Panel
│   │       │   ├── Inventory by Municipality
│   │       │   ├── Availability Percentage
│   │       │   ├── Maintenance Status
│   │       │   └── Type Breakdown (pumps, barriers, vehicles, generators)
│   │       ├── Human Resources Panel
│   │       │   ├── On-Duty Count per Municipality
│   │       │   ├── Specialization Breakdown
│   │       │   └── Shift Schedule Overview
│   │       ├── Resource Gap Analysis
│   │       │   ├── Required (← Impact Assessment) vs Available
│   │       │   ├── Gap Severity Indicator
│   │       │   └── Priority Allocation Recommendations
│   │       ├── Pre-Positioning Recommendations
│   │       │   ├── Optimal Placement Based on Forecast
│   │       │   ├── Redeployment Suggestions
│   │       │   └── Map View of Positions
│   │       ├── Deployment Tracker (active events)
│   │       │   ├── Real-Time Status
│   │       │   ├── Resource Location Map
│   │       │   └── Utilization Rate
│   │       ├── Mutual Aid Coordination
│   │       │   ├── Neighboring Municipality Resources
│   │       │   ├── Request Mutual Aid Workflow
│   │       │   └── Aid Response Tracking
│   │       └── Post-Event Resource Report
│   │
│   │
│   ├── ◆ COMMUNICATE
│   │   │
│   │   │   Purpose: Internal and public notification.
│   │   │   Users manage alerts, track acknowledgments,
│   │   │   and distribute warnings to external stakeholders.
│   │   │
│   │   ├── Notifications Center (/timeline?group=2)
│   │   │   ├── Alert Cards
│   │   │   │   ├── Severity Badge (Critical / Urgent / Warning /
│   │   │   │   │   Watch / Advisory / Update)
│   │   │   │   ├── Timestamp
│   │   │   │   ├── Alert Title & Description
│   │   │   │   ├── Attached Image (optional)
│   │   │   │   ├── Affected Areas (expandable list)
│   │   │   │   └── Acknowledgment Status (read receipts)
│   │   │   ├── Alert Template System
│   │   │   ├── Pagination
│   │   │   └── Items Per Page Selector (default: 10)
│   │   │
│   │   └── Public Alert Dissemination (/public-alerts?group=2)
│   │       ├── Alert Composer
│   │       │   ├── Bilingual Editor (Arabic / English)
│   │       │   ├── Template Selector
│   │       │   ├── Severity Level Selector
│   │       │   ├── Affected Municipalities Selector
│   │       │   └── Attachment Upload
│   │       ├── Distribution Channels
│   │       │   ├── SMS Broadcast (citizen lists + delivery tracking)
│   │       │   ├── Email Distribution (agencies, utilities, emergency)
│   │       │   ├── API Push (civil defense apps, news orgs)
│   │       │   └── Social Media (official channels)
│   │       ├── Public Alert Status Page (public-facing)
│   │       ├── Acknowledgment Tracking (per-channel receipts)
│   │       └── Distribution History Log
│   │
│   │
│   ├── ◆ REVIEW
│   │   │
│   │   │   Purpose: After-action reporting and learning.
│   │   │   Users evaluate event response, capture lessons,
│   │   │   and track improvement actions.
│   │   │
│   │   └── Post-Event Analysis (/post-event?group=2)
│   │       ├── Event Selector
│   │       │   ├── Recent Events List
│   │       │   ├── Date Range Picker
│   │       │   └── Municipality Filter
│   │       ├── Auto-Generated Event Report
│   │       │   ├── Weather Data Summary
│   │       │   ├── Alerts Issued
│   │       │   ├── SOPs Activated
│   │       │   ├── Incidents Logged
│   │       │   └── Response Actions Timeline
│   │       ├── Forecast Accuracy for Event
│   │       │   ├── Predicted vs Actual Severity
│   │       │   ├── Predicted vs Actual Timing
│   │       │   └── Model-by-Model Accuracy
│   │       ├── Response Timeline Reconstruction
│   │       │   ├── Detection → Escalation → Action → Resolution
│   │       │   ├── Time Gaps Analysis
│   │       │   └── Decision Points
│   │       ├── Damage & Impact Documentation
│   │       │   ├── Photo Upload with Geo-Tags
│   │       │   ├── Damage Category Tagging
│   │       │   └── Impact Quantification
│   │       ├── Lessons Learned Capture
│   │       │   ├── Structured Form (Detection, Communication,
│   │       │   │   Response, Recovery)
│   │       │   ├── What Worked Well
│   │       │   ├── What Needs Improvement
│   │       │   └── Recommended Changes
│   │       ├── Improvement Action Tracker
│   │       │   ├── Action Items with Owners
│   │       │   ├── Due Dates + Status
│   │       │   └── → Collaboration: My Tasks
│   │       └── Export (→ Shared: Reports Center)
│   │
│   │
│   └── ◆ CONTEXTUAL (drill-down, not in sidebar navigation)
│       │
│       └── Municipality Deep-Dive (/municipality-detail?group=2&id={id})
│           ├── Municipality Header
│           │   ├── Name & Region
│           │   ├── Current Risk Level Badge
│           │   └── Risk Trend Sparkline (past 30 days)
│           ├── 5-Day Hourly Forecast (this municipality only)
│           ├── Precipitation Accumulation Chart + Thresholds
│           ├── Infrastructure Overlay Panel
│           │   ├── Schools (count + locations)
│           │   ├── Hospitals (count + locations)
│           │   ├── Airports (count + locations)
│           │   ├── Main Roads (status)
│           │   ├── Drainage Systems (capacity)
│           │   └── Manholes (status)
│           ├── Historical Event Timeline
│           ├── Active Alerts (filtered to municipality)
│           ├── Active SOPs (response status)
│           ├── Quick Actions Bar
│           │   ├── Create Incident (→ drawer → Shared: Incidents)
│           │   ├── Trigger SOP (→ drawer → Response Planning)
│           │   ├── Send Alert (→ drawer → Shared: Alerts)
│           │   └── Export Report (→ Shared: Reports Center)
│           └── Resource Status (← Resource Readiness)
│
│
│ ══════════════════════════════════════════════════
│  FUTURE DOMAIN WORKSPACES
│ ══════════════════════════════════════════════════
│
│   Each follows the same internal pattern:
│   Monitor → Analyze → Respond → Communicate → Review
│
├── [Future] Traffic Management Workspace
├── [Future] Public Safety Workspace
├── [Future] Infrastructure Monitoring Workspace
└── [Future] Utility Management Workspace
│
│
│ ══════════════════════════════════════════════════
│  COLLABORATION
│ ══════════════════════════════════════════════════
│
├── Inbox (/panel/inbox)
│   ├── Search + Sort/Filter
│   ├── Tabs: All / Sent / Unread / Starred / Deleted
│   ├── Message List (sender, subject, preview, timestamp)
│   ├── Reading Pane
│   └── Compose Button (+)
│
├── QTalk (/panel/messages)
│   ├── Conversation List (search, count)
│   ├── New Conversation Button
│   └── Chat Thread Pane
│
├── My Tasks (/panel/survey-requests)
│   ├── Search
│   ├── Status Tabs: All / New / Under Review / Needs Modification
│   │   / Draft / Completed
│   ├── Task Cards (type, status, title, requester, number, timestamp)
│   ├── Pagination
│   │
│   │   Receives tasks from:
│   │   ├── EWS Response Planning (SOP step assignments)
│   │   ├── EWS Post-Event Analysis (improvement actions)
│   │   └── [Any platform workflow]
│
└── Activity Feed (/panel/activity-log)
    ├── Search + Filters + Calendar Picker
    └── Log Entries (user, action, timestamp, OS/browser/location badges)
│
│
│ ══════════════════════════════════════════════════
│  ADMINISTRATION
│ ══════════════════════════════════════════════════
│
├── User Management (/panel/users)
│   ├── Search + Group Filter + Status Filter
│   ├── View Modes (List / Grid / Card-Photo / Photo-Only)
│   ├── Add User Button
│   ├── User Cards (avatar, status, name, email, options)
│   └── Pagination
│
├── Asset Management (placeholder — under development)
│
├── System Administration (placeholder — restricted)
│
└── AI Assistant Configuration
    └── (extends AI Assistant service used across platform)
```

---

## EWS Sidebar Navigation

The EWS workspace uses a collapsible sidebar with verb-based groups. Only Monitor is expanded by default.

```
EARLY WARNING SYSTEM
──────────────────────

▼ MONITOR                     ← expanded by default
    Overview
    Operations Center
    Risk Maps
    Forecast Details

▶ ANALYZE                     ← collapsed
    AI Predictive Analytics
    Impact Assessment
    Flood & Hydrology
    Historical Analytics
    Forecast Accuracy

▶ RESPOND                     ← collapsed
    Escalation Engine
    Response Planning
    Resource Readiness

▶ COMMUNICATE                 ← collapsed
    Notifications Center
    Public Dissemination

▶ REVIEW                      ← collapsed
    Post-Event Analysis
```

**Municipality Deep-Dive** is not in the sidebar. It is accessed contextually by clicking any municipality name from Overview, Operations Center, Risk Maps, or any other module displaying municipality data.

**Why verb-based groups work better:**

| Old Name | New Name | Why Better |
|---|---|---|
| Situation | **Monitor** | Tells users what they'll do — watch, observe, track |
| Intelligence | **Analyze** | Tells users what they'll do — assess, predict, model |
| Response | **Respond** | Tells users what they'll do — escalate, plan, deploy |
| Communication | **Communicate** | Tells users what they'll do — notify, alert, distribute |
| Review | **Review** | Already verb-based — evaluate, learn, improve |

Users scan verbs faster because verbs describe actions. Nouns describe categories. In an operational system where speed matters, action labels reduce cognitive processing time.

---

## Cross-Module Integration Map

| EWS Module | Shared Service | Integration | Interaction Pattern |
|---|---|---|---|
| Operations Center | Incident Management | Create incident from municipality card | Right-side drawer |
| Operations Center | Alerts Management | Send alert from municipality card | Right-side drawer |
| Escalation Engine | Incident Management | Auto-create incident on threshold breach | Background (automatic) |
| Escalation Engine | Alerts Management | Auto-create alert on threshold breach | Background (automatic) |
| Escalation Engine | QTalk / Inbox | Auto-send notifications per escalation level | Background (automatic) |
| Response Planning | SOP Plans | Embed SOP viewer with checklist tracking | Embedded panel within EWS |
| Response Planning | My Tasks | Push task assignments to users | Background (automatic) |
| Response Planning | Survey Center | Deploy post-response evaluation | Modal launcher |
| Impact Assessment | Reports Center | Export impact assessment reports | Export action |
| Impact Assessment | Simulation | Pull infrastructure + readiness data | Data feed (read) |
| Risk Maps | Simulation | Receive infrastructure layer data | Data feed (read) |
| Flood & Hydrology | Simulation | Push flood zone data to digital twin | Data feed (write) |
| Flood & Hydrology | Dashboard Center | Feed drainage statistics widgets | Data feed (write) |
| Historical Analytics | Reports Center | Export trend analysis reports | Export action |
| Municipality Deep-Dive | Simulation | Pull infrastructure data per municipality | Data feed (read) |
| Municipality Deep-Dive | Incident Management | Create incident quick action | Right-side drawer |
| Municipality Deep-Dive | Alerts Management | Send alert quick action | Right-side drawer |
| Municipality Deep-Dive | Reports Center | Export municipality report | Export action |
| Post-Event Analysis | Incident Management | Pull incident data for event report | Data feed (read) |
| Post-Event Analysis | Reports Center | Store post-event reports | Export action |
| Post-Event Analysis | Survey Center | Deploy damage assessment surveys | Modal launcher |
| Post-Event Analysis | My Tasks | Push improvement action items | Background (automatic) |
| Public Dissemination | Alerts Management | Extend alerts to external channels | Functional extension |
| Notifications Center | Alerts Management | Display platform-wide alerts in EWS context | Data feed (read) |
| Resource Readiness | Simulation | Pull readiness gauges data | Data feed (read) |
| Resource Readiness | Asset Management | Pull equipment inventory | Data feed (read) |
| Resource Readiness | My Tasks | Resource request workflow | Right-side drawer |
| Overview | Dashboard Center | Provide EWS widgets for crisis room dashboards | Data feed (write) |

**Interaction pattern definitions:**

| Pattern | Description | When to Use |
|---|---|---|
| **Right-side drawer** | Slide-in panel from right; EWS page stays visible underneath | Quick-entry actions (create incident, send alert, request resource) |
| **Background (automatic)** | System performs action without user navigation | Automated workflows (escalation auto-actions, task push, audit logging) |
| **Embedded panel** | External module UI renders inside the EWS content area | Extended workflows requiring minutes of interaction (SOP viewer + checklist) |
| **Modal launcher** | Overlay dialog on top of current page | One-time configuration actions (deploy survey, configure rule) |
| **Data feed (read)** | EWS pulls data from shared service silently | Infrastructure data, readiness metrics, incident history |
| **Data feed (write)** | EWS pushes data to shared service silently | Flood zones to Simulation, widgets to Dashboard Center |
| **Export action** | User clicks export; file is generated and sent to shared service | Reports, verification exports, municipality exports |
| **Functional extension** | EWS adds channels/capabilities to shared service | Public Dissemination extends Alerts Management externally |

---

## Main Menu Launcher Layout

The platform main menu opens as a fullscreen overlay grid, organized by functional area:

```
┌──────────────────────────────────────────────────────────────┐
│  ○ Search...                                            ✕    │
│                                                              │
│  All   Plan   Prepare   Detect   Respond   Recover           │
│                                                              │
│  COMMAND CENTER                                              │
│  [Home]  [Dashboard Center]  [Simulation]                    │
│                                                              │
│  WORKSPACES                                                  │
│  [Early Warning]  [Future: Traffic]  [Future: Safety]        │
│                                                              │
│  SHARED OPERATIONS                                           │
│  [Incidents]  [Alerts]  [SOP Plans]  [Reports]  [Surveys]    │
│                                                              │
│  COLLABORATION                                               │
│  [Inbox]  [QTalk]  [My Tasks]                                │
│                                                              │
│  ADMINISTRATION                                              │
│  [Users]  [Assets]  [System Admin]                           │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

---

## Lifecycle Phase Mapping

| Phase | Modules |
|---|---|
| **Plan** | Home, My Tasks, Inbox, QTalk, Simulation, Dashboard Center, SOP Plans, Asset Management, User Management, System Admin, Incident Management |
| **Prepare** | Home, My Tasks, Inbox, QTalk, AI Assistant, Early Warning System, SOP Plans, Asset Management, User Management, System Admin |
| **Detect** | Home, My Tasks, Inbox, QTalk, Early Warning System (Monitor + Analyze) |
| **Respond** | Home, My Tasks, Inbox, QTalk, AI Assistant, Incident Management, Early Warning System (Respond + Communicate) |
| **Recover** | Home, My Tasks, Inbox, QTalk, AI Assistant, Reports Center, Survey Center, Early Warning System (Review) |

---

## Architecture Scalability

This architecture supports growth along three axes without structural redesign:

**Adding new domain workspaces:** Each new workspace (Traffic, Public Safety, Infrastructure, Utilities) follows the same Monitor → Analyze → Respond → Communicate → Review pattern. It appears in the Workspace Switcher and Main Menu under "Workspaces." It consumes the same shared services (Incidents, Alerts, SOPs, Reports, Surveys). No platform-level navigation changes required.

**Adding new data sources to EWS:** When new data feeds become available (IoT sensors, environmental monitoring, citizen reports), they become new modules under Monitor or Analyze. The sidebar group expands; the workflow pattern stays the same. No restructuring required.

**Adding new shared services:** If the platform needs new platform-level capabilities (e.g., a Knowledge Base, a GIS Service, a Logistics Module), they slot into Shared Operations. All domain workspaces can consume them through the same integration patterns (drawer, embedded, data feed, background). No workspace changes required.