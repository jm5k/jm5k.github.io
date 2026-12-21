# 🧭 Linear Clock Lab
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE) [![Build: Static HTML5](https://img.shields.io/badge/Build-Static%20HTML5-lightgrey.svg)](https://linearclocklab.com/) [![CSS](https://img.shields.io/badge/CSS-1572B6.svg?logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS) [![Made by jm5k](https://img.shields.io/badge/Made%20by-jm5k-00ffff.svg)](https://linearclocklab.com/)

A suite of minimalist, client-side time tools that visualize your day as a single continuous line — extended with timers, stopwatches, multi-timezone support, themes, and focus-tracking utilities.
Built by **[jm5k](https://linearclocklab.com/)** using pure HTML, CSS, and JavaScript — no frameworks, no dependencies, and no tracking.

The project uses a small hybrid foundation: stable design tokens and reused components live in `lcl.css`, pure multi-page time formatting lives in `lcl-time.js`, deterministic duration and date logic lives in narrow shared utilities, timezone conversion lives in `lcl-timezone.js`, shared timezone selector data lives in `lcl-timezone-select.js`, and each tool keeps its own inline layout and controller logic.
The suite is desktop-first while retaining its existing flexible layouts for narrower windows.

---

## 🔗 Live Demo
➡️ **Linear Clock Lab:** [https://linearclocklab.com/](https://linearclocklab.com/)
Explore the full suite — all pages load locally, with instant switching and zero backend dependencies.

---

## Local Use

No installation or build step is required. From the repository root, start a
simple static server:

```text
python -m http.server 8000
```

Then open `http://localhost:8000/`. Core calculations and saved preferences
remain in the browser; the site does not require a backend, analytics service,
or runtime network API.

---

## 🕐 Core Tools
- **Main 24-Hour Linear Clock** — the day on one continuous rail
- **Minimal Clock** — configurable horizontal/vertical clock with forward/backward direction
- **Task Planner Linear Clock** — editable daily timeline zones and templates
- **Multi-Clock** — world-time tracking with reordering and JSON backup
- **Clock Colors / Preset Themes** — themed clock customization
- **FocusLine** — Pomodoro cycles, notes, and local focus tracking
- **Timer** — multiple persistent countdowns
- **Stopwatch** — multiple persistent elapsed-time tools
- **Time Calculator** — intervals, elapsed durations, time shifts, and unit conversions
- **Date Calculator** — exact calendar shifts, date differences, weekdays, and patterns
- **Time Zone Converter** — dated conversions across IANA zones and daylight-saving changes
- **Annual Almanac** - year facts, U.S. holidays, sky events, daylight and garden planning from the Home calendar icon
- **Moon Phases** — daily lunar calendar, reached through the Home or Minimal Clock moon icon, or the About card
- **Dashboard** — configurable tile workspace
- **To Do Lists** — local planners and prioritized task boards

`index.html` is the suite's tool hub; Moon Phases uses its date-row icon rather
than an extra hub card. About also has an approved Moon Phases card.
Each public tool page has one compact,
accessible back-arrow control that returns to the hub. The suite shares a
consistent dark design and privacy-first, browser-local behavior.

A short explanation below the homepage tool cards describes the linear
clock's moving time marker, elapsed/remaining figures, and use as a day-planning
reference. The clock and twelve-card hub retain their existing layout.

Dashboard treats tile titles as plain text and accepts relative page URLs or
HTTP(S) URLs. Saved layouts and imports are validated before rendering; invalid
imports leave the current layout intact. External sites may refuse embedding.
To Do due dates use validated Gregorian YYYY-MM-DD calendar values, preserving
the selected day across time zones and repeated JSON backups. Existing saved
dates are not automatically adjusted to guess whether an older version shifted
them. Explicit timestamp imports retain their previous local-date interpretation.

---

## ✅ Completed Features
- Smooth cyan marker and clean gradient rail
- Quarter-hour and hour tick marks
- Real-time day elapsed, remaining, and time-left statistics
- Main, Minimal, and Preset Themes ordinal Julian dates in YYYY-DDD format (not astronomical Julian Day)
- 12-hour / 24-hour preferences where provided, saved in browser-local storage
- Work-hour emphasis from 08:00 through 17:00
- **Multi-Timezone Linear Clocks**
  - Add/remove clocks dynamically
  - Full IANA timezone dropdown
  - Label editing, reordering, export/import
  - Clear-all and auto-save features
- **FocusLine Pomodoro**
  - Adjustable intervals
  - Chime and desktop notifications
  - Notes capture, export, and search
  - Persistent local stats and timers
- **Clock Colors / Preset Themes**
  - Twelve preset themes, custom colors, glow, and label offset
  - Settings-panel 12/24-hour toggle updates the readout and rail labels, using the shared saved time-format preference
  - Show digital clock toggle hides the time readout and remembers the choice locally
  - JSON import/export and instant theme switching
  - Top-oriented minimalist clock view with a settings gear and Julian YYYY-DDD statistic
  - Current moon phase beside the Julian date links to the moon calendar
- **Timer**
  - Multiple timers with editable labels and per-timer colors
  - Manual up/down ordering and sorting by time remaining
  - Completion sound, desktop notifications, and browser-local persistence
  - Paused after reload
- **Stopwatch**
  - Multiple stopwatches with editable labels and per-stopwatch colors
  - Sorting and browser-local persistence
  - MM:SS below one hour and HH:MM:SS at one hour and above
  - Paused after reload
- **Time Calculator**
  - Complete-interval counts with remainders and exact totals
  - Same-day and midnight-crossing elapsed durations
  - Add/subtract time shifts with day offsets
  - Fixed-duration conversions from nanoseconds through weeks
  - Average Gregorian month, year, and decade conversions with approximation labels
- **Date Calculator**
  - Days before or after the current local calendar date
  - Signed date differences with weeks-and-days breakdowns
  - Exact day, week, month, and year calendar shifts
  - Day-of-week lookup and structured recurring pattern resolution through year 9999
  - Predictable clamp-to-valid-date behavior for month and year boundaries
- **Time Zone Converter**
  - Pinned and UTC-offset-sorted IANA timezone dropdowns shared with Multi-Clock
  - Past and future conversion using the selected source zone's actual dated offset
  - Previous-, same-, and next-day destination reporting
  - Explicit rejection of nonexistent DST times and earlier/later choice for ambiguous times
  - Instant-preserving zone Swap and reuse of the suite's saved 12/24-hour preference

---

## 🧭 Planned Updates
- Workday-only mode (% of workday elapsed/remaining)
- Custom marker zones for breaks and focus blocks
- Saved multi-clock groups (Engineering / Family / Travel)
- Global theme sync across all tools
- Stopwatch export logs

## Moon Phases

Home and Minimal Clock display the current estimated phase beside their ordinal
Julian dates, beneath matching 2.4rem time readouts. Click either moon to open
`moon-phases.html`, a January-December calendar
with previous/next year, direct year entry, and Current year controls (1900-2100).
Each valid date has a monochrome moon; today has a cyan outline. Hover, focus,
or select a date for its phase name and estimated illuminated percentage.
Arrow keys navigate the calendar with one date in the tab order.

Calendar icons represent noon in the device's local time zone; Home and Minimal
Clock use the current instant. Icons use a Northern Hemisphere orientation. These
are daily visual estimates with broad eight-stage phase names, not exact event
times or location-dependent sky views. Calculations stay local and need no
location permission, external service, or saved input data.

---

## ⏱️ Timer Overview
**Timer** lets you create, label, and manage multiple countdowns.
All data stays local — close or reload safely.

### ✨ Features
- Multiple timers with editable labels and per-timer colors
- Manual up/down ordering and sorting by time remaining
- Completion sound and optional desktop notifications
- Browser-local persistence; timers are paused after reload

Timer checks runtime deadlines independently of screen redraws and catches up
when the page regains visibility or focus. Enter whole nonnegative minutes and
seconds from 0 through 59, with a positive total duration. Invalid values show
an inline message without adding a timer.

Keep Timer and FocusLine open for alerts. Browsers can delay background checks
or suspend pages during device sleep; overdue work is reconciled when execution
resumes. These tools do not provide guaranteed alarms while asleep or closed.

---

## ⏳ Stopwatch Overview
A clean, responsive stopwatch that visualizes progress as a glowing line filling from left to right.

### ✨ Features
- Multiple stopwatches with editable labels and per-stopwatch colors
- Sorting, browser-local persistence, and paused-after-reload state
- MM:SS below one hour; HH:MM:SS at one hour and above
- Consistent design and navigation with other tools

---

## Time Calculator Overview
The **Time Calculator** provides four compact, instantly updating modes for
practical duration work: interval division, duration between times, adding or
subtracting durations, and conversion from nanoseconds through decades.
Nanoseconds through weeks use fixed ratios. Months, years, and decades use the
average Gregorian year of 365.2425 days and are marked approximate; they are not
calendar arithmetic. Calculations stay in the browser and do not persist input
data.

A guide below Time Calculator explains all four modes with worked interval,
overnight-duration, and clock-shift examples. Expandable answers clarify decimal
hours, midnight/day offsets, daylight-saving limitations, and approximate
month/year conversions.

---

## Date Calculator Overview
The **Date Calculator** complements duration math with exact proleptic Gregorian
calendar operations. It uses timezone-safe date-only records for days from now,
date differences, calendar shifts, weekday lookup, and nth/last weekday
patterns. Month and year shifts retain the original day when possible and use a
clamp-to-valid-date rule otherwise, so January 31 plus one month becomes the
last valid day of February. Inputs are session-only and years 1 through 9999 are
supported.

A compact guide below the Date Calculator explains the five modes, with
worked examples for event countdowns, 90-day shifts, and leap-day differences.
Expandable answers cover endpoint counting, month/year clamping, and calendar
versus business days. From Now and Today use the local date captured when the
page opens; reload after leaving it open overnight.

---

## Time Zone Converter Overview
The **Time Zone Converter** converts a specific source wall-clock date and time
between real IANA time zones. Its From and To dropdowns reuse Multi-Clock's
pinned zones, readable labels, fallback list, offset sorting, and deduplication;
the labels use the selected conversion instant rather than today's offset.
`Intl.DateTimeFormat` supplies browser-native timezone rules and offsets; the
tool does not use fixed-offset tables, external APIs, location access, or
network requests. Source times are resolved by
round-tripping candidate instants through the selected zone, allowing DST gaps
to be rejected and ambiguous fall-back times to offer an explicit earlier or
later choice. Swap preserves the represented instant rather than merely
exchanging zone labels. Results are limited by the browser and operating
system's installed IANA timezone database.

---

## 🕒 FocusLine Overview
**FocusLine** ties your focus blocks to the real passage of time — combining Pomodoro cycles and note capture.
Privacy-first, backend-free, and client-side.

FocusLine uses the same independent deadline-checking approach as Timer.
Completed work is credited once, using its scheduled completion time for daily
totals. With Auto-advance off, **Start next** advances and starts the next phase.
With Auto-advance on, the next phase is prepared and remains paused until Start;
delayed callbacks never create unattended work cycles. Pausing and duration
changes preserve progress. Reload starts a paused Work block. Timer settings
save on control changes, including the Auto-advance and Chime checkboxes.

---

## 🌍 Multi-Clock Overview
View multiple timezones at a glance with synchronized linear progress bars.

Clock times are read directly in each selected zone, so the computer's own
daylight-saving transitions cannot reinterpret them. Card offsets refresh with
each clock tick. Dropdown labels and offset ordering are checked once per minute
and immediately when you return to the page, preserving the selected zone,
labels, clock order, and saved clock-list format. The rail remains a nominal
24-hour wall-clock scale, so it jumps forward/back with the zone's DST change.

---

## 🎨 Theme Editor Overview
The **Clock Colors / Preset Themes** page provides twelve preset themes,
custom colors, glow, label offset, JSON import/export, and a top-oriented
clock-first view with all controls behind a settings gear. Its statistics row
also shows the ordinal Julian YYYY-DDD date.

---

## 🗺️ Project Structure
- `index.html` — Main 24-Hour Linear Clock and tool hub
- `clock.html` — Minimal Clock
- `task-planner-lc.html` — Task Planner Linear Clock
- `multi-clock.html` — Multi-Clock
- `clock_presets.html` — Clock Colors / Preset Themes
- `focus.html` — FocusLine
- `stopwatch.html` — Stopwatch
- `timer.html` — Timer
- `time-calculator.html` — Time Calculator
- `date-calculator.html` — Date Calculator
- `time-zone-converter.html` — Time Zone Converter
- `dashboard.html` — Dashboard
- `todo.html` — To Do Lists
- `about.html` — Suite overview and license
- `lcl.css` — Shared design tokens and reusable UI foundations
- `lcl-time.js` — Pure shared clock-formatting utilities
- `almanac.html` - Annual Almanac for 2007-2100. Share a year with `?year=2027`. Choose from 14 city presets for local daylight times without location permission. Coordinates, city and frost preferences stay in localStorage under `lcl-almanac-location`, `lcl-almanac-city` and `lcl-almanac-garden`. NASA eclipse coverage spans 2007-2100. Daylight compares average daily light for each month on a 0-24 hour scale, highlights the current month and shows the longest and shortest days. It also includes three twilight levels and photographic golden hour. Use my location requests a single browser reading, rounds to two decimals and uses the same local settings as manual entry.
- `moon-phases.html` — Yearly lunar calendar, accessed by homepage icon and About card
- `almanac-frost.js` - Local NOAA 1991-2020 station data for all 50 states. In Garden planner, search by state, station name or ID. Nearby uses the existing Daylight coordinates to list up to ten stations within 100 miles. Choose a station or enter custom dates, then select Plan. Station dates use the 36 F median and can span New Year. Custom dates must be in the same year. See PROVENANCE.md for coverage and limitations.
- `lcl-moon.js` — Pure lunar phase estimates and shared SVG-path geometry
- `lcl-duration.js` — BigInt-backed duration units, calculation, precision metadata, and formatting utilities
- `lcl-date.js` — Pure timezone-safe Gregorian date-only calculation and formatting utilities
- `lcl-timezone.js` — Pure Intl-backed IANA timezone resolution and conversion utilities
- `lcl-timezone-select.js` — Shared pinned, labelled, offset-sorted timezone selector data
- `todo.css` / `todo.js` — To Do Lists page assets
- `site.webmanifest` — Browser application metadata
- `sitemap.xml` — Public-page sitemap
- `robots.txt` — Minimal crawler policy and production sitemap location
- `tests/time-utils.test.js` — Shared time-formatting regression test
- `tests/moon-utils.test.js` — Independent lunar fixtures, continuity, validation, and icon geometry
- `tests/moon-calendar.test.js` — In-memory calendar controller checks for years, leap days, keyboard focus, and date rollover
- `tests/dashboard-safety.test.js` — Dashboard literal rendering, URL/layout validation, editing, and import/storage boundaries
- `tests/todo-dates.test.js` — To Do creation/editing and repeated backup date preservation across five time zones
- `tests/timer-focus.test.js` — Full-controller fake-clock regression checks for deadlines, completion, pause/reload, duration validation, and settings writes
- `tests/multi-clock.test.js` — Host-independent zone rendering, DST offset refresh, dropdown selection/order, and saved-list compatibility
- `tests/clock-presets-format.test.js` — Clock Colors 12/24-hour toggle, readout/rail labels, persistence, unchanged time calculations, preset availability, and retired-theme import fallback
- `tests/duration-utils.test.js` — Duration calculation and validation regression test
- `tests/date-utils.test.js` — Gregorian date arithmetic, weekday, pattern, and validation regression test
- `tests/timezone-utils.test.js` — IANA conversion, offset, DST transition, and Swap regression test
- `tests/timezone-select-utils.test.js` — Shared timezone list, pinned group, label, and sorting regression test
- `tests/site-audit.test.js` — Sitemap-driven public HTML publishing-contract audit
- `tests/docs-audit.test.js` — Documentation architecture and stale-claim audit
- `agents.md` — Repository agent rules
- `ARCHITECTURE.md` — System architecture
- `COMPONENTS.md` — Component patterns
- `UI_RULES.md` — UI rules and design direction

---

## Project Memory

- [Contributors and collaboration](!CONTRIBUTORS.md)
- [Agent operating rules](agents.md)
- [Architecture](ARCHITECTURE.md)
- [Components](COMPONENTS.md)
- [UI rules](UI_RULES.md)
- [Changelog](CHANGELOG.md)
- [Roadmap](ROADMAP.md)
- [Verification results and procedures](VERIFICATION.md)
- [Provenance and licensing](PROVENANCE.md)

## 🧪 Testing

Run the dependency-free Node checks directly:

```text
node tests/time-utils.test.js
node tests/moon-utils.test.js
node tests/moon-calendar.test.js
node tests/almanac.test.js
node tests/dashboard-safety.test.js
node tests/todo-dates.test.js
node tests/timer-focus.test.js
node tests/multi-clock.test.js
node tests/clock-presets-format.test.js
node tests/duration-utils.test.js
node tests/date-utils.test.js
node tests/timezone-utils.test.js
node tests/timezone-select-utils.test.js
node tests/site-audit.test.js
node tests/docs-audit.test.js
```

The time utility tests protect shared clock formatting behavior, and the
duration utility tests protect interval, elapsed-time, time-shift, fixed and
Average Gregorian conversion, formatting, precision, and validation behavior.
The date utility tests protect timezone-safe date-only parsing, Gregorian leap
rules, calendar shifts, date differences, weekdays, recurrence patterns, and
invalid-input handling. The timezone utility tests protect dated IANA offsets,
date boundaries, fractional-hour zones, DST gap and overlap detection, and
instant-preserving Swap behavior. The selector utility tests protect the shared
supported list, pinned group, readable labels, offset sorting, deduplication,
and winter/summer label changes used by Multi-Clock and the converter. The site
audit protects public HTML publishing contracts: unique metadata, headings,
navigation, copyright, sitemap and robots coverage, exact hub discovery, local
links and assets, and shared script ordering. The documentation audit protects
documented architecture, file coverage, naming, and known stale claims.

---

## 📬 Contact
📧 **jm5k_dev@pm.me**

---

## ⚖️ License
© 2025–2026 jm5k — Released under the [MIT License](https://linearclocklab.com/LICENSE).
Minimal time, maximum clarity.
[https://linearclocklab.com/](https://linearclocklab.com/)
