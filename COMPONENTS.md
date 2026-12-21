# COMPONENTS.md — Linear Clock Lab

This document describes all reusable components in Linear Clock Lab (LCL).  
Components are defined by shared structure, shared design tokens, and shared interaction patterns—not by external libraries or JavaScript classes.

All components:

- Use dark-only token-based theming
- Follow minimalistic neon-accent styling
- Are written in pure HTML/CSS
- Use `lcl.css` for stable tokens and genuinely shared components, with page-specific layout kept inline
- Must remain consistent across all tools

LCL is desktop-first: desktop layouts and testing are the primary component
target. Do not perform mobile-specific redesigns unless requested; retain
existing flexible CSS while avoiding catastrophic overflow or unusable clipping.
Keyboard accessibility, visible focus, readable contrast, and semantic markup
remain required.

Each component described here includes:

- Purpose
- Structure
- Token requirements
- Styling rules
- Behavioral rules
- Example markup

---

# 1. Wrapper Components

## 1.1 `.wrap` (Universal Page Container)

Purpose:  
Centers content, controls max width, and provides consistent padding across tools.

Structure:

<div class="wrap">
<!-- Page content -->
</div>

Rules:

- Width uses min(): min(1000px, 92vw)
- Padding around 1.2rem
- Used primarily by clock views but can be adopted by any tool
- Must not introduce vertical borders or large shadows

---

# 2. Grid & Card Components

## 2.1 `.grid` (Responsive Auto-Fit Grid)

Purpose:  
Used by the index.html hub. Dashboard uses its own purpose-driven tile workspace.

Structure:

<div class="grid">
<a class="card" href="multi-clock.html">...</a>
<a class="card" href="clock_presets.html">...</a>
...
</div>

Rules:

- `max-width: 980px`
- `repeat(auto-fit, minmax(230px, 1fr))`
- 16px gap
- Four columns at the established desktop width, producing three rows for the
  current twelve cards
- Desktop-first layouts are the primary target; retain existing flexible CSS and
  avoid catastrophic horizontal overflow or unusable clipping.

## 2.2 `.card` (Feature Tile)

Purpose:  
Full-card tool link used by the index hub. Dashboard uses its separate `.tile`
workspace; page-local result and content cards are not assumed to share this
hub component.

Structure:

<a class="card" href="tool.html">
<div class="title">Tool</div>
<div class="desc">Concise description.</div>
</a>

Token Requirements:

- --bg, --fg, --accent, --glow

Styling Rules:

- Background ~ #0a0a0a
- 1px border using var(--accent) or low-opacity border
- Cards and panels may use approximately 10–16px radii when that preserves the
  existing page identity.
- Hover: accent glow only; no size or layout changes
- Click targets must be full-card when linked

---

# 3. Navigation Components

## 3.1 Hub Navigation (index.html only)

Purpose:  
Top-level directory of tools.

Structure:

<div class="grid" aria-label="Linear Clock Lab Links">
<a class="card" href="multi-clock.html">...</a>
...
</div>

Rules:

- Listing only appears in index.html
- Must not appear on tool pages
- The current hub contains twelve unique cards in the documented source order
- Accent border/glow treatment on hover without layout movement

## 3.2 Back Navigation (`.lcl-back-link`)

Purpose:  
Every public non-index page returns to the hub through one simple and
predictable dedicated control.

Structure:

<nav class="lcl-back-nav" aria-label="Return">
<a
  href="/"
  class="lcl-back-link"
  aria-label="Back to Linear Clock Lab"
  title="Back to Linear Clock Lab"
>&larr;</a>
</nav>

Rules:

- Home navigation uses the suite's icon-only back arrow
- Every public non-index page has exactly one dedicated return control
- Compact back arrows follow the established 38px by 38px control pattern
- `.lcl-back-link` owns anchor sizing, border, hover, and focus presentation
- Navigation containers own page-specific placement and spacing
- Icon-only controls require an `aria-label`, matching `title`, visible
  `:focus-visible` state, and an adequate click target
- Remove redundant visible labels only when the action remains unmistakable
- Keep visible text labels for ambiguous, destructive, or data-changing actions
- Do not pursue minimalism at the expense of clarity
- No multi-link rows

## 3.3 Visible Copyright Footer

Purpose:
Keep suite ownership consistent and available without JavaScript.

Rules:

- Every sitemap-listed public page visibly contains `© 2025–2026 jm5k`
- Preserve each page's existing footer structure, styling, placement, and any
  functional footer content
- Keep the copyright text static in HTML rather than generating it with JavaScript

---

# 4. Clock Components

## 4.1 Time Rails

Purpose:  
Render the time axis of the 24h linear clock and multi-zone clocks.

Structure:

<div class="rail">
<div class="ticks">
<span></span>
<span></span>
</div>
<div id="marker"></div>
</div>

Token Requirements:

- --line
- --accent
- --glow

Styling Rules:

- Ticks are absolutely positioned percentage-based spans
- Marker uses accent glow
- Work bands use tokens for color and shine
- Subtle gradients allowed (using color-mix)

## 4.2 Tick Marks

Purpose:  
Represent hours, half-hours, or quarter-hours.

Rules:

- Small width (1–2px max)
- Low opacity fg or muted color
- Percent-based left positioning
- May glow lightly under accent conditions

## 4.3 Marker / Now-Line

Purpose:  
Shows current time.

Structure:

<div id="marker" class="lcl-now-marker"></div>

Rules:

- Accent color
- Vertical or horizontal line depending on orientation
- Small neon glow permitted
- Movement handled by JS updating style.left or style.top
- Shared CSS owns only the accent color and glow; page CSS owns dimensions and orientation

## 4.4 Shared Clock Text States

The main and minimal clocks share narrowly scoped text-state classes:

- `.lcl-julian-date` for the muted ordinal `YYYY-DDD` line
- `.lcl-day-stats` for elapsed-day and remaining-time text
- `.lcl-workhour` for yellow work-hour labels

These classes own only stable presentation shared by both pages. Rail geometry, label layout, and orientation remain page-specific.

## 4.5 Time-Format Switch

Structure:

<label class="lcl-time-switch">
<input type="checkbox">
<span class="lcl-switch-track"></span>
<span class="lcl-switch-label">24-hour</span>
</label>

Rules:

- The native checkbox remains the keyboard- and pointer-operable control.
- Shared CSS owns the track, thumb, label, and checked-state appearance.
- Page controllers own preference storage and change handling.

---

# 5. Tool Components (Timers, Stopwatch, FocusLine)

## 5.1 Button Components

Purpose:

- Controls for starting/stopping/resetting timers and mode toggles.

Structure:
<button class="btn">Start</button>

Rules:

- Shared and theme-sensitive colors use tokens; deliberate page-specific colors
  may remain local when they are not reusable.
- Border: 1px solid var(--accent) or a muted tone
- Hover: accent glow or underline
- Font: monospace or system-ui depending on tool
- No heavy shadows
- Compact controls generally use 6–10px radii; pill controls may use 999px.
- A restrained filled-accent primary action is allowed when a page already uses
  that pattern, such as FocusLine.

## 5.2 Range Input Components

Purpose:

- Adjust durations or user settings (FocusLine, dashboard, presets).

Structure:
<input type="range">

Rules:

- Must use accent-color: var(--accent)
- Dark track
- Clear thumb visibility

## 5.3 Timer/Stopwatch Display Components

Purpose:

- Large numeric time outputs.

Structure:

<div class="timer-display">00:00:00</div>

Rules:

- Monospace font
- High contrast
- Centered layout
- No transparency effects
- No animations unless explicitly script-driven

---

# 6. Text & Typography Components

## 6.1 Headers

Purpose:

- Identify feature sections with clarity.

Rules:

- Use h1, h2, h3 appropriately
- Fonts must match page’s existing family
- No uppercase transforms unless used consistently

## 6.2 Notes / Spacer Text

Used for:

- Small hints
- Settings descriptions
- Status text

Rules:

- Must use var(--muted)
- Must not exceed 0.9–1rem
- No italics unless extremely subtle

---

# 7. Feedback & Glow Components

## 7.1 Neon Accent Hover States

Purpose:

- Provide user feedback using subtle but noticeable glow.

Structure Example:
.card:hover {
box-shadow: 0 0 10px var(--glow);
}

Rules:

- Default glow is restrained and must not reduce readability or shift layout.
- Theme-sensitive glows use their established tokens where available.
- Intentional multi-layer glows are allowed for themed rails, markers, Timer,
  and Stopwatch effects.

## 7.2 Active State Indicators

Purpose:

- Display active modes (e.g., 12h/24h, preset selected)

Rules:

- Use bold text or accent underline
- Do not shift layout
- Glow allowed but subtle

---

# 8. Input & Form Components

## 8.1 Text Input Fields

Structure:
<input type="text" class="input">

Rules:

- Dark background (#111)
- Border: 1px solid rgba(255,255,255,0.15)
- Focus ring: accent-based
- Padding tight (0.4–0.6rem)

## 8.2 Select Dropdowns

Rules:

- Use system-ui font
- Rounded corners: small
- Accent hover or focus

---

# 9. Decorative Components

## 9.1 Hairline Dividers

Structure:

<hr aria-hidden="true">

Rules:

- Low opacity
- Thin (1px)
- Muted color token
- No label text or patterns

## 9.2 Spacer Blocks

Structure:

<div style="height:1.2rem;"></div>

Rules:

- Should be minimal
- Page-specific, not componentized globally

---

# 10. Accessibility Components

## 10.1 Screen Reader Labels

Purpose:

- Provide accessible names for buttons, inputs, and toggles.

Structure:
<button aria-label="Start the timer">▶</button>

Rules:

- `aria-label` and a matching `title` are required on icon-only elements
- Icon-only controls require a visible `:focus-visible` state and an adequate
  click target
- Remove visible labels only when the action remains unmistakable
- Keep visible text labels for ambiguous, destructive, or data-changing actions
- Do not pursue minimalism at the expense of clarity
- Decorative elements must use aria-hidden="true"

---

# 11. Page-Specific Components

## 11.1 Preset Theme Blocks (clock_presets.html)

Purpose:

- Switch themes using `<html data-theme>` while keeping the clock-first view
  compact.

Structure:

<html data-theme="blue">
<!-- Token overrides declared in <style> -->
</html>

Rules:

- Token sets must be full and consistent
- No light-mode semantics
- The top-oriented view keeps the current time, rail, labels, and statistics
  visible; the ordinal Julian YYYY-DDD date is part of the statistics row.
- All preset, display, theme-data, and custom-color controls live in
  `<details id="themePanel">` behind a compact gear summary.
- The gear and `.lcl-back-link` share a centered utility row.
- Data-changing actions retain visible text labels.

## 11.2 Dashboard Tiles

Structure:

<div class="tile">
<h3>Metric</h3>
<p>Value</p>
</div>

Rules:

- Uses an asymmetric, purpose-driven workspace that may share `.card` DNA
- No additional shadows beyond glow

## 11.3 Time Calculator Modes

Purpose:

- Keep four practical calculators in one compact page without presenting four
  full forms at once.

Rules:

- Use one keyboard-accessible `tablist` with one visible `tabpanel`.
- Selected mode controls use the accent border, restrained glow, and
  `aria-selected`; selection must not shift layout.
- Results use a compact bordered panel with one prominent accent value and
  muted secondary totals.
- Duration selectors are populated from the ordered `LCLDuration.units`
  definition so Intervals, Add/Subtract, and Convert stay synchronized.
- Months, years, and decades retain the same visual result treatment but add a
  subtle `Average Gregorian duration` note and an approximation symbol.
- Group large exact integer results; use scientific notation only for genuinely
  extreme magnitudes, and preserve readable subsecond output.
- Each mode updates immediately and has a visible Reset action.
- DOM and tab behavior remain page-local; deterministic calculations use the
  pure `LCLDuration` API.

## 11.4 Date Calculator Modes

Purpose:

- Keep exact Gregorian calendar operations separate from duration conversion
  while matching the Time Calculator's compact tab and result-card pattern.

Rules:

- Use one five-item keyboard-accessible `tablist` with one visible `tabpanel`.
- Native date inputs serve ordinary date selection; structured year/month/day
  controls support broad-range weekday and pattern lookup.
- Results use the established prominent accent value and muted secondary facts.
- Month and year shifts visibly report whether the original day was retained or
  clamped to the destination month's last valid day.
- Invalid fifth-weekday patterns show `No matching date` as a valid result, not
  as a malformed-input error.
- DOM behavior remains page-local; all calendar calculations use the pure
  `LCLDate` API and date-only records.

## 11.5 Time Zone Converter

Purpose:

- Convert a dated wall-clock value between real IANA zones without expanding
  the page into a world-clock dashboard.

Rules:

- Use a two-column desktop-first form for date/time and native From/To zone
  dropdowns, followed by one prominent result card.
- Build both dropdowns from `LCLTimeZoneSelect.getZoneGroups()`, using the same
  pinned and offset-sorted groups as Multi-Clock. Readable labels retain IANA
  identifiers as option values.
- Multi-Clock uses the current instant for offsets; Time Zone Converter uses
  the represented conversion instant and preserves both selected values when
  rebuilding date-aware option labels.
- Show source and destination short zone names with UTC offsets plus the
  previous, same, or next calendar-day relationship.
- Reject nonexistent DST wall times. Ambiguous times expose a compact required
  earlier/later occurrence selector before displaying a result.
- Swap must preserve the current instant, rewrite the new source date/time, and
  retain the correct occurrence if the new source wall time is ambiguous.
- Reuse the existing `use24h` preference for result time formatting. Inputs are
  session-only and conversion remains entirely local.

## 11.6 Current Page Coverage

The public suite maps its pages to the component patterns above as follows:

- `index.html`: Main 24-Hour Linear Clock plus the twelve-card home hub.
- `clock.html`: Minimal Clock rail, display switch, and compact settings panel.
- `task-planner-lc.html`: Editable colored schedule zones and template controls.
- `multi-clock.html`: Reorderable clock cards with the shared timezone selector
  and numeric LCLTimeZone zone fields. Card offsets update each tick; dropdown
  offsets/order refresh by minute and on return without replacing unchanged
  options or recreating clock cards. Current selection is preserved.
- `clock_presets.html`: Clock Colors rail and preset/custom theme controls,
  including a settings-panel 12/24-hour switch for readout and rail labels.
  Reuses the shared use24h storage preference and LCLTime formatting API.
- `focus.html`: FocusLine deadline timer, once-only completion/history, settings,
  local clock, and note cards. Completed manual phases offer Start next; settings
  save on changes rather than display ticks.
- `timer.html`: Reorderable countdown rows with independent deadline checks,
  lifecycle catch-up, inline whole-duration validation, and paused reloads.
- `stopwatch.html`: Existing reorderable line-based elapsed-time rows.
- `time-calculator.html`: Four duration-calculation mode panels followed by a
  static guide, three worked examples, and native expandable question/answer items.
- `date-calculator.html`: Five exact-calendar mode panels, followed by a static
  usage guide, three worked examples, and native expandable question/answer items.
- `time-zone-converter.html`: Dated From/To timezone form and result card.
- `dashboard.html`: Movable/resizable tile workspace with plain-text tile titles
  and shared inline validation for saved/imported layouts, Add, and Edit.
  Relative/HTTP(S) URLs remain supported; executable URL schemes are rejected.
- `todo.html`: Work, Home, and Event planner boards. Loads lcl-date.js before
  todo.js for date-only due-date validation and stable JSON backup round trips.
- `about.html`: Concise feature status, support, and license sections.

## Annual Almanac

- index.html adds a calendar icon next to the moon in the date row.
- almanac.html uses a month rail, native year and date controls, event disclosures,
  local daylight, a monthly bar chart of daily averages, twilight and golden hour estimates, optional one-time browser location and a frost planner. The inline controller reads
  LCLMoon after lcl-moon.js loads. The Garden planner filters almanac-frost.js
  by state, name or station ID. Nearby uses the Daylight coordinates without
  a second permission request. The existing garden preference stores two
  month-day values and a station ID or an empty string for manual dates. Only the homepage links to the almanac.

## 11.7 Moon Phases Components

- index.html: current-moon icon beside the Julian date, with a named link to
  moon-phases.html; no additional hub card.
- moon-phases.html: daily 12-month table, year controls, today marker, eight-phase
  legend, detail panel, and roving keyboard focus. Default year is current;
  supported years are 1900-2100. Nonexistent dates remain empty.
- about.html: one approved Moon Phases discovery card, an exception to the usual
  hub-only link policy.
- clock.html: matching 2.4rem time readout and clickable current moon beside
  its Julian date, above both horizontal and vertical rail layouts.
- lcl-moon.js: pure LCLMoon estimate and SVG-path API shared by Home, Minimal
  Clock, Clock Colors, and the calendar.
- clock_presets.html: current-moon icon/calendar link beside the Julian date
  in the statistics row, refreshed once per minute within its existing tick.
- lcl.css: .lcl-moon-icon, .lcl-moon-disc, and .lcl-moon-light presentation;
  calendar layouts remain page-specific.

## 11.8 LocalStorage Compatibility

- Existing production LocalStorage keys are compatibility contracts and must
  remain unchanged.
- New keys should use a clear page or tool namespace; established `lcl-...`,
  `focusline:...`, and documented legacy styles remain valid.
- Do not force migrations of existing user data. Temporary session-only state
  does not need LocalStorage.

---

# 12. Component Development Principles

All new components must:

1. Use existing tokens or extend them with consistent naming.
2. Use dark backgrounds and neon accents.
3. Avoid external or remote CSS/JS dependencies; repository-local shared foundations are allowed.
4. Fit into wrapper/grid/card systems already used.
5. Follow monospace or system-ui fonts as determined by the page.
6. Maintain predictable hover/active behavior.
7. Fit into the hub-and-spoke navigation model.
8. Include accessibility attributes as required.
9. Keep page-specific layout and controllers inline; extract only stable components or pure utilities used by multiple pages.
10. Work on Chrome, Edge, Firefox, and Safari without patches.
11. Keep shared APIs narrow and dependency-free; never create a monolithic controller.
12. Migrate pages in small, testable phases rather than changing the whole suite for consistency.

---

# 13. Summary

LCL components are intentionally small, minimal, and token-driven.  
Every piece of UI in the suite follows consistent dark-only patterns, accent behaviors, typography stacks, and spacing logic.

This document defines the reusable building blocks that make Linear Clock Lab feel cohesive and reliable across all tools.  
Future work should always reference these components to maintain consistency and prevent UI drift.
