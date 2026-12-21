## Unreleased

Date: 2026-12-21
Short Title: Make Elapsed Time the Default
Summary:
The Time Calculator opens on Elapsed Time and lets users set either endpoint to the current local minute.

Technical details:
- Reordered HTML tabs and keyboard modes, updated the guide and selected panel, and added two individually labeled Now buttons.
- Inline CSS pairs each input with its button. Inline JavaScript calls updateBetween after a one-time local clock reading.
- No changes to tokens, dark mode, navigation, metadata, storage or shared calculations.

Files touched:
- time-calculator.html (markup, inline CSS and controller)
- CHANGELOG.md

Testing notes:
- Time and duration suites and site audit passed. A Node controller simulation checked both buttons, overnight duration, reset and arrow-key navigation.
- Local browser preview unavailable. Check desktop layout, focus and labels in Chrome, Edge, Firefox and Safari, including narrower windows.

Risks and edge cases:
- Now uses device time at minute precision. An earlier end still means the following day.

---

Date: 2026-12-21
Short Title: Add Nationwide Frost Station Lookup
Summary:

Expanded the Almanac Garden planner to all 50 states with a local NOAA
station database. Users can search by state, name or ID, list nearby stations
from Daylight coordinates, or continue entering custom dates.

LCL Technical Details:

- almanac-frost.js contains 7,247 NOAA 1991-2020 station records. The 36 F
  medians supply 6,692 date pairs. The remaining records retain risk flags.
- almanac.html adds labeled station controls, a live status, station elevation,
  local distance sorting and flexible form styling for narrow windows.
- The inline planner handles 90 cross-year station seasons and preserves
  legacy dates, custom entry and the lcl-almanac-garden storage format.
- No changes to design tokens, theme, navigation, metadata or permissions.

Files Touched:

- almanac.html (markup, inline styles and controller)
- almanac-frost.js
- tests/almanac.test.js
- README.md
- COMPONENTS.md
- PROVENANCE.md
- CHANGELOG.md

Testing Notes:

- Compared all records with NOAA's source archive. All 15 Node suites passed.
- Chromium, Firefox and WebKit passed state, search, nearby, Tampa rollover,
  unavailable dates, custom entry, legacy reload, clearing and overflow checks
  at desktop and narrow widths down to 320 pixels.
- Manual follow-up in Chrome, Edge and Safari includes keyboard navigation,
  screen reader announcements and native select behavior for long names.

Risks & Edge Cases:

- Historical frost risk varies by elevation and microclimate. 475 stations
  have year-round risk and 80 have insufficient observations. No dates are
  invented for either group. Custom dates must be in the same calendar year.

---

## Unreleased

Date: 2026-12-21
Short Title: Compare Monthly Daylight Averages
Summary:

Added a twelve-month graph to the Almanac Daylight card. Each bar shows
average daylight per day so months of different lengths can be compared.

LCL Technical Details:

- almanac.html adds a labeled figure with accessible monthly values,
  hover titles, current-month emphasis and highlighted annual extreme dates.
- Page-local CSS uses existing dark tokens and --daylight for bar height.
  A fixed 0-24 hour scale and six-column narrow layout preserve comparisons.
- annualDaylight reuses the annual extrema scan. showDaylightChart displays
  rounded averages and clearDaylightResults removes stale results.
- No changes to solar formulas, storage keys, navigation or metadata.

Files Touched:

- almanac.html (markup, styles and controller)
- tests/almanac.test.js
- README.md
- COMPONENTS.md
- CHANGELOG.md

Testing Notes:

- All 15 Node suites passed, including leap years, polar months, hemisphere
  comparisons, equatorial averages and first tied extrema.
- Chromium, WebKit and Firefox passed 320-1280px checks, city, year,
  simulated location, manual and Forget location interactions.
- Manual follow-up in Chrome, Edge and Safari includes keyboard navigation,
  saved-location reload and screen reader pronunciation of monthly values.

Risks & Edge Cases:

- Averages inherit existing horizon assumptions. Polar night has no bar
  height and retains a numeric value. Only the current year marks a month.

---

## Unreleased

Date: 2026-12-21
Short Title: Clear Daylight Location Labels
Summary:

Removed the device zone and example coordinates from the empty Daylight
card. Presets show their zone. Manual and detected results show Device time.

LCL Technical Details:

- almanac.html uses a blank city option and empty coordinate fields.
  clearDaylightResults clears the zone, results and twilight details.
  Forget location also collapses twilight. Field labels remain accessible.
- No changes to calculations, storage keys, CSS, tokens, layout rules,
  dark theme, navigation or metadata.

Files Touched:

- almanac.html
- CHANGELOG.md

Testing Notes:

- All 15 Node suites passed. Chromium, Firefox and WebKit verified initial
  blank fields, Sydney persistence, simulated location, keyboard clearing
  and reload with an America/New_York device zone.
- Manual follow-up in Chrome, Edge and Safari includes screen reader
  announcements for the blank city selection.

Risks & Edge Cases:

- Device time can differ from the local time at manually entered coordinates.

---

## Unreleased

Date: 2026-12-21
Short Title: Compact Daylight Controls and Results
Summary:

Shortened the Daylight card and replaced its three text buttons with
owner-requested icons and hover descriptions to fit narrower windows.

LCL Technical Details:

- almanac.html adds inline SVG icons with matching titles and accessible
  names. Existing focus styles and keyboard actions remain in place.
- Page-local grid and container queries keep the actions grouped. Moved
  the zone beside the heading and storage details into the sources panel.
- The controller groups daylight results and omits the redundant success
  message. No changes to calculations, storage, tokens, navigation, metadata
  or dark theme.

Files Touched:

- almanac.html
- CHANGELOG.md

Testing Notes:

- Chromium, Firefox and WebKit checks cover widths from 320 to 1280 pixels,
  icon titles and keyboard actions with simulated location data.
- Manual follow-up in Chrome, Edge and Safari includes screen reader output
  and native hover timing.

Risks & Edge Cases:

- Touch devices may omit native hover descriptions. Narrow layouts use
  additional rows to keep fields and buttons accessible.

---

## Unreleased

Date: 2026-12-21
Short Title: Add Daylight City Presets
Summary:

Added 14 city presets so visitors can calculate daylight without granting
location access. City results use the selected city's local time.

LCL Technical Details:

- Added a labeled City selector and time zone readout. Grouped the buttons
  and narrowed coordinate fields with page-local CSS for flexible wrapping.
- The inline controller uses local coordinates and Intl time zones for
  daylight, twilight, golden hour and adjacent-day labels. Manual entry and
  detection use the device zone. Forget location also clears lcl-almanac-city.
- Preserved existing keys, navigation, metadata, tokens and dark theme.

Files Touched:

- almanac.html
- tests/almanac.test.js
- README.md
- CHANGELOG.md

Testing Notes:

- Added tests for preset daylight, seasonal offsets and midnight rollover.
- Chromium, Firefox and WebKit passed desktop preset checks with no location
  requests, reload, manual edits, late response handling, clearing and a
  390px overflow check. Manual follow-up in Chrome, Edge and Safari includes
  keyboard and screen reader checks of the native selector.

Risks & Edge Cases:

- City centers are approximate. Time zone rules depend on browser data.
  Monthly moon and season dates continue to use the device zone.

---

## Unreleased

Date: 2026-12-21
Short Title: Explain VPN Location Estimates
Summary:

Updated the Daylight hint to explain possible VPN gateway coordinates and
how to correct them manually.

LCL Technical Details:

- Changed HTML copy only. Preserved the accessible description, scripts,
  storage, navigation, metadata, CSS, layout, tokens and dark theme.

Files Touched:

- almanac.html
- CHANGELOG.md

Testing Notes:

- Site, Almanac, lunar and time checks passed. Desktop Chromium confirmed
  hint visibility and the button's aria-describedby reference.
- Manual follow-up in Chrome, Firefox, Edge and Safari: check screen reader
  output when tabbing to Use my location.

Risks & Edge Cases:

- Location sources vary by browser and device. A VPN may have no effect.

---

## Unreleased

Date: 2026-12-21
Short Title: Clarify Forget Location Button
Summary:

Renamed the Almanac Daylight button to Forget location and clarified which
settings each button removes. The Garden planner retains Clear.

LCL Technical Details:

- Updated visible HTML text and the accessible button name. No changes to
  scripts, storage, CSS, tokens, layout, theme, metadata or navigation.

Files Touched:

- almanac.html
- CHANGELOG.md

Testing Notes:

- Site, Almanac, lunar and time checks passed. Desktop Chromium confirmed
  saved coordinates disappear after reload while garden settings persist.
- Manual follow-up in Chrome, Edge, Firefox and Safari: check keyboard focus
  and screen reader announcement of the longer label.

Risks & Edge Cases:

- Forget location removes stored coordinates. Browser permission is unchanged.

---

## Unreleased

Date: 2026-12-21
Short Title: Move Daylight Above Monthly Calendar
Summary:

Moved Daylight directly below the Almanac overview cards so visitors can
find location and sunrise controls before the monthly calendar.

LCL Technical Details:

- Reordered existing HTML sections. Keyboard and reading order follow the
  new placement. Styles, tokens, scripts, settings, navigation, metadata,
  responsive rules and dark theme are unchanged.

Files Touched:

- almanac.html
- CHANGELOG.md

Testing Notes:

- Chromium, Firefox and WebKit passed desktop checks for section order,
  simulated location requests, saved coordinates, clearing and month focus.
- Almanac, site, lunar utility, moon calendar, time and docs checks passed.
- Manual follow-up in Chrome, Edge and Safari: tab through Daylight to the
  calendar filter and check screen reader heading order.

Risks & Edge Cases:

- The month rail now jumps past Daylight when opening a month.

---

## Unreleased

Date: 2026-12-21
Short Title: Expand Almanac Astronomy and Location Options
Summary:

Added optional browser location for daylight calculations, twilight and golden
hour estimates, and NASA eclipse dates across all 94 supported years.

LCL Technical Details:

- almanac.html adds a labeled one-time location button, permission status,
  manual fallback and a native twilight disclosure. Existing form styles,
  tokens, dark theme, navigation, layout and metadata remain unchanged.
- The inline controller rounds detected coordinates to two decimals before
  reusing lcl-almanac-location. Manual edits and Clear discard pending results.
- The daylight helper accepts solar altitudes for three twilight levels and
  golden hour. The Sky filter includes 212 solar and 214 lunar eclipses from
  Fred Espenak's NASA GSFC decade catalogs for 2007-2100.

Files Touched:

- almanac.html (HTML and inline JavaScript)
- tests/almanac.test.js
- README.md
- COMPONENTS.md
- CHANGELOG.md

Testing Notes:

- Node coverage includes eclipse counts, date fixtures and twilight ordering.
- Headless Chromium, Firefox and WebKit passed at 1280 and 390 pixels with
  simulated permission denial, timeout, success, rounding, clear and late
  responses. Manual follow-up includes native prompts and screen reader
  announcements in Chrome, Edge and Safari.

Risks & Edge Cases:

- Location depends on browser permissions and a secure context. The device
  time zone still applies. Polar dates may lack complete light windows.
  Eclipse dates describe global events without local visibility predictions.

---

## Unreleased

Date: 2026-12-21
Short Title: Add Annual Almanac and Garden Planner
Summary:

Added the Annual Almanac in three phases covering calendar events, local
daylight and frost-based garden planning. The Home date row opens the new
page without changing the twelve tool cards.

LCL Technical Details:

- index.html adds a named calendar icon with existing focus styling. The new
  page has a single home arrow, canonical metadata and a sitemap entry.
- almanac.html uses local --panel and --wash tokens, dark shared colors,
  flexible cards, a month rail, keyboard controls and live result regions.
- Inline calendar, daylight and gardenDates functions compute annual data
  locally with LCLMoon, station normals and a 2021-2030 eclipse table.
  Optional coordinates and garden settings use separate localStorage keys.
- Updated the page inventory and added annual regression checks.

Files Touched:

- almanac.html (markup, styles and controller)
- index.html (markup and styles)
- sitemap.xml
- README.md
- COMPONENTS.md
- tests/almanac.test.js
- CHANGELOG.md

Testing Notes:

- All 15 Node suites passed, including every supported year from 2007 to 2100.
- Headless Chromium, Firefox and WebKit passed Home navigation, query year,
  leap year, month focus, filter, station, hemisphere, solar and clear checks
  at 1280 and 390 pixels. Chromium also passed reload and year boundary checks.
- Manual follow-up: verify native date pickers in Chrome, Edge and Safari,
  keyboard traversal and screen reader announcements.

Risks & Edge Cases:

- Moon and solar estimates can shift near midnight or polar boundaries.
  Times use the device zone. U.S. holiday assumptions may change.
  Garden dates require spring before fall and do not predict weather.

---

## Unreleased

Date: 2026-12-03
Short Title: Explain Time Calculator With Examples
Summary:

Added a compact guide below Time Calculator, matching the Date Calculator
guide. Explains the four modes with three worked examples and expandable
answers about time formats, midnight, and conversion limits.

LCL Technical Details:

- HTML: Added a labeled time-guide section before the footer, three semantic
  example articles, and three native details/summary question-and-answer items.
- CSS: Added page-local guide and flexible example-grid styling using existing
  dark tokens, typography, panel borders, and visible summary focus rings.
- Copy: Covers interval remainders, overnight elapsed time, clock shifts,
  decimal hours, equal clock times, day offsets, daylight-saving limitations,
  and average Gregorian month/year/decade conversions.
- Existing JavaScript, calculation behavior, metadata, navigation, shared
  tokens, storage behavior, and dark-mode enforcement are unchanged.
- Documentation: Updated current capabilities, component inventory, UI
  conventions, approved scope, and verification.

Files Touched:

- time-calculator.html
- README.md
- COMPONENTS.md
- UI_RULES.md
- ROADMAP.md
- VERIFICATION.md
- CHANGELOG.md

Testing Notes:

- PASS: duration-utils, time-utils, site-audit, docs-audit, inline syntax,
  guide placement/content assertions, and eleven example/FAQ assertions.
- NOT RUN: Desktop/browser appearance, narrow-window wrapping, keyboard, and
  screen-reader acceptance. Open each answer and confirm visible focus.
- Existing calculation inputs remain session-only; no storage change.

Risks & Edge Cases:

- Clock-time examples assume 24-hour days without dates or time zones.
  Approximate month/year conversions are explained rather than changed.
- The guide adds page height below the calculator; owner visual review remains.
- No server, commit, push, deployment, or measured search effect.

---

Date: 2026-12-03
Short Title: Preview Subtle Homepage Clock Explanation
Summary:

Added a small explanation below the homepage tool cards for owner review.
One heading and one paragraph explain the linear clock, its readouts, and
how it can serve as a reference for planning the day.

LCL Technical Details:

- HTML: Added a named home-explainer section after the twelve-card hub and
  before the existing motto/footer. No extra links or controls.
- CSS: Added local .home-explainer rules with a 780px maximum width, small
  text, and existing --muted/--fg tokens. No background panel or border.
- Existing header, clock/card layout rules, JavaScript, shared tokens,
  navigation, metadata, accessibility controls, and dark-mode enforcement
  remain unchanged. New text uses semantic heading/section labeling.
- Documentation: Recorded the cautious local-preview scope and pending review.

Files Touched:

- index.html
- README.md
- UI_RULES.md
- ROADMAP.md
- VERIFICATION.md
- CHANGELOG.md

Testing Notes:

- PASS: time-utils, moon-utils, moon-calendar, site-audit, docs-audit,
  inline syntax, and source placement/single-paragraph checks.
- NOT RUN: Browser desktop appearance or narrow-window rendering. Owner should
  check the section's size and spacing below the cards and before the motto.
- No new input, storage, or keyboard interaction; existing controls retained.

Risks & Edge Cases:

- The explanation adds page height below the cards, moving only the following
  motto/footer downward. Visual acceptance is pending.
- No server, commit, push, deployment, or measured search effect.

---

Date: 2026-12-03
Short Title: Explain Date Calculator With Examples
Summary:

Added a compact guide below Date Calculator to explain its modes and help
visitors reproduce useful calculations. Includes three worked examples and
expandable answers about counting rules, month boundaries, and business days.

LCL Technical Details:

- HTML: Added a labeled guide section, semantic example headings, and native
  details/summary answers before the existing footer.
- CSS: Added page-local guide/example styling using existing dark tokens,
  flexible grid wrapping, and visible summary keyboard focus.
- Copy: Explains days until an event, 90-day shifts, leap years, inclusive
  counts, month/year clamping, and calendar versus business days. Documents
  the existing page-open Today reference and overnight reload workaround.
- JavaScript, calculation behavior, shared tokens, navigation, metadata,
  dependencies, and dark-mode enforcement are unchanged.

Files Touched:

- date-calculator.html
- README.md
- COMPONENTS.md
- UI_RULES.md
- ROADMAP.md
- VERIFICATION.md
- CHANGELOG.md

Testing Notes:

- PASS: date-utils, site-audit, docs-audit, inline script syntax, source
  placement, and eight numerical example/FAQ assertions against LCLDate.
- NOT RUN: Browser/desktop appearance, narrow-window wrapping, keyboard, and
  screen-reader acceptance. Open each answer and confirm visible focus.
- No storage changes; existing inputs remain session-only.

Risks & Edge Cases:

- Examples use explicit fixed dates rather than changing daily results.
  Existing F08 overnight reference behavior is documented, not repaired.
- Search performance requires observation after deployment; no ranking or
  traffic gains established. No commit, push, or server operation performed.

---

Date: 2026-12-03
Short Title: Clarify Search Titles And Descriptions
Summary:

Rewrote search titles and descriptions for all 15 public pages to describe
each tool in ordinary language, with consistent Linear Clock Lab branding.
Aligned Open Graph and Twitter previews with the same copy.

LCL Technical Details:

- HTML: Updated title, description, og:title, og:description, twitter:title,
  and twitter:description only. Examples include World Clock, Multiple
  Countdown Timers, and Moon Phase Calendar.
- Titles distinguish the homepage, minimal clock, and customizable clock.
  Descriptions reflect implemented capabilities without unsupported traffic,
  medical, keyword-volume, or ranking claims.
- CSS, JavaScript, design tokens, navigation, canonical URLs, robots settings,
  visible headings, accessibility, layout, and dark-mode enforcement unchanged.
- Documentation: Added metadata conventions, owner-reported Search Console
  status, current local work, validation, and remaining measurement limits.

Files Touched:

- index.html
- clock.html
- task-planner-lc.html
- multi-clock.html
- clock_presets.html
- focus.html
- stopwatch.html
- timer.html
- time-calculator.html
- date-calculator.html
- time-zone-converter.html
- dashboard.html
- todo.html
- about.html
- moon-phases.html
- UI_RULES.md
- ROADMAP.md
- VERIFICATION.md
- CHANGELOG.md

Testing Notes:

- PASS: All 14 automated suites, including site/time/docs/lunar checks.
- PASS: Reviewed metadata-only head differences and matching social copy.
- NOT RUN: Browser/social previews, deployment, recrawl, or traffic measurement.
  User can inspect browser tab titles and social previews after publishing.

Risks & Edge Cases:

- Search engines may choose different titles/snippets. Traffic gains are
  unverified; Search Console data was not inspected.
- No fixed year added to calendar titles; no tracker or dependency added.
- No commit, push, or development server operation performed.

---

Date: 2026-11-21
Short Title: Prepare Approved Clock Update Checkpoint
Summary:

Prepared the owner-authorized commit/push checkpoint for the pending Clock
Colors changes and approved Multi-Clock repair. Recorded full-suite validation
and updated the roadmap checkpoint status.

LCL Technical Details:

- Documentation only in this entry: no additional HTML, CSS, JavaScript,
  tokens, navigation, metadata, accessibility, layout, or dark-mode changes.
- Earlier entries describe each implementation included in the checkpoint.

Files Touched:

- ROADMAP.md
- VERIFICATION.md
- CHANGELOG.md

Testing Notes:

- PASS: All 14 automated suites and whitespace review.
- NOT RUN: New browser/deployment acceptance; earlier limitations remain.

Risks & Edge Cases:

- Push completion must be confirmed from the remote operation; preparation
  does not establish deployment completion.

---

Date: 2026-11-21
Short Title: Add Clock Colors Moon Phase
Summary:

Added a current-moon icon to the right of the Clock Colors Julian date.
The icon opens the existing moon calendar, matching Home and Minimal Clock.

LCL Technical Details:

- HTML: Grouped Julian date and decorative SVG in a date-moon item, with a
  named calendar link and phase/illumination description.
- CSS: Added local date/moon alignment and 38px link styling with visible
  keyboard focus; vertically centered statistics items. Reused shared disc
  styles and existing theme tokens.
- JavaScript: Loaded lcl-moon.js before the controller; existing clock ticks
  update moon geometry and description once per minute without another timer.
- Documentation: Recorded the owner's Clock Colors lunar navigation exception,
  component ownership, behavior, and verification. No hub card was added.
- Metadata, time calculations, storage keys, shared tokens, and dark-mode
  enforcement are unchanged.

Files Touched:

- clock_presets.html
- tests/clock-presets-format.test.js
- tests/site-audit.test.js
- AGENTS.md
- README.md
- UI_RULES.md
- COMPONENTS.md
- ARCHITECTURE.md
- VERIFICATION.md
- CHANGELOG.md

Testing Notes:

- PASS: clock-presets-format, moon-utils, moon-calendar, time-utils,
  site-audit, docs-audit, and inline script syntax.
- NOT RUN: Browser visual, keyboard/screen-reader, and narrow-window acceptance.
  Check date/moon alignment, calendar link, phase description, and themes.

Risks & Edge Cases:

- Phase remains an approximate Northern Hemisphere display using the existing
  utility. Digital-clock visibility does not hide the statistics or moon.
- No commit, push, or deployment performed.

---

Date: 2026-11-21
Short Title: Toggle Clock Colors Digital Readout
Summary:

Added a Show digital clock switch to the Clock Colors settings panel. It
remembers visibility locally and hides only the top time readout.

LCL Technical Details:

- HTML: Added labeled digitalClockToggle checkbox with shared switch styling
  and aria-controls targeting currentTimeTop.
- JavaScript: loadDigitalClock defaults to visible; the change handler updates
  the hidden attribute and saves lcl-clock-presets-show-digital. Malformed or
  inaccessible preference storage defaults to visible; writes are guarded.
- CSS/tokens, navigation, metadata, rail/statistics calculations, responsive
  layout rules, and dark-mode enforcement are unchanged.

Files Touched:

- clock_presets.html
- tests/clock-presets-format.test.js
- README.md
- UI_RULES.md
- VERIFICATION.md
- CHANGELOG.md

Testing Notes:

- PASS: clock-presets-format covers visibility defaults, both toggle directions,
  reload persistence, malformed/blocked storage, and control placement.
- PASS: time-utils, site-audit, and docs-audit.
- NOT RUN: Browser appearance and keyboard/screen-reader acceptance.

Risks & Edge Cases:

- Existing broader legacy storage-access limitations remain tracked as F06.
  Hidden readout text continues updating so restoring it shows current time.
  No commit, push, or deployment performed.

---

Date: 2026-11-21
Short Title: Match Clock Colors Time Size
Summary:

Increased the Clock Colors time readout from 1.6rem to 2.4rem to match the Home
and Minimal Clock readouts.

LCL Technical Details:

- CSS: Added page-local --clock-time-size at 2.4rem and applied it to
  #currentTimeTop in clock_presets.html.
- Documented the matching readout size in UI_RULES.md.
- JavaScript, palette tokens, navigation, metadata, accessibility, layout
  rules, and dark-mode enforcement are unchanged.

Files Touched:

- clock_presets.html
- UI_RULES.md
- VERIFICATION.md
- CHANGELOG.md

Testing Notes:

- PASS: clock-presets-format, time-utils, site-audit, and docs-audit.
- PASS: Source comparison confirms 2.4rem across all three readouts.
- NOT RUN: Browser visual acceptance; check both 12/24-hour modes.

Risks & Edge Cases:

- Larger readout text uses more horizontal space, particularly with AM/PM.
  No commit or push performed.

---

Date: 2026-11-21
Short Title: Alphabetize Clock Colors Theme List
Summary:

Removed "(Neon)" from the TechnoLust option label and ordered all twelve theme
options alphabetically by display name.

LCL Technical Details:

- HTML: Reordered clock_presets.html theme options; TechnoLust remains the
  default selected option. Preset values and saved preferences are unchanged.
- CSS, JavaScript, tokens, navigation, metadata, accessibility, responsive
  layout, and dark-mode enforcement: No changes.

Files Touched:

- clock_presets.html
- VERIFICATION.md
- CHANGELOG.md

Testing Notes:

- PASS: clock-presets-format, time-utils, and site-audit (15 public pages).
- PASS: Source review confirms alphabetical option labels and the shorter name.
- NOT RUN: Browser visual acceptance; check the settings dropdown.

Risks & Edge Cases:

- Theme identities and default selection are preserved. No commit or push.

---

Date: 2026-11-21
Short Title: Remove Four Clock Colors Presets
Summary:

Removed Mono Minimal, Ghostline, Solar-ish Dark, and Midnight Blue at the
owner's request. Clock Colors now offers twelve palettes.

LCL Technical Details:

- HTML/CSS: Removed four selector options and their palette token dictionaries
  from clock_presets.html; updated the About page's theme count.
- JavaScript: selectPreset validates against available options for saved
  selections, live selection, and imports; unavailable names use TechnoLust.
  Loading preserves stored data and existing custom color/glow overlays.
- Documentation/tests: Updated current counts, compatibility behavior, and
  regression coverage. No shared tokens, navigation, metadata, accessibility,
  responsive layout, or dark-mode enforcement changes.

Files Touched:

- clock_presets.html
- about.html
- tests/clock-presets-format.test.js
- README.md
- ARCHITECTURE.md
- VERIFICATION.md
- CHANGELOG.md

Testing Notes:

- PASS: clock-presets-format, time-utils, site-audit, and docs-audit.
- NOT RUN: Browser appearance, keyboard/screen-reader checks, and hands-on
  saved-theme reload/import acceptance; these remain user checks.

Risks & Edge Cases:

- Older retired-theme references now show TechnoLust with any custom overlays.
  Existing broader storage-access limitations remain tracked separately as F06.
- No commit, push, or deployment performed.

---

Date: 2026-11-21
Short Title: Review Similar Clock Colors Palettes
Summary:

Reviewed the 16 Clock Colors presets at the owner's request and identified
dominant-color overlaps. No changes required to application code for this
identification task; no palettes were altered or removed.

LCL Technical Details:

- Documentation: Recorded similar pairs and the limits of source-only review
  in VERIFICATION.md. HTML, CSS, JS, tokens, navigation, metadata, accessibility,
  layout, and dark-mode behavior are unchanged.

Files Touched:

- VERIFICATION.md
- CHANGELOG.md

Testing Notes:

- PASS: Compared all 16 complete token dictionaries; no exact duplicates.
- NOT RUN: Browser side-by-side comparison or numeric perceptual assessment.

Risks & Edge Cases:

- Similarity is qualitative and depends on display/glow settings. No theme
  consolidation, redesign, commit, or push was authorized by this review.

---

Date: 2026-11-21
Short Title: Simplify Clock Colors Time Precision
Summary:

Removed seconds from the main Clock Colors time readout in both display modes,
while preserving seconds in the time-left countdown as requested.

LCL Technical Details:

- HTML/JavaScript: Main placeholder uses --:--; formatCurrentTime now returns
  the existing shared hour/minute formatter directly. Countdown logic unchanged.
- Tests/Docs: Updated 12/24-hour expectations and added explicit countdown-seconds
  assertions; aligned current UI and architecture descriptions.
- CSS, Tokens, Navigation, Metadata, Accessibility, Responsive Layout, and Dark
  Mode: No changes.

Files Touched:

- clock_presets.html
- tests/clock-presets-format.test.js
- UI_RULES.md
- ARCHITECTURE.md
- VERIFICATION.md
- CHANGELOG.md

Testing Notes:

- PASS: clock-presets-format, time-utils, site-audit, and docs-audit.
- NOT RUN: visual browser acceptance.

Risks & Edge Cases:

- Display-only change; one-second updates and countdown precision are retained.
- Local update only; no commit, push, or deployment performed.

---

Date: 2026-11-21
Short Title: Add Clock Colors Time Format Toggle
Summary:

Added a 12/24-hour switch inside Clock Colors settings. It immediately changes
the time readout and rail labels and retains the choice through the existing
shared time-format preference.

LCL Technical Details:

- HTML/CSS: Added the shared time-switch control to Preset and display settings
  with a page-local alignment rule. No additional visible page header.
- JavaScript: Guarded use24h load/save; renderHourLabels rebuilds label text at
  existing positions; formatCurrentTime inserts seconds before AM/PM in 12h mode.
  Toggle refreshes labels and readout immediately.
- Compatibility: Existing theme keys, backup format, marker placement, time
  calculations, Julian date, and centered statistics are unchanged.
- Accessibility: Named checkbox with visible mode text and shared keyboard
  focus styling; decorative switch track is hidden from assistive output.
- Tokens, Navigation, SEO, and Dark Mode: No changes. Updated component,
  architecture, UI, README, and verification records.

Files Touched:

- clock_presets.html
- tests/clock-presets-format.test.js
- tests/docs-audit.test.js
- README.md
- ARCHITECTURE.md
- COMPONENTS.md
- UI_RULES.md
- VERIFICATION.md
- CHANGELOG.md

Testing Notes:

- PASS: New format regression suite, time-utils, site-audit, docs-audit, and
  complete controller syntax. Covered midnight/noon, persistence, text changes,
  stable rail positions/statistics, and new preference-helper fallback.
- NOT RUN: Browser appearance, keyboard/screen-reader acceptance, and reload
  interaction in the actual settings panel.

Risks & Edge Cases:

- use24h is shared with Home/Minimal Clock and affects their next load.
- Broader legacy storage handling and the F07 DST scale issue remain open.
- Local update only; no dependency, migration, commit, push, or deployment.

---

Date: 2026-11-21
Short Title: Simplify Clock Colors Display Alignment
Summary:

Removed the visible Clock Colors header and centered its elapsed, remaining,
time-left, and existing ordinal-date statistics below the rail.

LCL Technical Details:

- HTML/CSS: clock_presets.html uses a screen-reader-only H1 and centers the
  existing flex statistics row, including wrapped rows.
- Accessibility: Retained the primary heading for assistive navigation.
- JavaScript, Tokens, Navigation, SEO Metadata, and Dark Mode: Unchanged.
- Recorded the clock-first layout and centered statistics in UI_RULES.md.

Files Touched:

- clock_presets.html
- UI_RULES.md
- VERIFICATION.md
- CHANGELOG.md

Testing Notes:

- PASS: time-utils, site-audit, and docs-audit.
- NOT RUN: desktop/narrow-window appearance and screen-reader acceptance.

Risks & Edge Cases:

- Existing statistics and responsive wrapping remain; only alignment changes.
- No time calculations, commit/push, or deployment performed.

---

Date: 2026-11-21
Short Title: Correct Multi-Clock Timezone And Offset Updates
Summary:

Repaired approved finding F04 by rendering foreign-zone fields directly instead
of reinterpreting them as browser-local dates. Clock header and dropdown offsets
now refresh across DST changes while preserving selection, labels, and ordering.

LCL Technical Details:

- HTML/JavaScript: multi-clock.html loads existing lcl-timezone.js before its
  inline controller. getNowInTZ uses LCLTimeZone.instantToZonedParts; time text
  and nominal 24-hour rail progress use numeric fields.
- Refresh: Card offsets update on existing one-second ticks. A minute guard
  refreshes shared dropdown groups, explicitly keeping the selected zone.
  Group/offset signatures prevent unchanged option DOM replacement. Visibility,
  focus, and pageshow refresh all current displays without recreating cards.
- Compatibility: Kept jm5k_multi_clocks_v2, {tz,label} storage/backup records,
  existing label editing, ordering, import/export, and per-card timer cleanup.
- Tests/Docs: Added controller regression coverage, timezone script-order and
  string-Date guards, and current architecture/component/roadmap records.
- CSS, Tokens, Navigation, SEO, Accessibility Conventions, Responsive Layout,
  and Dark Mode: No changes.

Files Touched:

- multi-clock.html
- tests/multi-clock.test.js
- tests/site-audit.test.js
- tests/docs-audit.test.js
- README.md
- ARCHITECTURE.md
- COMPONENTS.md
- ROADMAP.md
- VERIFICATION.md
- CHANGELOG.md

Testing Notes:

- PASS: Thirteen Node suites and complete Multi-Clock controller syntax.
- New tests cover four host zones, DST gaps/repeats, midnight, fractional
  offsets, day boundaries, card/dropdown refresh, unchanged DOM preservation,
  selected-zone retention, current ordering, lifecycle catch-up, and persistence.
- NOT RUN: Hands-on browser/screen-reader/cross-browser acceptance or hosting
  deployment. No system-clock change or development server was used.

Risks & Edge Cases:

- Browser throttling can delay ticks; lifecycle return catches up. Dropdown
  offset changes are checked by minute rather than every second.
- The rail retains nominal wall-clock positioning across DST gaps/repeats.
  Timezone accuracy depends on installed browser/OS IANA data.
- This repair remains local and uncommitted; other findings are not authorized.

---

Date: 2026-11-21
Short Title: Checkpoint Timer And FocusLine Repairs
Summary:

Recorded the owner's authorization to commit and push the completed Timer and
FocusLine batch. Recommended F04 Multi-Clock correctness as the next separate
repair; no additional implementation work was started.

LCL Technical Details:

- Updated current roadmap and verification status; no additional HTML, CSS,
  JavaScript, tokens, navigation, metadata, accessibility, or layout changes.

Files Touched:

- ROADMAP.md
- VERIFICATION.md
- CHANGELOG.md

Testing Notes:

- PASS: Twelve Node suites for the completed implementation.
- Browser acceptance and deployment verification remain NOT RUN.

Risks & Edge Cases:

- Background alert limits remain documented; a push does not prove deployment.

---

Date: 2026-11-21
Short Title: Repair Timer And FocusLine Completion
Summary:

Implemented the approved F03/F05/F09 repair batch: Timer and FocusLine completion
no longer depend on screen redraws, finished focus work is credited once, and
invalid countdown durations are rejected. FocusLine saves timer settings on
control changes rather than every display update.

LCL Technical Details:

- JavaScript: Both inline controllers use runtime Date.now deadlines checked
  every 250ms, plus visibilitychange/focus/pageshow catch-up. Pause reconciles
  progress before clearing the deadline; resume creates a new deadline.
- FocusLine: Explicit completed state guards history/chime handling. Manual
  completion offers Start next; Auto-advance prepares one paused next phase.
  Late work credit uses the scheduled completion time. Duration edits retain
  progress ratio; Skip accounts for partial paused work without duplicate credit.
- Timer: Completion stops the row and notifies once until Reset. Input checks
  reject negative/fractional components, seconds outside 0-59, nonfinite or
  unsafe totals, and zero durations. Invalid Add preserves its label.
- HTML/Accessibility: Added inline timer-error status and described invalid
  inputs; both pages explain background/sleep limits. About now distinguishes
  paused reload restoration from hidden-tab catch-up.
- Persistence: Existing keys and saved formats retained; deadlines/completion
  state remain session-only. FocusLine checkbox settings save immediately on
  change. Notes flow and Stopwatch are unchanged.
- CSS, Tokens, Navigation, SEO, Responsive Layout, and Dark Mode: No changes.

Files Touched:

- timer.html
- focus.html
- about.html
- tests/timer-focus.test.js
- tests/docs-audit.test.js
- README.md
- ARCHITECTURE.md
- COMPONENTS.md
- ROADMAP.md
- VERIFICATION.md
- CHANGELOG.md

Testing Notes:

- PASS: Twelve Node suites and complete syntax for both modified controllers.
- The new full-controller regression suite covers deadlines without animation,
  suspension catch-up, once-only completion, partial pause/resume/Skip, reset,
  reload, duration changes, invalid/valid Add, and settings-write counts.
- NOT RUN: Browser visuals, cross-browser/keyboard/screen-reader acceptance,
  real background throttling/sleep, sound/notification permissions, or deployment.
  Manual procedures are recorded in VERIFICATION.md.

Risks & Edge Cases:

- Browser throttling and suspension can still delay alerts; closed/asleep-device
  alarms are not guaranteed. Resumption catches up the current block only.
- Device-clock changes affect runtime deadlines. No automatic focus-cycle
  backfill, saved-key migration, dependency, app/server, or Git operation added.
- This batch remains local; remaining review findings are not implicitly approved.

---

Date: 2026-11-21
Short Title: Checkpoint Accepted Clock Display Updates
Summary:

Recorded owner acceptance and commit/push authorization for the larger clock
readouts, Minimal Clock moon link, and time-first layout. The checkpoint includes
the implementation and documentation entries immediately below.

LCL Technical Details:

- Documentation only during checkpoint preparation; no additional HTML, CSS,
  JavaScript, token, navigation, metadata, accessibility, or layout changes.

Files Touched:

- VERIFICATION.md
- CHANGELOG.md

Testing Notes:

- PASS: Five relevant automated checks for the accepted implementation.
- Hosting deployment and independent cross-browser acceptance remain NOT RUN.

Risks & Edge Cases:

- A successful push does not establish deployment completion.

---

Date: 2026-11-21
Short Title: Remove Visible Minimal Clock Heading
Summary:

Removed the visible Minimal Clock label above the time at the owner's request.
The time is now the first visible item; the semantic heading remains available
to screen readers.

LCL Technical Details:

- HTML/CSS: Replaced clock.html's visible .page-title style with a local
  .sr-only heading style that occupies no layout space.
- Accessibility: Preserved the primary H1 for assistive navigation.
- JavaScript, Tokens, Navigation, SEO Metadata, Responsive Rules, and Dark Mode:
  Unchanged. Recorded the time-first visual convention in UI_RULES.md.

Files Touched:

- clock.html
- UI_RULES.md
- VERIFICATION.md
- CHANGELOG.md

Testing Notes:

- PASS: time-utils, site-audit, moon-utils, moon-calendar, and docs-audit suites.
- NOT RUN: Visual and screen-reader browser acceptance.

Risks & Edge Cases:

- Only heading presentation changed; clock and moon behavior are preserved.
- Local update only; no commit, push, or deployment performed.

---

Date: 2026-11-21
Short Title: Match Minimal Clock Moon Display
Summary:

Matched Minimal Clock's time size to the approved 2.4rem homepage readout and
added the current moon beside its Julian date, linking to the lunar calendar.

LCL Technical Details:

- HTML/CSS: clock.html adds a centered date/moon row above the rail cluster,
  a 38px moon link, and local --clock-time-size token. Both orientations retain
  their existing rail layout.
- JavaScript: Loads existing lcl-moon.js before the controller and refreshes
  the SVG path and descriptive title/label once per minute in the clock tick.
- Navigation/Accessibility: Added the owner-approved lunar calendar link with
  matching title/aria-label and cyan focus outline; preserved the Home arrow.
- Tests/Docs: Extended lunar script-order coverage to Minimal Clock and recorded
  the narrow navigation exception and three consumers of the pure lunar API.
- SEO, Responsive Rules, Dark Mode, Storage, and Time Calculations: Unchanged.

Files Touched:

- clock.html
- tests/site-audit.test.js
- AGENTS.md
- README.md
- ARCHITECTURE.md
- COMPONENTS.md
- UI_RULES.md
- VERIFICATION.md
- CHANGELOG.md

Testing Notes:

- PASS: time-utils, site-audit, moon-utils, moon-calendar, docs-audit, and
  Minimal Clock inline controller syntax.
- NOT RUN: visual browser acceptance; check both orientations/directions,
  12/24-hour modes, moon details, focus, lunar link, and Home return.

Risks & Edge Cases:

- Larger text uses more width in 12-hour mode. Lunar phases remain estimates.
- Local changes only; no Git operation, server, or deployment performed.

---

Date: 2026-11-21
Short Title: Enlarge Homepage Time Display
Summary:

Increased the homepage time from 1.6rem to 2.4rem to give the Julian date and
moon row a more balanced position beneath it, as requested.

LCL Technical Details:

- HTML/CSS: index.html uses a new local --home-time-size token for
  #currentTimeTop. The existing centered date/moon row is preserved.
- JavaScript, Navigation, SEO, Accessibility, Responsive Layout, and Dark Mode:
  No behavior or convention changes.

Files Touched:

- index.html
- VERIFICATION.md
- CHANGELOG.md

Testing Notes:

- PASS: time-utils, site-audit, moon-utils, and moon-calendar Node suites.
- NOT RUN: visual desktop/browser acceptance; check 12-hour and 24-hour modes.

Risks & Edge Cases:

- Larger text uses more width, especially with AM/PM. No other page is affected.
- Local change only; no commit, push, or deployment performed.

---

Date: 2026-11-21
Short Title: Checkpoint High Priority Repairs
Summary:

The owner authorized committing and pushing the completed Dashboard and To Do
repairs as a separate checkpoint after 88af717. Updated current project memory
to record that authorization; application behavior is unchanged from the repair.

LCL Technical Details:

- Documentation: Updated ROADMAP.md and VERIFICATION.md to replace the current
  uncommitted hold status with checkpoint authorization and the remaining user
  acceptance step. Historical change entries are preserved.
- HTML, CSS, JavaScript, Tokens, Navigation, SEO, Accessibility, Responsive
  Layout, and Dark Mode: No additional implementation changes.

Files Touched:

- ROADMAP.md
- VERIFICATION.md
- CHANGELOG.md

Testing Notes:

- All eleven Node suites passed for the completed repair; no application or
  test implementation changed during checkpoint preparation.
- Browser acceptance and hosting deployment remain NOT RUN by the agent.

Risks & Edge Cases:

- P2/P3 findings and existing potentially shifted dates remain unresolved.
- A successful repository push does not establish hosting deployment completion.

---

Date: 2026-11-21
Short Title: Fix Dashboard Imports And Task Dates
Summary:

After committing and pushing the existing lunar feature and review as 88af717,
repaired the two authorized P1 findings locally. Dashboard no longer interprets
tile titles/URLs as imported markup, and To Do preserves date-only due dates
through creation, editing, export, and import.

LCL Technical Details:

- HTML/JavaScript: Dashboard uses a static tile skeleton with DOM-assigned text
  and attributes; inline validators guard saved/imported layouts, Add, and Edit.
  Only HTTP(S)/relative URLs are accepted; layout fields and unique IDs are
  checked before import persistence or active-state replacement.
- To Do: Added deferred lcl-date.js ahead of todo.js. Due-date normalization
  uses existing Gregorian parsing/formatting for date-only values; explicit
  timestamp inputs retain the previous local-date interpretation.
- Compatibility: Existing storage keys, backup names/shapes, and saved dates
  remain; no guessed correction or automatic bulk migration of old due dates.
- Accessibility: Dashboard iframe titles now identify their tiles, and title
  tooltips remain synchronized after edits.
- Tests: Added Dashboard safety and To Do date regression suites; publishing
  audit now protects date utility ordering; docs audit covers the new suites.
- CSS, Tokens, Navigation, SEO, Responsive Layout, and Dark Mode: No changes.

Files Touched:

- dashboard.html
- todo.html
- todo.js
- tests/dashboard-safety.test.js
- tests/todo-dates.test.js
- tests/site-audit.test.js
- tests/docs-audit.test.js
- README.md
- ARCHITECTURE.md
- COMPONENTS.md
- ROADMAP.md
- VERIFICATION.md
- CHANGELOG.md

Testing Notes:

- PASS: All eleven Node suites, including new Dashboard safety and To Do date
  checks, 15-page site audit, shared utility regressions, and documentation audit.
- PASS: Dashboard inline controller and todo.js syntax; diff whitespace check
  with Windows CR-at-EOL accounted for.
- Dashboard checks execute actual functions/handlers with recording DOM/storage
  doubles. To Do checks exercise ten backup cycles in each of five time zones.
- NOT RUN: Browser visuals, live iframe loading, interactive/cross-browser
  acceptance, actual exploit execution, or publication of the new fixes.

Risks & Edge Cases:

- Previously shifted due dates cannot be repaired reliably without knowing the
  user's intended dates; no automatic date correction is attempted.
- Previously accepted non-HTTP(S) Dashboard URLs are now rejected. An invalid
  saved layout falls back in memory without overwriting the stored record on load.
- Other P2/P3 review findings remain open. These repairs are uncommitted and
  separate from the pushed checkpoint.

---

Date: 2026-11-21
Short Title: Review Every Public Tool Page
Summary:

Reviewed all 15 repository pages and their shared assets against current code,
project rules, and browser documentation. Recorded 11 prioritized findings,
targeted reproductions, page coverage, and pending acceptance without changing
application code or approving a repair batch.

LCL Technical Details:

- Documentation: Added the all-page review to VERIFICATION.md and linked
  suggested repair priorities from ROADMAP.md. Recorded the owner's lunar
  feature acceptance without claiming independent cross-browser verification.
- HTML, CSS, JavaScript, Tokens, Navigation, SEO, Accessibility, Responsive
  Layout, and Dark Mode: No implementation changes.

Files Touched:

- VERIFICATION.md
- ROADMAP.md
- CHANGELOG.md

Testing Notes:

- PASS: All nine existing Node test suites, all 13 inline controller syntax
  checks, and all seven standalone JS asset syntax checks.
- FAIL: Targeted logic checks reproduced due-date shifts, foreign-time DST
  reinterpretation, duplicate focus history, malformed-preference startup,
  DST marker mismatch, negative timers, and historical skipped-date behavior.
- Source/isolated checks confirmed raw imported Dashboard markup and stale
  Today handling. Hidden-tab scheduling checked against current MDN guidance.
- NOT RUN: Browser exploitation, desktop visuals, interactive/cross-browser,
  screen-reader, or mobile acceptance. No server or application started.

Risks & Edge Cases:

- Existing test passes do not establish correctness of untested page logic.
- Findings remain unresolved. Review covers local sources; deployment freshness
  was not established by the cached live-page retrieval.
- No dependencies, user-data changes, Git operations, or publication.

---

Date: 2026-11-21
Short Title: Add Moon Phase Calendar
Summary:

Added the current moon beside the homepage Julian date, linking to a daily
calendar for the current year with year controls. Added the requested About
card while preserving all twelve homepage cards.

LCL Technical Details:

- HTML: Added moon-phases.html with 12 month columns, 31 day rows, invalid-date
  blanks, today marker, daily details, eight-phase legend, and 1900-2100 year
  controls; updated index.html and about.html entry points and sitemap.xml.
- CSS: Shared SVG disc classes in lcl.css; page-specific date-row, lunar table,
  scroll region, controls, and About-card styles remain inline.
- JavaScript: Added pure LCLMoon orbital estimates and illuminatedPath SVG
  geometry. Homepage refreshes the icon per minute; calendar uses local noon,
  session-only year selection, and date/zone-offset rollover refresh.
- Tokens: Added --moon-shadow, --moon-outline, --moon-panel, --moon-grid, and
  --moon-selected. Existing tokens and storage keys preserved.
- Navigation: Icon-only homepage discovery, no extra hub card, one approved
  About card, and standard calendar home arrow. Documented this narrow exception.
- SEO: New canonical/social metadata and sitemap coverage for the lunar page.
- Accessibility: Matching homepage icon title/label, semantic table headers,
  descriptive date buttons, details status, roving tab stop, arrow/Home/End
  navigation, and visible focus. Focus survives date refresh.
- Responsive: Table scrolls within its region on narrow windows; existing
  flexible layouts remain. Dark-only palette preserved.
- Documentation: Recorded scope, architecture, calculation references, test
  results, and pending acceptance. Corrected literal-arrow examples to &larr;
  in current agent/UI guidance; historical changelog entries preserved.

Files Touched:

- index.html
- about.html
- moon-phases.html
- lcl.css
- lcl-moon.js
- sitemap.xml
- tests/moon-utils.test.js
- tests/moon-calendar.test.js
- tests/site-audit.test.js
- tests/docs-audit.test.js
- AGENTS.md
- README.md
- ARCHITECTURE.md
- COMPONENTS.md
- UI_RULES.md
- ROADMAP.md
- VERIFICATION.md
- PROVENANCE.md
- CHANGELOG.md

Testing Notes:

- PASS: Lunar reference/geometry suite, in-memory calendar controller suite,
  shared-time suite, 15-page site audit, documentation audit, and inline syntax.
  Calendar controller checks also passed in Pacific/Kiritimati and America/Los_Angeles.
- NOT RUN: Hands-on desktop and narrow-window appearance, browser compatibility
  in Chrome/Firefox/Edge/Safari, keyboard/screen-reader acceptance, and visual
  phase comparison. User procedures are in VERIFICATION.md.
- No dependencies, downloaded assets, storage migrations, server, or Git
  operations. No publication performed.

Risks & Edge Cases:

- Daily estimates are not exact phase-event predictions. Calendar local noon
  differs from the homepage instant; icons use Northern Hemisphere orientation.
- Independent fixtures cover 2026, not all supported historical/future years.
- Shared lunar styles are namespaced; existing time calculation is unchanged.
- Browser acceptance remains pending, including horizontal table scrolling.

---

Date: 2026-11-21
Short Title: Record Feature Readiness Review
Summary:

Reviewed repository documentation, shared foundations, representative controllers,
and the live homepage before a future feature request. No changes required to
application behavior; added the three missing required project memory files.

LCL Technical Details:

- Documentation: Added roadmap, verification, and provenance records and README
  links. Recorded the existing documentation-audit failure and contributor-guide
  conflicts without changing operating rules or historical entries.
- HTML, CSS, JavaScript, Tokens, Navigation, SEO, Accessibility, Responsive
  Layout, and Dark Mode: No changes.

Files Touched:

- ROADMAP.md
- VERIFICATION.md
- PROVENANCE.md
- README.md
- CHANGELOG.md

Testing Notes:

- PASS: Five utility test suites and the 14-page site audit.
- FAIL: Documentation audit requires an &larr; example in agents.md.
- Live homepage content retrieved; interactive, desktop visual, cross-browser,
  accessibility, and storage acceptance NOT RUN and left to the user.
- No server, dependency installation, or Git operation performed.

Risks & Edge Cases:

- Documentation-only changes do not alter tool behavior. Asset provenance is
  incomplete; later documentation-audit assertions remain unverified.
- Additional feature requirements have not yet been specified.

---

Date: 2026-11-01
Short Title: Remove Donation Links
Summary:

Removed the donation button from the About page and the donation section from
the README at the owner's request.

LCL Technical Details:

- HTML: Removed the donation anchor, remote button image, and enclosing CTA
  container from about.html; preserved the contact email and source link.
- Documentation: Removed the README donation section.
- CSS, JavaScript, Tokens, Navigation, SEO, Accessibility, Responsive Layout,
  and Dark Mode: No changes.

Files Touched:

- about.html
- README.md
- CHANGELOG.md

Testing Notes:

- Passed node tests/site-audit.test.js and node tests/docs-audit.test.js.
- Repository-wide search found no remaining donation-service links or widgets.
- Optional desktop browser check: confirm the contact section displays normally.
  Browser compatibility, tool behavior, and storage are unaffected by this removal.

Risks & Edge Cases:

- Low risk: only donation markup and documentation were removed.

---

Date: 2026-08-19
Short Title: Canonicalize Internal Home Links
Summary:

Updated browser-facing home navigation to point directly to the canonical `/`
URL, reducing crawler discovery of the duplicate noncanonical `/index.html`
homepage URL. `index.html` remains the physical GitHub Pages file; no page
URLs, redirects, or tool functionality changed.

LCL Technical Details:

- Navigation: Changed all 13 public non-home `.lcl-back-link` destinations
  from `index.html` to `/` while preserving their labels, titles, arrow-only
  content, styling, and local HTTP server behavior.
- SEO: Preserved the homepage canonical as `https://linearclocklab.com/`, all
  tool-page self-canonicals, indexing directives, and existing sitemap URLs.
- Audit: Updated the back-link contract to require `/` and added explicit
  sitemap checks requiring the canonical root while rejecting `/index.html`.
- Documentation: Updated maintained back-navigation rules and code examples to
  use `/`; physical-file, fixture, and historical `index.html` references were
  preserved.
- HTML, CSS, JavaScript, Accessibility, and Responsive Behavior: No markup
  other than back-link destinations changed; no styles, scripts, controls,
  ARIA attributes, or layout behavior changed.

Files Touched:

- about.html
- clock.html
- clock_presets.html
- dashboard.html
- date-calculator.html
- focus.html
- multi-clock.html
- stopwatch.html
- task-planner-lc.html
- time-calculator.html
- time-zone-converter.html
- timer.html
- todo.html
- tests/site-audit.test.js
- AGENTS.md
- ARCHITECTURE.md
- COMPONENTS.md
- UI_RULES.md
- CHANGELOG.md

Testing Notes:

- Automated: All seven utility and audit suites passed. `node --check` passed
  for all 13 repository/test JavaScript files, and all 12 inline classic
  controllers parsed successfully; `git diff --check` passed.
- Navigation: Serve the repository with `python -m http.server 8000` and
  confirm each back arrow resolves to the local root. An equivalent temporary
  Python-server smoke test passed for `/` and all 13 changed tool pages on an
  available loopback port because port 8000 was already occupied locally.
- Browser and Accessibility: Confirm unchanged back-link behavior, visible
  focus, arrow-only presentation, labels, and titles in Chrome, Firefox, Edge,
  and Safari on desktop.

Risks & Edge Cases:

- Root-relative `/` navigation assumes the documented root-domain deployment
  and local server command; publishing under a path prefix would require a
  different link strategy.
- Documentation and tests that refer to the physical `index.html` file remain
  intentionally unchanged unless they define the browser-facing link target.

---

Date: 2026-08-06
Short Title: Audit Site Health and SEO
Summary:

Completed a repository-wide health, documentation, discovery, and static SEO
audit after the Time Calculator, Date Calculator, and Time Zone Converter
launches. Corrected supported stale content, improved semantic page structure,
removed confirmed dead code, and expanded automated publishing contracts
without redesigning tools or changing calculator/timezone behavior.

LCL Technical Details:

- About: Added concise implemented sections for Time Calculator, Date
  Calculator, and Time Zone Converter; updated the suite inventory, metadata,
  structured-data descriptions, and Clock Colors naming; and escaped the
  support-image query separators as valid HTML entities.
- Home Metadata: Updated index description, Open Graph description, and
  Twitter description to represent clocks, calculators, timezone conversion,
  and productivity tools. The twelve-card markup, text, links, four-column
  desktop grid, and established card order were not changed.
- Heading Structure: Added visible primary headings to Minimal Clock and Clock
  Colors and converted the existing FocusLine and Dashboard brand labels to
  H1 elements without changing their visual treatment.
- Page Naming and Icons: Aligned Minimal Clock, Clock Colors, and To Do Lists
  document/social titles with current tool names. Added the standard favicon
  and apple-touch icon references that To Do Lists lacked.
- Documentation: Added README local-server and desktop-first guidance plus
  robots.txt coverage; corrected obsolete grid/card examples and the stale
  future-Date-Calculator claim; documented actual storage ownership,
  productivity-page architecture, current page/component coverage, the 230px
  four-column home grid, and exact hub ordering.
- SEO and Discovery Audit: site-audit.test.js now verifies robots.txt,
  site.webmanifest, production sitemap URLs, the three new tool URLs, complete
  root-HTML sitemap coverage with no obsolete entries, exact unique hub cards,
  hub reachability, unique concise titles/descriptions, indexable robots meta,
  one readable H1, standard icons, complete document structure, and valid
  local anchor targets.
- Documentation Audit: docs-audit.test.js now protects local-run and
  desktop-first guidance, robots documentation, About/README tool coverage,
  component coverage for every public page, implemented Date Calculator
  wording, current-vs-dated timezone selector architecture, home-grid rules,
  and the recent feature changelog records.
- Code Health: Removed FocusLine's obsolete `notifyLink` lookup and unused
  `swapOrder()` helper, plus To Do Lists' unused `updateTask()` helper. No
  shared duration factors, date logic, or production timezone catalogs were
  duplicated or moved.
- Timezone Boundary: Confirmed Multi-Clock and Time Zone Converter continue to
  consume LCLTimeZoneSelect as the single selector/catalog source while
  LCLTimeZone retains dated wall-clock and DST conversion responsibilities.
- Indexing Files: sitemap.xml, robots.txt, and site.webmanifest already matched
  the deployment and required no content changes.
- Navigation, Storage, Styling, and Behavior: No URLs, back-link behavior,
  LocalStorage keys, shared CSS, calculator logic, Multi-Clock behavior, or
  dark-mode contracts changed.

Files Touched:

- index.html
- about.html
- clock.html
- clock_presets.html
- dashboard.html
- focus.html
- todo.html
- todo.js
- README.md
- ARCHITECTURE.md
- COMPONENTS.md
- UI_RULES.md
- tests/site-audit.test.js
- tests/docs-audit.test.js
- CHANGELOG.md

Testing Notes:

- Automated: All seven Node utility/audit suites passed. `node --check` passed
  for every repository and test JavaScript file, all 12 inline classic
  controllers parsed successfully, and `git diff --check` reported no errors.
- SEO/Links: The source repository, LICENSE page, support page, production
  profile image, and all three new production tool URLs returned HTTP 200.
- Desktop: Manually confirm the four-column home grid and the compact headings
  on Minimal Clock, Clock Colors, FocusLine, and Dashboard in Chrome, Firefox,
  Edge, and Safari.
- Behavior: Manually exercise calculator mode switching, timezone dropdowns,
  DST overlap selection, Swap, timer/stopwatch state, Multi-Clock persistence,
  and To Do editing/import/export.
- Accessibility: Manually verify heading navigation, new H1 appearance, tab
  keyboard behavior, focus indicators, and back-arrow labels.

Risks & Edge Cases:

- New visible H1 labels add a compact line above the two clock readouts; their
  desktop rendering needs manual cross-browser confirmation.
- Browser timezone results still depend on the installed IANA database, as
  documented; deterministic tests cover representative DST and boundary cases.
- The in-app browser automation runtime was unavailable for this audit, so
  interactive rendering and console checks remain a documented manual step.
- Stricter publishing audits intentionally fail when a root public HTML page is
  omitted from the sitemap, a hub card is reordered, or an indexing contract
  becomes inconsistent.

---

Date: 2026-08-06
Short Title: Reorder Home Tool Grid
Summary:

Reordered the existing home-page cards into three clearer desktop rows for
clock and timing tools, calculation tools, and productivity/site tools. Card
content, destinations, styling, behavior, and the established grid remain
unchanged.

LCL Technical Details:

- HTML: Reordered the twelve existing card anchors in index.html to place
  Multi-Clock, Clock Colors, Task Planner Clock, and Timer first; Stopwatch,
  Time Calculator, Date Calculator, and Time Zone Converter second; and
  FocusLine, To Do Lists, Dashboard, and About third.
- CSS and Layout: No CSS changed. The existing responsive grid and its
  four-column desktop presentation are preserved.
- Card Contract: No card title, description, class, link, or interaction was
  changed.
- Navigation: Changed only the source and visual order of the existing home
  hub links. Tool-page back navigation is unaffected.
- JavaScript and Storage: No scripts, calculation behavior, or LocalStorage
  contracts changed.
- SEO, Accessibility, and Dark Mode: Metadata, semantic card markup, keyboard
  behavior, design tokens, and dark-only styling are unchanged.

Files Touched:

- index.html
- CHANGELOG.md

Testing Notes:

- Automated: `node tests/time-utils.test.js`,
  `node tests/duration-utils.test.js`, `node tests/date-utils.test.js`,
  `node tests/timezone-utils.test.js`,
  `node tests/timezone-select-utils.test.js`,
  `node tests/site-audit.test.js`, and `node tests/docs-audit.test.js` all pass.
- Source: Verified the exact twelve-link sequence and confirmed
  `git diff --check` reports no errors.
- Manual: Confirm the hub displays four cards per row at desktop width in
  Chrome, Firefox, Edge, and Safari; narrower widths continue to use the
  existing responsive wrapping behavior.
- Accessibility: Confirm keyboard focus follows the new visual/source order;
  accessible card text and behavior are unchanged.

Risks & Edge Cases:

- The intentional source-order change also changes sequential keyboard and
  assistive-technology reading order to match the new visual grouping.
- At widths below the four-column desktop layout, the unchanged auto-fit grid
  may wrap into a different number of columns while preserving card order.
- No shared styles, scripts, metadata, or tool-page behavior are affected.

---

Date: 2026-08-06
Short Title: Share Timezone Selector Data
Summary:

Refactored Multi-Clock and Time Zone Converter to consume one shared source for
supported IANA zones, pinned/common zones, readable labels, UTC offsets,
sorting, and deduplication. The converter now uses native dropdowns with
date-aware offset labels while retaining its separate DST-safe conversion math
and instant-preserving Swap behavior.

LCL Technical Details:

- Shared Selector Utility: Added the frozen, dependency-free
  LCLTimeZoneSelect API in lcl-timezone-select.js. It owns the single pinned and
  major-zone definitions, browser-supported/fallback list generation, readable
  region/location names, UTC offset formatting, offset-then-name sorting, and
  one-per-offset deduplication with common-zone retention.
- Architecture Boundary: LCLTimeZoneSelect returns immutable option-group data
  and remains DOM-free. Page controllers create their own native option and
  optgroup elements, while lcl-timezone.js remains dedicated to wall-clock
  resolution, DST classification, instant conversion, and result offsets.
- Multi-Clock: Removed the page-local pinned lists, fallback list,
  getOffsetMinutes(), fmtOffset(), zonePrettyName(), getAllTimeZones(), and
  dedupeZones() implementations. Its dropdown and clock cards now use the
  shared selector API without changing clock storage, Add, ordering, labels,
  import/export, timers, or layout.
- Converter HTML: Replaced both manual search/datalist inputs with native From
  and To select controls. Removed the obsolete datalist, typing instructions,
  zone-hint CSS, and manual-entry event behavior.
- Shared Presentation: Both pages render a pinned optgroup and a Time Zones
  optgroup with labels in the established `UTC+00:00 - Region - Location`
  structure, using em dashes in rendered text while keeping new source ASCII.
- Date-Aware Offsets: Multi-Clock builds option data for the current instant.
  Time Zone Converter rebuilds both lists from the resolved conversion instant;
  its selected source and destination values are explicitly retained through
  winter/summer relabeling and offset-based resorting.
- Defaults: The converter still selects the browser timezone as From and UTC as
  To. Explicitly included selections survive the shared offset deduplication,
  including browser-local zones outside the pinned/common list.
- Swap: Swap still preserves the resolved epoch instant, updates both dropdown
  selections, rewrites the new source wall time, and retains the correct DST
  overlap occurrence.
- Accessibility: Native selects provide established keyboard behavior, retain
  their explicit labels and visible focus treatment, and avoid free-form
  invalid-zone entry in normal use.
- Timezone Math: Removed selector-only list and label functions from
  lcl-timezone.js and its test API contract. No conversion, DST gap/overlap,
  abbreviation, result-offset, date-boundary, or precision behavior changed.
- Tests: Added tests/timezone-select-utils.test.js for supported and pinned
  lists, label/name/offset formatting, offset sorting, group immutability,
  deduplication, explicit selected-zone retention, half/quarter-hour offsets,
  invalid values, and New York/London winter/summer changes.
- Audits: site-audit.test.js now requires both public pages to load and consume
  lcl-timezone-select.js, rejects obsolete Multi-Clock helpers and converter
  datalist markup, checks native From/To selects, and validates dependency
  ordering. docs-audit.test.js now protects the new utility and test coverage.
- Documentation: Updated README.md, ARCHITECTURE.md, COMPONENTS.md, and
  UI_RULES.md only where needed to describe the shared selector-data boundary,
  native dropdowns, pinned groups, date-aware converter labels, and tests.
- Navigation, Storage, SEO, and Dark Mode: No hub, sitemap, metadata,
  LocalStorage key, shared CSS, light-mode, or unrelated-page behavior changed.

Files Touched:

- lcl-timezone-select.js
- tests/timezone-select-utils.test.js
- multi-clock.html
- time-zone-converter.html
- lcl-timezone.js
- tests/timezone-utils.test.js
- tests/site-audit.test.js
- tests/docs-audit.test.js
- README.md
- ARCHITECTURE.md
- COMPONENTS.md
- UI_RULES.md
- CHANGELOG.md

Testing Notes:

- Automated: `node tests/time-utils.test.js`,
  `node tests/duration-utils.test.js`, `node tests/date-utils.test.js`,
  `node tests/timezone-utils.test.js`,
  `node tests/timezone-select-utils.test.js`,
  `node tests/site-audit.test.js`, and `node tests/docs-audit.test.js` all pass.
- Syntax and Source: `node --check` passes for both timezone utilities and all
  new or modified test files; both inline controllers parse successfully, new
  source files contain ASCII text only, and `git diff --check` reports no
  errors.
- Converter Browser Behavior: Chrome verified eleven pinned zones, local/UTC
  defaults, native ArrowDown navigation, New York and London winter/summer
  relabeling, preserved selections after rebuild, From and To changes,
  conversion correctness, and instant-preserving Tokyo/Los Angeles Swap.
- Multi-Clock Browser Regression: Chrome verified the shared pinned group,
  offset/region/city labels, current-offset option list, Add behavior, custom
  labels, shared card name/offset text, and absence of runtime errors.
- Desktop Layout: Chrome headless at 1440x1000 confirms the converter remains
  compact and Multi-Clock's existing control row, empty state, footer, spacing,
  colors, and typography remain visually unchanged.
- Manual Follow-Up: Confirm native optgroup presentation and keyboard selection
  in Firefox, Edge, and Safari.

Risks & Edge Cases:

- Offset labels and ordering depend on the browser/OS IANA timezone database;
  future political rule changes require an updated browser database.
- Native select and optgroup presentation varies by browser. This refactor
  intentionally trades free-form filtering for Multi-Clock's established
  grouped dropdown behavior.
- Date/time or completed zone changes may rebuild and reorder converter options
  when offsets change. Both selected identifiers are retained, and rebuilding
  does not occur during an open native picker before its change is committed.
- The supported-zone list is cached for the page lifetime because browser Intl
  capabilities do not change during a session.
- The shared list now explicitly retains every pinned identifier even when
  Intl.supportedValuesOf() omits accepted aliases such as UTC or Asia/Kolkata;
  this protects the intended pinned section across ICU versions.

---

Date: 2026-08-06
Short Title: Add Time Zone Converter
Summary:

Added a compact Time Zone Converter for dated conversion between real IANA
time zones. The converter uses browser-native timezone rules, detects DST gaps
and overlaps explicitly, preserves the represented instant when zones are
swapped, and performs every calculation locally without fixed-offset tables or
external services.

LCL Technical Details:

- HTML: Added time-zone-converter.html with date, minute-precision time,
  searchable From/To timezone controls, Swap zones, Reset, an on-demand DST
  occurrence selector, validation status, and a prominent converted result.
- Timezone Utility: Added the frozen, dependency-free LCLTimeZone API in
  lcl-timezone.js for supported-zone discovery, browser-zone defaults,
  wall-clock parsing, arbitrary-zone resolution, instant conversion, UTC
  offsets, short zone names, calendar-day comparison, and input formatting.
- IANA Data: Uses Intl.DateTimeFormat and Intl.supportedValuesOf("timeZone")
  where available. A compact fallback list retains UTC and major zones when
  native enumeration is unavailable; no offsets or daylight-saving schedules
  are hard-coded.
- Source-Zone Safety: Arbitrary wall-clock input is represented as validated
  numeric fields, never parsed as a browser-local Date. The utility samples
  actual source-zone offsets around the requested date, derives candidate
  instants, and round-trips each through Intl before accepting it.
- DST Gaps: A wall time with zero matching instants is rejected with the clear
  message that it does not exist because of a daylight-saving transition.
- DST Overlaps: A wall time with multiple matching instants exposes an explicit
  earlier/later selector. Offset and short-name details distinguish the two
  occurrences, and no result is displayed until the user chooses.
- Swap: Swap is enabled only for a valid resolved instant. It exchanges zones,
  rewrites the date/time fields from that same instant in the new source zone,
  and retains the matching overlap occurrence when applicable.
- Result Formatting: Displays the converted time, full weekday/date, readable
  destination, source and destination short names with UTC offsets, and the
  previous/same/next calendar-day relationship.
- Preferences: Reuses the established use24h LocalStorage compatibility key for
  result display and defaults to unambiguous 24-hour output when no preference
  exists. Converter inputs remain session-only.
- CSS: Added page-local dark calculator, form, action, ambiguity, status, and
  result styles matching Time Calculator and Date Calculator. lcl.css remains
  unchanged.
- Navigation and Sitemap: Added the requested Time Zone Converter tile and copy
  to index.html, added the page to sitemap.xml, and included exactly one shared
  accessible icon-only back link.
- SEO/Metadata: Added canonical, description, keywords, author, robots, Open
  Graph, Twitter, theme, color-scheme, and icon metadata for the new public page.
- Accessibility: Added explicit labels, status/live regions, visible focus,
  aria-invalid validation, descriptive visible actions, and a disabled Swap
  state when no valid instant exists.
- Tests: Added tests/timezone-utils.test.js for standard and DST-season
  New York/London conversions, Tokyo and previous-day boundaries, UTC,
  Kolkata, Kathmandu, gaps, overlaps, Swap, historical/future dates, offsets,
  parsing, supported zones, zero day difference, and invalid inputs.
- Documentation and Audits: Updated README.md, ARCHITECTURE.md, COMPONENTS.md,
  UI_RULES.md, site-audit.test.js, and docs-audit.test.js for the utility
  boundary, DST contracts, searchable controls, script ordering, sitemap,
  public-page count, and new test command.
- Privacy and Dark Mode: Added no API call, geolocation request, telemetry,
  remote runtime dependency, framework, light-mode rule, or unrelated-page
  behavior change.

Files Touched:

- time-zone-converter.html
- lcl-timezone.js
- tests/timezone-utils.test.js
- index.html
- sitemap.xml
- tests/site-audit.test.js
- tests/docs-audit.test.js
- README.md
- ARCHITECTURE.md
- COMPONENTS.md
- UI_RULES.md
- CHANGELOG.md

Testing Notes:

- Automated: `node tests/time-utils.test.js`,
  `node tests/duration-utils.test.js`, `node tests/date-utils.test.js`,
  `node tests/timezone-utils.test.js`, `node tests/site-audit.test.js`, and
  `node tests/docs-audit.test.js` all pass.
- Syntax and Source: `node --check` passes for lcl-timezone.js and all new or
  modified test files; the inline controller parses successfully, new source
  files contain ASCII text only, and `git diff --check` reports no errors.
- Browser Layout: Chrome headless at 1440x1000 confirms the compact two-column
  form, result prominence, cyan emphasis, shared back link, and footer.
- Browser Behavior: The interaction smoke test verified winter and summer
  New York/London conversion, EDT/BST offsets, New York-to-Tokyo next-day
  conversion, instant-preserving reverse Swap, spring gap rejection, explicit
  later fall-overlap selection, saved 12-hour preference reuse, invalid-zone
  handling, Reset, readable New York/Tokyo labels, and one visible result.
- Manual Follow-Up: Confirm native search/datalist and date/time control
  presentation in Chrome, Firefox, Edge, and Safari and verify live validation
  and ambiguity selection with a screen reader.

Risks & Edge Cases:

- Historical and future results are only as authoritative as the browser and
  operating system's installed IANA timezone data. Political rule changes
  after that data release cannot be predicted.
- Short timezone names are localized by Intl and may appear as abbreviations
  such as EDT/BST or as GMT offset forms depending on the browser's ICU data;
  the explicit UTC offset remains authoritative within that same database.
- Searchable datalist filtering and native date/time control presentation vary
  across browsers, though typed IANA identifiers remain directly valid.
- Source input years are intentionally limited to 1900 through 9999. Extreme
  boundary conversions that leave the Date Calculator's year range are not
  promised.
- Some zones have more complex historical changes than modern one-hour DST.
  Candidate matching uses the actual nearby Intl offsets rather than assuming
  a transition size, but coverage still depends on the installed zone data.
- Comparison mode remains a future extension; this change prioritizes the
  requested two-zone converter and keeps the utility API reusable for it.

---

Date: 2026-08-06
Short Title: Add Exact Date Calculator
Summary:

Added a compact Date Calculator for exact proleptic Gregorian date arithmetic,
including relative dates, date differences, calendar shifts, weekday lookup,
and recurring weekday patterns. Date-only values use immutable calendar records
and integer civil-day math so calculations do not depend on time zones or
daylight-saving transitions.

LCL Technical Details:

- HTML: Added date-calculator.html with five keyboard-accessible modes: Days
  From Now, Between Dates, Add/Subtract Calendar Time, Day of Week, and Pattern
  Finder. One calculator panel is visible at a time, with prominent live results
  and mode-scoped Reset actions.
- Gregorian Logic: Added the frozen LCLDate API in lcl-date.js for validated
  date-only records, ISO parsing and formatting, civil-day differences,
  calendar-day/week/month/year shifts, weekday lookup, and nth/last weekday
  patterns across years 1 through 9999.
- Timezone Safety: ISO date inputs are parsed manually and never passed to the
  JavaScript Date constructor. The page reads the browser's current local
  year, month, and day once for the From Now reference, then performs all date
  calculations with pure integer Gregorian math.
- Calendar Shifts: Month and year operations retain the source day when valid
  and otherwise clamp to the destination month's last valid day. The result
  panel unobtrusively identifies when clamping occurs.
- Broad Dates: Structured year, month, and day controls support historical and
  far-future weekday calculations, including March 2, 2743, without relying on
  browser-native date parsing for those modes.
- Pattern Finder: Supports first through fifth and last weekday occurrences;
  nonexistent fifth occurrences produce a clear no-match result.
- CSS: Added only page-local calculator layout, tab, form, validation, and
  result styles while reusing lcl.css tokens and shared back-link behavior.
  No shared CSS or unrelated page styling changed.
- Navigation and Sitemap: Added a Date Calculator card to the index.html tool
  grid and listed date-calculator.html in sitemap.xml. The new page includes
  exactly one accessible icon-only back link.
- SEO/Metadata: Added canonical, description, author, robots, Open Graph,
  Twitter, color-scheme, theme-color, and icon metadata for the new public page.
- Accessibility: Added labelled controls, tablist/tabpanel relationships,
  aria-selected state, arrow/Home/End tab navigation, visible focus treatment,
  aria-live results, validation status, and visible Reset actions.
- Storage and Dependencies: Added no LocalStorage keys, frameworks, external
  scripts, remote runtime dependencies, or time-zone functionality.
- Tests: Added tests/date-utils.test.js for leap-century rules, historical and
  far-future weekdays, date differences, forward/reverse shifts, month-end and
  leap-day clamping, weekday patterns, zero values, and invalid inputs.
- Documentation and Audits: Updated README.md, ARCHITECTURE.md, COMPONENTS.md,
  UI_RULES.md, site-audit.test.js, and docs-audit.test.js for the new page,
  utility boundary, date-only contract, documented clamp rule, sitemap entry,
  script ordering, and test command.
- Responsive Layout and Dark Mode: Uses a desktop-first min()/grid layout with
  safe narrow-screen wrapping, the existing dark-only visual language, and no
  light-mode media query.

Files Touched:

- date-calculator.html
- lcl-date.js
- tests/date-utils.test.js
- index.html
- sitemap.xml
- tests/site-audit.test.js
- tests/docs-audit.test.js
- README.md
- ARCHITECTURE.md
- COMPONENTS.md
- UI_RULES.md
- CHANGELOG.md

Testing Notes:

- Automated: `node tests/time-utils.test.js`,
  `node tests/duration-utils.test.js`, `node tests/date-utils.test.js`,
  `node tests/site-audit.test.js`, and `node tests/docs-audit.test.js` all pass.
- Syntax and Source: `node --check` passes for lcl-date.js and the new/modified
  test files; new HTML and JavaScript source files contain ASCII text only.
- Browser Layout: Chrome headless at 1440x1000 confirms the compact five-tab
  desktop layout, result prominence, back link, and footer.
- Browser Behavior: The interaction smoke test verified From Now calculation,
  forward and reverse differences, Today and Reset actions, January 31 and
  leap-day clamping, subtraction across month boundaries, historical and 2743
  weekday lookup, first/last/fifth weekday patterns, invalid leap-day handling,
  keyboard tab state, and exactly one visible panel.
- Manual Follow-Up: Confirm native date, number, and select control presentation
  in Chrome, Firefox, Edge, and Safari and verify live results with a screen
  reader.

Risks & Edge Cases:

- The public calculation range is intentionally years 1 through 9999. Native
  date-input presentation varies by browser, so broad-year lookup and pattern
  modes use structured numeric controls.
- The calendar model is the proleptic Gregorian calendar, including dates before
  a region's historical adoption of that calendar.
- The From Now reference is the browser's local calendar date captured at page
  load; a page left open across local midnight should be refreshed before use.
- Month and year arithmetic intentionally clamps invalid destination days, so
  January 31 plus one month can become February 28 or 29 and is not reversible
  in every sequence.

---

Date: 2026-08-06
Short Title: Expand Duration Unit Range
Summary:

Expanded Time Calculator duration math from nanoseconds through decades while
preserving the existing four-mode layout. Fixed units remain exact, decimal
inputs and large integer results use BigInt-backed rational calculations, and
months, years, and decades are visibly identified as Average Gregorian
approximations rather than exact calendar arithmetic.

LCL Technical Details:

- Shared Units: lcl-duration.js now owns one ordered frozen definition for
  nanoseconds, microseconds, milliseconds, seconds, minutes, hours, days, weeks,
  months, years, and decades; all five page selectors populate from that API.
- Fixed Durations: Nanoseconds through weeks use integer nanosecond factors.
- Average Gregorian Durations: One year is 365.2425 days, one month is one
  twelfth of that year, and one decade is ten average years. Conversions,
  interval calculations, and time shifts involving those units return
  approximation metadata.
- Precision: Decimal strings are parsed into BigInt rational values, allowing
  exact grouped integer output beyond Number.MAX_SAFE_INTEGER. Numeric
  compatibility fields remain for time-of-day rendering, unsafe Number inputs
  are flagged, and extreme magnitudes use scientific notation with display
  rounding metadata.
- JavaScript: Added the frozen LCLDuration.units table and
  convertDurationDetailed() API; expanded calculateIntervals(), shiftTime(),
  convertDuration(), and formatDuration() for the new range and exact text
  fields while preserving existing ordinary numeric behavior.
- Human Formatting: Large fixed durations decompose through weeks, days,
  hours, minutes, and seconds; subsecond values select milliseconds,
  microseconds, or nanoseconds instead of rounding to zero.
- HTML: Updated Intervals, Add/Subtract, and Convert to use the shared unit list.
  Duration Between Times remains unchanged because it has no duration-unit
  selector.
- CSS: Added only a muted page-local result-note style; the calculator layout,
  tabs, forms, spacing, result panels, colors, and shared lcl.css remain
  unchanged.
- Result Formatting: Large exact values use grouped decimal notation; genuinely
  extreme values use scientific notation. Approximate results use an
  unobtrusive approximation symbol and `Average Gregorian duration` note.
- Accessibility: Existing labelled selects, tab semantics, focus treatment,
  aria-live results, validation, and Reset controls are preserved; approximation
  notes are included in the live result panels.
- SEO/Metadata: Updated the Time Calculator description and keywords for the
  nanosecond-through-decade range.
- Tests: Expanded duration-utils.test.js for all unit ratios, both directions,
  fractional, zero, invalid, very large, very small, nanosecond precision,
  unsafe Number detection, human formatting, and approximation behavior.
- Audits: site-audit.test.js now verifies five shared-unit selectors populated
  from LCLDuration.units; docs-audit.test.js verifies the documented range,
  average-year constant, and approximation statement.
- Documentation: Updated README.md, ARCHITECTURE.md, COMPONENTS.md, and
  UI_RULES.md with the unit range, BigInt/rational boundary, Average Gregorian
  contract, shared selector source, formatting behavior, and future Date
  Calculator boundary.
- Navigation, Storage, and Dark Mode: No navigation, sitemap, LocalStorage,
  shared CSS, light-mode, framework, dependency, or unrelated-page behavior
  changed.

Files Touched:

- lcl-duration.js
- time-calculator.html
- tests/duration-utils.test.js
- tests/site-audit.test.js
- tests/docs-audit.test.js
- README.md
- ARCHITECTURE.md
- COMPONENTS.md
- UI_RULES.md
- CHANGELOG.md

Testing Notes:

- Automated: `node tests/time-utils.test.js`,
  `node tests/duration-utils.test.js`, `node tests/site-audit.test.js`, and
  `node tests/docs-audit.test.js` all pass.
- Syntax: `node --check` passes for lcl-duration.js and all modified test files.
- Browser Layout: Chrome headless at 1440x1000 confirms the existing compact
  four-tab design, form geometry, result prominence, footer, and back link.
- Browser Behavior: The interaction smoke test verified all five selectors have
  the ordered 11-unit list, exact grouped decade-to-nanosecond output,
  nanosecond-to-second output, millisecond human formatting, nanosecond interval
  counts, nanosecond time shifting, Average Gregorian interval/shift/conversion
  indicators, one visible panel, and unchanged Reset defaults.
- Manual Follow-Up: Confirm native number/select control presentation in Chrome,
  Firefox, Edge, and Safari and verify approximation notes with a screen reader.

Risks & Edge Cases:

- Callers that pass an unsafe JavaScript Number have already lost integer
  precision; the detailed API flags this. The page passes the input string so
  browser-entered integers retain exact rational conversion behavior.
- Human time-of-day display receives a Number compatibility value after exact
  modular arithmetic. This is sufficient for practical subsecond display, while
  exact conversion text remains BigInt-backed.
- Repeating decimal results are rounded for display and identified by metadata;
  their calculation remains rational internally.
- Months, years, and decades are duration averages only. Exact month-end,
  leap-day, and calendar-date behavior remains intentionally out of scope.

---

Date: 2026-08-06
Short Title: Add Practical Time Calculator
Summary:

Added a compact desktop-first Time Calculator with interval division,
same-day or midnight-crossing elapsed durations, add/subtract time shifts, and
day/hour/minute/second conversions. The feature uses a directly testable pure
calculation utility while keeping validation, tab behavior, and DOM rendering
inside the page controller.

LCL Technical Details:

- HTML: Added time-calculator.html with four keyboard-accessible tab panels,
  one visible calculator at a time, live result regions, sensible numeric and
  time inputs, mode-scoped Reset controls, canonical metadata, the shared
  icon-only back link, and the static current copyright footer.
- Hub: Added the Time Calculator card and requested description to the
  index.html tool grid without changing existing cards or clock behavior.
- CSS: Added page-local calculator tokens and compact tab, form, panel, result,
  validation, focus, and desktop-first grid rules; lcl.css was reused unchanged.
- JavaScript: Added the frozen LCLDuration API in lcl-duration.js for interval
  division, duration-between-times calculations, add/subtract wrapping with day
  offsets, unit conversions, and human-readable formatting. The page controller
  owns input parsing, immediate updates, error output, tab keyboard behavior,
  reset behavior, and LCLTime-based 12-hour result formatting.
- Validation: Non-finite and negative durations are rejected, interval sizes
  must be greater than zero, and time-of-day inputs must stay within one day.
- Storage: No LocalStorage keys or persistence behavior were added or changed.
- Navigation and Sitemap: Added time-calculator.html to sitemap.xml; the page
  contains exactly one accessible .lcl-back-link to index.html.
- SEO/Metadata: Added page-specific title, description, canonical, Open Graph,
  Twitter, author, robots, theme, color-scheme, and icon metadata.
- Accessibility: Added tablist/tabpanel relationships, aria-selected state,
  arrow/Home/End keyboard navigation, visible focus rings, labelled controls,
  aria-live result regions, validation status output, and an accessible Reset
  action with visible text.
- Documentation: Extended README.md, ARCHITECTURE.md, COMPONENTS.md, and
  UI_RULES.md for the new tool, pure utility boundary, mode selector, results,
  project structure, and test command.
- Tests: Added tests/duration-utils.test.js and extended the site and
  documentation audits for the twelfth public page, shared calculator script
  ordering, and README test coverage.
- Responsive Layout: Uses auto-fit grids and a min()/viewport wrapper to avoid
  horizontal overflow while retaining the desktop-first four-tab layout.
- Dark Mode: Uses only dark page tokens and the existing shared dark foundation;
  no light-mode media query or remote dependency was introduced.

Files Touched:

- time-calculator.html
- lcl-duration.js
- tests/duration-utils.test.js
- index.html
- sitemap.xml
- tests/site-audit.test.js
- tests/docs-audit.test.js
- README.md
- ARCHITECTURE.md
- COMPONENTS.md
- UI_RULES.md
- CHANGELOG.md

Testing Notes:

- Automated: `node tests/time-utils.test.js`,
  `node tests/duration-utils.test.js`, `node tests/site-audit.test.js`, and
  `node tests/docs-audit.test.js` all pass.
- Syntax and Scope: `node --check` passes for the new and modified JavaScript
  test files, new source files contain ASCII text only, and `git diff --check`
  reports no whitespace errors.
- Browser: Chrome headless at 1440x1000 rendered the compact desktop layout.
  The interaction smoke test verified tab switching, exactly one visible panel,
  10 hours / 45 minutes = 13 complete intervals with 15 minutes remaining,
  interval validation and Reset, midnight crossing, previous-day subtraction,
  and day-to-hour conversion.
- Manual Browser Follow-Up: Confirm native number, select, and time controls in
  Chrome, Firefox, Edge, and Safari; verify keyboard tab selection, focus rings,
  live result announcements, and the back link.

Risks & Edge Cases:

- Native time and number input presentation varies by browser, but calculations
  use normalized numeric seconds after page-local parsing.
- Equal start and end times intentionally produce zero elapsed duration; an end
  time earlier than the start is interpreted as crossing midnight once.
- Large add/subtract durations preserve multi-day offsets while displaying the
  wrapped time of day.
- Calculator state is intentionally session-only and resets on page reload.

---

Date: 2026-07-27
Short Title: Minimize Julian Date Labels
Summary:

Removed the redundant visible "Julian date:" prefix from the Main, Minimal,
and Preset Themes clocks. Each page now visibly renders only the ordinal
YYYY-DDD value while retaining its accessible explanation and existing local
midnight rollover behavior.

LCL Technical Details:

- HTML: index.html and clock.html retain their `julianDate` IDs, classes, and
  ordinal Julian-date aria-labels while their static placeholders and update
  assignments display only YYYY-DDD.
- Preset Themes: clock_presets.html retains the bold fourth statistic
  immediately after Time left, now with an aria-label on its containing element
  and no visible replacement prefix.
- JavaScript: Existing `LCLTime.formatJulianDate(now)` and
  `LCLTime.formatJulianDate(d)` calls remain the sole formatters; no calculation,
  Date creation, interval, settings, theme, storage, or import/export behavior
  changed.
- Tests: site-audit.test.js now verifies one julianDate element per clock,
  absence of the visible prefix, retained accessible labels, and Preset Themes
  statistics-row order.

Files Touched:

- index.html
- clock.html
- clock_presets.html
- tests/site-audit.test.js
- CHANGELOG.md

Testing Notes:

- Automated: Run `node tests/time-utils.test.js`, `node tests/site-audit.test.js`,
  `node tests/docs-audit.test.js`, `node --check tests/site-audit.test.js`, and
  `git diff --check`.
- Manual: Confirm each clock shows YYYY-DDD only, the accessible descriptions
  remain available, and existing clock, orientation, direction, settings, and
  theme behavior remains unchanged.

Risks & Edge Cases:

- The local ordinal-date formatter remains shared and unchanged; verify local
  midnight rollover during future browser smoke tests.
- This entry intentionally leaves the historical 2026-07-26 entry unchanged.

---

Date: 2026-07-27
Short Title: Documentation Accuracy Audit
Summary:

Updated project documentation to match the current static, client-side,
backend-free, local-first suite without changing application behavior. The
documentation now reflects the public-page contract, desktop-first direction,
shared utility boundary, compatibility-safe storage guidance, and implemented
tool features.

LCL Technical Details:

- README: Corrected the ten-tool Core Tools list, implemented clock, Preset
  Themes, Timer, and Stopwatch capabilities, planned-update claims, project
  structure, testing guidance, navigation wording, and copyright text.
- agents.md: Corrected the lowercase tracked filename, current icon-only
  `.lcl-back-link` navigation rule, metadata requirements, supported controller
  placement, desktop-first direction, LocalStorage compatibility contracts, and
  per-change changelog policy.
- Architecture and Components: Replaced unsupported offline/install claims,
  obsolete navigation and Dashboard descriptions, strict storage naming, and
  outdated component examples with current shared-foundation and page-controller
  guidance.
- UI Rules: Documented purpose-driven local colors, radii, glows, filled
  primary actions, asymmetric layouts, desktop-first testing, and static public
  copyright requirements.
- About: Corrected Main Clock work-hour wording, Preset Themes gear/Julian
  details, Stopwatch duration display, and removed empty Planned cards.
- Tests: Added the dependency-free `tests/docs-audit.test.js` to protect README
  sitemap-file coverage, known stale claims, lowercase agents.md naming,
  navigation, metadata, storage, desktop-first, and copyright documentation.

Files Touched:

- README.md
- agents.md
- ARCHITECTURE.md
- COMPONENTS.md
- UI_RULES.md
- about.html
- CHANGELOG.md
- tests/docs-audit.test.js

Testing Notes:

- Automated: Run `node tests/time-utils.test.js`, `node tests/site-audit.test.js`,
  `node tests/docs-audit.test.js`, `node --check tests/docs-audit.test.js`, and
  `git diff --check`.
- Manual: Documentation-only change; verify About's completed cards remain
  readable after empty Planned cards are removed. Desktop is the default review
  target; narrow-screen review is needed only for responsive changes.

Risks & Edge Cases:

- The documentation audit intentionally checks stable publishing and wording
  contracts rather than subjective prose quality.
- Historical entries remain unchanged; this new entry records the audit instead
  of extending the 2026-07-26 mega-entry.

---

Date: 2026-07-26
Short Title: Extend Shared Suite Foundation
Summary:

Added live ordinal Julian date displays to the main homepage and minimal clock view. The displays use local calendar values in YYYY-DDD format, not the astronomical Julian Day system, and update as part of each page's existing clock cycle; visible site footers now show 2025–2026, the Minimal Clock shares the homepage clock palette, its layout is now top-oriented with compact utility controls, and site metadata and document structure have been validated. Established dependency-free shared CSS and time-formatting foundations while keeping page-specific layouts and controllers independent. Standardized every public tool page on one shared, accessible icon-only return control and normalized all existing public copyright notices without changing page placement or behavior. The To Do page now keeps data actions with the planner selector and uses a concise informational footer; Timer Lab, Stopwatch Lab, FocusLine, and Task Planner now reuse the shared time-formatting foundation while preserving their page-local behavior and display semantics. Completed a sitemap-driven public-page metadata and content audit and added a dependency-free regression test for the suite's publishing contracts. Preset Themes now uses a clock-focused, top-oriented view with a compact settings gear and shared centered utility row while retaining its existing theme behavior and persisted data.

LCL Technical Details:

- HTML: index.html and clock.html place a compact, clearly labelled Julian date line between the current time and the rail; clock.html keeps the line outside the orientation-specific rail-and-label cluster.
- Shared CSS: Expanded lcl.css with the main/minimal clock design-token defaults and namespaced Julian date, time switch, marker appearance, day statistics, and work-hour classes; removed unnecessary !important declarations and the global forced-color suppression.
- Shared Back Link: Added `.lcl-back-link` to lcl.css for the suite's 38px by 38px icon-only home control, including a neutral border, page-accent hover, subtle background, inherited typography, and visible accent focus outline without global positioning or margins.
- CSS Migration: index.html and clock.html now use the shared tokens and classes while retaining all page-specific layout, rail geometry, orientation, controls, and responsive rules inline.
- CSS: clock.html now uses homepage-matching tokens for the background, foreground, muted text, accent, rail, rail border, ticks, labels, work-hour highlight, statistics, and cyan glowing marker; layout dimensions and orientation rules are unchanged.
- Layout: clock.html no longer vertically centers .wrap; responsive top padding positions the clock near the top while retaining centered, scrollable clock content.
- Controls: Replaced the wide customization summary with a compact gear and the full return link with a compact back arrow; the existing details panel, selectors, and persistence behavior remain intact.
- SEO/Metadata: index.html now has one charset and viewport declaration with a static homepage canonical URL; focus.html now has one charset and viewport declaration, plus corrected canonical and Open Graph URLs for focus.html.
- Web Manifest: Added site.webmanifest with standalone presentation, dark colors, site description, and the verified 32x32 profile.png icon.
- HTML Structure: Repaired todo.html navigation, header nesting, and closing wrapper without changing IDs, controls, scripts, or localStorage behavior.
- Sitemap: Added every homepage-linked public tool and page to sitemap.xml using absolute HTTPS URLs.
- Shared JavaScript: Added the frozen LCLTime API in lcl-time.js for hour labels, clock times, durations, and ordinal Julian dates, with browser and direct Node compatibility and no DOM, LocalStorage, event, or timer access.
- JavaScript Migration: index.html and clock.html load lcl-time.js before their independent inline controllers and pass use24h explicitly to shared formatting calls; each updateClock() still reuses one Date instance and the one-second intervals are unchanged.
- Multi-Clock Migration: multi-clock.html now loads lcl-time.js before its inline controller and uses LCLTime.formatClockTime() for fixed 24-hour HH:MM formatting; its page-specific helper continues to append zero-padded seconds for the unchanged HH:MM:SS display.
- Multi-Clock CSS: Removed the exact-match --cyan and --marker aliases and now uses the shared --accent token for links, clock titles, current-time readouts, marker color, and the shared back control; retained all page-specific card, rail, tick, glow, control, and text values.
- Multi-Clock Metadata: Removed duplicate charset and viewport declarations while preserving the canonical URL and all remaining SEO, social, icon, title, and description metadata.
- Multi-Clock Compatibility: Timezone calculations, dropdown contents and sorting, pinned zones, one-second card timers, stored data under jm5k_multi_clocks_v2, JSON import/export formats, editing, reordering, removal, and independent page control remain unchanged.
- Preset Themes Migration: clock_presets.html now loads lcl-time.js before its inline controller; 01-24 labels use LCLTime.formatHourLabel(), the current HH:MM portion uses LCLTime.formatClockTime(), and its narrow page helper continues to append zero-padded seconds.
- Preset Themes Julian Date: Added the local ordinal YYYY-DDD value immediately after Time left in the existing aria-live statistics row. The existing update() cycle reuses its current Date object with LCLTime.formatJulianDate(d), leaving all theme, settings, storage, and import/export behavior unchanged.
- Preset Themes Countdown: The DST-aware startOfDay/endOfDay calculation remains unchanged, while its clamped seconds-to-midnight value is formatted through LCLTime.formatDurationHMS() so 23-, 24-, and 25-hour local days remain supported.
- Preset Themes Compatibility: All 16 theme dictionaries, custom overrides, glow and label-offset behavior, panel state, reset behavior, import/export payload, and five LocalStorage keys remain unchanged.
- Preset Themes Footer: Synchronized the visible footer to © 2025–2026 jm5k without changing its styling or placement.
- Preset Themes Navigation: Replaced the visible return label with the established 38px by 38px back arrow while preserving the index.html destination; added matching aria-label and title text plus an accent focus-visible state.
- Preset Themes Layout: Reworked clock_presets.html into the Minimal Clock's top-oriented presentation: current time, rail, hour labels, and day statistics remain the closed-view focus, while the centered utility row holds the settings gear and back arrow.
- Preset Themes Settings: Moved the existing preset, display, theme-data, and custom-color controls behind the labelled gear; removed the redundant brand block and Collapse button without changing any field ID, option, default, event binding, theme dictionary, storage key, or import/export payload.
- Suite Navigation: Standardized clock.html, task-planner-lc.html, multi-clock.html, clock_presets.html, focus.html, stopwatch.html, timer.html, dashboard.html, todo.html, and about.html on exactly one dedicated `.lcl-back-link` arrow with the shared accessible name and tooltip; index.html remains the hub without a back control.
- Page-Local CSS: Removed obsolete return-anchor sizing, border, hover, glow, and focus rules from nine public tool pages while retaining every navigation container's existing placement and spacing.
- To Do Shared CSS: Added lcl.css before todo.css so todo.html can use the shared return component while preserving its page-specific tokens, layout, and control overrides.
- To Do Data Controls: Moved the existing Export and Import buttons plus hidden JSON file input into the header after the planner selector; shortened the labels, added descriptive tooltips, retained visible text and focus states, and preserved all IDs and bindings.
- To Do Footer: Removed the redundant Local Only pill and replaced the footer toolbar with concise local-storage and © 2025–2026 jm5k lines; the footer now contains no buttons, while task, import, export, planner, and LocalStorage behavior remain unchanged.
- Timer and Stopwatch Duration Formatting: stopwatch.html and timer.html now load lcl-time.js before their independent inline controllers and route duration display through LCLTime.formatDurationHMS().
- Compact Duration Adapters: Page-local formatDisplayDuration() adapters remove the leading 00: below one hour to retain MM:SS output, while one hour and above remain HH:MM:SS; flooring partial seconds and clamping negative values are handled by the shared formatter.
- Timer and Stopwatch Compatibility: Existing timer and stopwatch calculations, controllers, LocalStorage keys, saved object shapes, timing fields, sort settings, color controls, notifications, sound settings, and lifecycle behavior remain unchanged.
- Stopwatch Copy: Removed the duplicate header persistence sentence while retaining the toolbar-adjacent persistence hint.
- FocusLine Shared Formatting: focus.html now loads lcl-time.js before its independent inline controller. Its formatFocusDuration() adapter rounds and clamps through LCLTime.formatDurationHMS(), then preserves the existing total MM:SS display through 120 minutes; note timestamps retain their local YYYY-MM-DD HH:MM output through LCLTime.formatClockTime(..., true).
- FocusLine Local Clock: The browser-locale toLocaleTimeString() display, local-day progress calculation, and one-second cadence remain unchanged; removed the earlier duplicate local-clock initialization so the final setup section owns the sole interval and immediate update.
- FocusLine Compatibility: Pomodoro phases, controls, requestAnimationFrame loop, notifications, chime, keyboard shortcuts, history, notes, drafts, exports, ordering, all four FocusLine LocalStorage keys, footer, back arrow, layout, and styling remain unchanged.
- Task Planner Shared Formatting: task-planner-lc.html now loads lcl-time.js before its independent inline controller. Its page-local minute adapter delegates ordinary clock output to LCLTime.formatClockTime(), while preserving clamping, rounding, and the Task Planner-specific 24:00 end-of-day boundary; rail labels now use LCLTime.formatHourLabel().
- Task Planner Shared Switch: Replaced the duplicate page-local 12/24-hour switch CSS and markup with lcl-time-switch, lcl-switch-track, and lcl-switch-label. A narrow page override preserves the existing muted label color, dimensions, thumb, cyan checked state, native checkbox, accessible name, title, and behavior.
- Task Planner Compatibility: Natural-language duration wording and native HH:MM time-input formatting remain local. Zone logic and colors, marker inversion and glow, 15-second ticker, templates, sanitization, sorting, all three Task Planner LocalStorage keys, import/export structure and filename, footer, back arrow, layout, and styling remain unchanged.
- About Metadata: Removed duplicate charset and viewport declarations; corrected canonical and og:url to https://linearclocklab.com/about.html; replaced copied homepage descriptions and social titles with page-specific About metadata while preserving theme, manifest, icons, and AboutPage structured data.
- About Content: Updated the current-suite summary and verified tool sections for the Main and Minimal clocks, Task Planner, Multi-Clock, Clock Colors, FocusLine, Stopwatch, Timer, Dashboard, and To Do Lists. Documented ordinal Julian YYYY-DDD displays and the static, dependency-free, client-side, local-first, analytics-free architecture without adding tool-page links.
- To Do Metadata: Added the missing page-specific description, author, robots, canonical, theme, color-scheme, Open Graph, and Twitter metadata while preserving the existing title, deferred controller, layout, and behavior.
- Site Audit: Added dependency-free tests/site-audit.test.js, which derives public pages from sitemap.xml and verifies sitemap uniqueness and file coverage, homepage tool-card coverage, core/social metadata and URLs, shared back navigation, visible copyright text, local asset existence, and lcl-time.js ordering on migrated pages.
- Public Page Audit: All 11 sitemap-listed pages now pass the required metadata, navigation, copyright, local-asset, sitemap, and shared-script checks.
- Tests: Added 25-hour duration coverage confirming 90000 seconds formats as 25:00:00.
- Tests: Added dependency-free Node assertions for Julian dates, 12/24-hour clock formatting, hour labels, duration formatting, negative clamping, and API freezing.
- Documentation: Updated agents.md, ARCHITECTURE.md, COMPONENTS.md, UI_RULES.md, and README.md to define the hybrid shared-foundation/page-controller boundary and phased migration rules; navigation documentation now defines one `.lcl-back-link` per public spoke, page-specific container placement, accessible icon-control requirements, clarity-first label minimization, and existing-public-notice copyright rules.
- LocalStorage: No keys added or changed; the existing 12/24-hour preference behavior remains unchanged.
- Footer: Every sitemap-listed public page now visibly contains © 2025–2026 jm5k without JavaScript generation; page-specific surrounding text, functional controls, and legal files remain unchanged.
- SEO/Metadata: Corrected About metadata, completed To Do metadata, and verified every public canonical and og:url against sitemap.xml; no dark-mode styling changed.
- Accessibility: The new value has an explicit ordinal YYYY-DDD Julian-date aria-label.
- Accessibility: The gear and back arrow have descriptive aria-label and title attributes, with visible keyboard focus states.

Files Touched:

- index.html
- clock.html
- clock_presets.html
- lcl.css
- lcl-time.js
- tests/time-utils.test.js
- tests/site-audit.test.js
- agents.md
- ARCHITECTURE.md
- COMPONENTS.md
- UI_RULES.md
- about.html
- focus.html
- multi-clock.html
- task-planner-lc.html
- stopwatch.html
- timer.html
- dashboard.html
- todo.html
- todo.css
- sitemap.xml
- site.webmanifest
- README.md
- CHANGELOG.md

Testing Notes:

- Automated: Run node tests/time-utils.test.js and node --check for lcl-time.js, the test file, and extracted inline scripts; the test suite covers all required Julian-date, clock, hour-label, and duration cases.
- Multi-Clock Automated: Compile the extracted multi-clock.html controller, validate HTML structure and script ordering, confirm one charset and viewport declaration, verify shared accent migration, and confirm storage/JSON compatibility constants remain unchanged.
- Multi-Clock Manual: Exercise UTC, America/New_York, America/Los_Angeles, Europe/London, and Asia/Tokyo clocks; verify ticking, offsets, progress, labels, ordering, removal, persistence, import/export, empty state, return navigation, footer, and unchanged visual appearance.
- Preset Themes Automated: Compile the extracted clock_presets.html controller, validate HTML structure and script ordering, confirm all shared formatting calls, verify all 16 themes and five LocalStorage keys remain, and run the 25-hour duration assertion.
- Preset Themes Julian Date Validation: Confirm julianDate occurs once after timeLeft, uses LCLTime.formatJulianDate(d) in update(), and adds no local formatter or Date creation.
- Preset Themes Manual: Verify the closed top-oriented clock, one-second clock/countdown updates, DST-safe progress, marker and rail appearance, every preset and custom control behind the gear, persistence, reset behavior, import/export compatibility, navigation, and the synchronized footer.
- Preset Themes Layout Automated: Confirm the hidden settings panel retains all original control IDs, defaults, theme dictionaries, storage keys, import/export hooks, 96 rail ticks, and the single update interval; syntax-check the extracted controller and validate the compact utility controls.
- Preset Themes Accessibility: Tab to the back arrow and confirm its accent focus ring, 38px by 38px target, accessible name, tooltip, and index.html destination.
- Suite Navigation Automated: Audit every sitemap-listed public spoke for exactly one dedicated index.html anchor using `.lcl-back-link`, the required aria-label and title, and arrow-only visible content; confirm index.html has no back control and no conflicting page-local anchor styles remain.
- Suite Copyright Automated: Confirm every sitemap-listed public page visibly contains exactly one © 2025–2026 jm5k notice and no visible 2025-only jm5k notice remains.
- Suite Navigation Manual: Open every sitemap-listed page at desktop and mobile widths; verify arrow placement, current-page accent hover, visible keyboard focus, the 38px square target, index.html destination, footer content, functional controls, and forced-colors usability.
- To Do Automated: Confirm the preserved Export, Import, and hidden file-input IDs occur exactly once inside .header-actions; confirm the footer has no buttons and renders the required two informational lines.
- To Do Manual: Verify desktop and narrow header wrapping, button tooltips and keyboard focus, planner switching, export filename and payload, import picker and replacement confirmation, persisted task data, board layout, and non-sticky footer spacing.
- Timer and Stopwatch Automated: Run shared utility tests, syntax-check the shared utility and both extracted inline controllers, verify compact duration values at zero, minute, hour, and negative boundaries, and confirm the two pages load lcl-time.js before their controllers.
- Timer and Stopwatch Manual: Verify duration transitions, controls, sorting, colors, rails, persistence, paused-on-reload behavior, completion handling, footers, and back arrows without changing the existing application lifecycle.
- FocusLine Automated: Run the shared utility tests, syntax-check the shared utility and extracted focus.html controller, validate total-MM:SS duration outputs and half-second rounding, verify fixed 24-hour note timestamps, confirm a single local-clock interval and immediate initialization, and audit the unchanged storage keys, export structures, local-time formatter, and animation-frame loop.
- FocusLine Manual: Verify all Pomodoro controls and phase durations, progress, auto-advance, chime, notifications, shortcuts, today's total, one-second locale local clock, notes and timestamp insertion, drafts, searches, note actions, exports, persistence, footer, back arrow, and unchanged layout.
- Task Planner Automated: Run the shared utility tests, syntax-check the shared utility and extracted task-planner-lc.html controller, verify 12/24-hour output including 24:00, confirm shared hour labels and switch classes, and audit the unchanged duration helper, native time inputs, storage keys, template JSON, export filename, and 15-second ticker.
- Task Planner Manual: Verify templates, custom zones, current/next summaries, marker color and position, 12/24-hour persistence and labels, native time editing, import/export, keyboard-accessible switch behavior, footer, back arrow, and unchanged desktop/mobile layout.
- Site Audit Automated: Run node tests/site-audit.test.js after public HTML, sitemap, shared local asset, navigation, copyright, or metadata changes; run node tests/time-utils.test.js as well when shared time code or a migrated time page changes.
- Manual: Load index.html and clock.html at desktop and mobile widths; confirm current-time updates, marker movement, statistics, 12/24-hour toggle, clock.html horizontal/vertical orientations, and forward/backward directions remain correct.
- Visual: Compare index.html and clock.html to confirm matching clock palette values, including the cyan marker and glow in both Minimal Clock orientations.
- Layout/Controls: Verify desktop, narrow mobile, and short-height layouts remain top-oriented and scrollable; open the gear panel, change orientation/direction, tab to both utility icons, and follow the back arrow to index.html.
- Validation: Confirm modified HTML structure, sitemap XML, and manifest JSON are valid; verify each sitemap URL maps to an existing public file and no stale focusline.html or Liquid canonical references remain.
- Footer: Confirm every public page visibly contains © 2025–2026 jm5k.
- Browser: Smoke test in Chrome, Firefox, Edge, and Safari.

Risks & Edge Cases:

- The value follows the local calendar date. Date.UTC subtraction avoids daylight-saving off-by-one errors; verify rollover at local midnight. The minimal clock's Julian date remains independent of its orientation, direction, and time-format settings.
- The expanded utility panel reserves vertical space so it does not overlap the footer on narrow viewports.
- FocusLine: The compact adapter depends on the frozen shared duration formatter retaining its HH:MM:SS contract; its local conversion intentionally restores total minutes and preserves rounded countdown behavior above 59 minutes.
- Task Planner: The page adapter intentionally owns the 24:00 boundary because a 24-hour day endpoint is not a general clock-time value; verify that it remains distinct from 12:00 PM in 12-hour mode after future shared-utility changes.
- Site Audit: The dependency-free checker intentionally uses tolerant, case-insensitive HTML matching rather than a parser dependency; keep static metadata and asset references in ordinary HTML tags so regressions remain detectable.
- Removing forced-color suppression allows the operating system to adapt colors in high-contrast modes; browser forced-colors behavior should be included in future accessibility smoke tests.
- Multi-Clock remains intentionally responsible for timezone conversion, state, card intervals, and import/export behavior; only pure HH:MM formatting is shared.
- Preset Themes retains its independent theme, custom override, persistence, and controller logic; only pure time formatting is shared.
- The icon-only home control depends on its aria-label and title for a textual name; keep both synchronized if the destination wording changes.
- The shared back-link component intentionally owns only anchor presentation; page-local navigation containers retain positioning so top-, header-, fixed-, and bottom-oriented controls do not shift.
- To Do header controls retain the existing IDs so their event bindings remain location-independent; verify compact actions do not crowd the title at narrow widths.
- The page-local duration adapters intentionally retain compact sub-hour output; keep timer and stopwatch algorithms independent of the shared pure formatter.

---

Date: 2025-12-12
Short Title: Added todo.html, todo.css, todo.js
Summary:

Introduced a new To Do module to Linear Clock Lab, providing a local-only way to capture, organize, and reorder actionable items by urgency, intent, and time context. The module supports multiple planners (Work, Home, Event), quadrant-based prioritization (Now, Next, Planned, Back Burner), manual ordering independent of due dates, pinning with visual emphasis, and JSON import/export. Styling aligns with the existing LCL dark theme, and all data is stored locally with no external dependencies.

Date: 2025-11-26
Short Title: Remove 00 hour label
Summary:

- Removed the 00 hour label from clock_presets.html to eliminate crowding with 01 while keeping the remaining labels aligned under the 24-hour rail.

LCL Technical Details:

- HTML/JS: Hour labels now render 01-24 only; positioning logic and offset control remain, with the first label starting at 01.
- CSS: Removed the 00-specific transform override; existing muted styling and end-label handling remain intact.
- Navigation/SEO: No changes.
- Accessibility/Responsive: Label offset control and persistence unchanged; spacing improved at the left edge.

Files Touched:

- clock_presets.html
- CHANGELOG.md

Testing Notes:

- Manual: Load clock_presets.html, verify labels start at 01, remain centered on ticks, and offset control still applies/persists; confirm 24 aligns at the rail end.
- Browser: Smoke in Chrome/Firefox/Edge/Safari.

Risks & Edge Cases:

- Low risk; ensure left-edge visibility on narrow viewports after removing 00.

---

Date: 2025-11-26
Short Title: Expand hour label offset range
Summary:

- Extended the clock_presets hour-label offset range so users can fine-tune alignment up to +3 and increased spacing between 00 and 01 while keeping other labels centered on their ticks.

LCL Technical Details:

- HTML: Label offset control now allows values up to 3; hour-label row unchanged beneath the rail.
- CSS: First label applies a slightly larger negative adjustment so 00 stays separated from 01 when offsets are positive.
- JavaScript: Offset clamping now supports -3 to 3; persistence and tick alignment logic remain intact.
- Navigation/SEO: No changes.
- Accessibility/Responsive: Muted monospace labels preserved; control styling matches existing inputs.

Files Touched:

- clock_presets.html
- CHANGELOG.md

Testing Notes:

- Manual: Load clock_presets.html, set Label offset near 1–3, and verify 00 is distinct from 01 while all labels align with hour ticks; reload to confirm persistence.
- Browser: Smoke in Chrome/Firefox/Edge/Safari.

Risks & Edge Cases:

- Low risk; check extreme offsets on narrow viewports to ensure labels remain readable and aligned.

---

Date: 2025-11-26
Short Title: Refine 00-hour label spacing in presets
Summary:

- Adjusted the first hour label in clock_presets.html so 00 no longer crowds 01 when using the label offset control, while keeping all labels aligned to their ticks.

LCL Technical Details:

- HTML/CSS: clock_presets hour-label row retains existing structure; first label now applies a slight negative offset to preserve spacing when offsets are positive.
- JavaScript: No changes to label generation or persistence; offset control still drives the shared --label-offset variable stored in localStorage.
- Navigation/SEO: No changes.
- Accessibility/Responsive: Muted monospace labels maintained; layout unchanged elsewhere.

Files Touched:

- clock_presets.html
- CHANGELOG.md

Testing Notes:

- Manual: Load clock_presets.html, set Label offset to 1, and confirm 00 is separated from 01 while other labels stay centered on hour ticks; verify persistence on reload.
- Browser: Smoke in Chrome/Firefox/Edge/Safari.

Risks & Edge Cases:

- Low risk; check left edge on narrow screens to ensure 00 remains visible with offsets applied.

---

Date: 2025-11-26
Short Title: Add presets label offset control
Summary:

- Added a UI fine-tune control to shift 00-24 hour labels under the preset rail, with live updates and persisted offset via localStorage.

LCL Technical Details:

- HTML pages updated: clock_presets.html controls now include a Label offset number input; hour-label row remains beneath the rail.
- CSS: Hour labels use a shared --label-offset variable applied via transforms; control styling extends existing input rules.
- JavaScript: Hour labels still align to hour ticks with half-hour correction; new offset is applied through a single property, saved/loaded from localStorage, and updated on input.
- Navigation/SEO: No changes.
- Accessibility/Responsive: Muted monospace labels; minimal control footprint alongside existing sliders/buttons.

Files Touched:

- clock_presets.html
- CHANGELOG.md

Testing Notes:

- Manual: Load clock_presets.html; adjust Label offset and confirm labels remain centered on hour ticks, shifting consistently; reload to verify persistence across themes and viewports.
- Browser: Smoke in Chrome/Firefox/Edge/Safari.

Risks & Edge Cases:

- Low risk; verify extreme offset values do not cause overlap on very narrow screens.

---

Date: 2025-11-26
Short Title: Correct presets hour label positions
Summary:

- Shifted 24-hour labels left to center each 00-24 label on its hour tick instead of the half-hour, keeping ticks and marker aligned.

LCL Technical Details:

- HTML pages updated: clock_presets.html retains the hour-label row beneath the rail for 00-24 labels.
- CSS: Hour labels keep muted styling while absolute positioning remains; edge transforms handled inline for bounds.
- JavaScript: Label positions now subtract a half-hour offset (except edges) and set edge transforms so labels sit on hour ticks; tick grid/marker math unchanged.
- Navigation/SEO: No changes.
- Accessibility/Responsive: Labels stay monospace/muted; layout and sizing unchanged.

Files Touched:

- clock_presets.html
- CHANGELOG.md

Testing Notes:

- Manual: Load clock_presets.html; verify labels 00-24 center on hour ticks (no half-hour drift) across themes and viewports.
- Browser: Smoke in Chrome/Firefox/Edge/Safari.

Risks & Edge Cases:

- Low risk; confirm edge labels stay visible and aligned on narrow screens.

---

Date: 2025-11-26
Short Title: Fix presets hour label alignment
Summary:

- Centered the 24-hour labels under the preset rail ticks to remove drift and keep labels, ticks, and marker aligned across the bar.

LCL Technical Details:

- HTML pages updated: clock_presets.html retains the hour-label container below the rail for 00-24 labels.
- CSS: Hour labels now use absolute positioning with start/end adjustments so each label centers on its hour tick while keeping muted styling.
- JavaScript: Labels are placed at hour/24 percentage offsets (00-24); tick grid and marker math remain unchanged.
- Navigation/SEO: No changes.
- Accessibility/Responsive: Labels stay monospace/muted; container height and spacing align with existing layout.

Files Touched:

- clock_presets.html
- CHANGELOG.md

Testing Notes:

- Manual: Load clock_presets.html; verify labels 00-24 sit centered on corresponding hour ticks and stay readable across themes and widths.
- Browser: Smoke in Chrome/Firefox/Edge/Safari.

Risks & Edge Cases:

- Low risk; check that labels do not overlap on very narrow viewports and remain aligned at both edges.

---

Date: 2025-11-26
Short Title: Add presets rail hour labels
Summary:

- Added a 24-hour label row under the preset themes rail so clock_presets aligns its tick marks with readable hour text.

LCL Technical Details:

- HTML pages updated: clock_presets.html now includes an hour-label container below the rail with 00–24 labels.
- CSS: Added .hour-labels flex layout with muted styling to align labels across the rail width.
- JavaScript: Populate 25 zero-padded hour labels (00–24) after tick creation; no changes to marker math or timers.
- Navigation/SEO: No changes.
- Accessibility/Responsive: Labels use existing muted palette and flex spacing within the wrap.

Files Touched:

- clock_presets.html
- CHANGELOG.md

Testing Notes:

- Manual: Load clock_presets.html; verify labels 00–24 render beneath the rail, align with ticks, and remain readable across themes.
- Browser: Smoke in Chrome/Firefox/Edge/Safari.

Risks & Edge Cases:

- Low risk; confirm label row does not wrap on narrow viewports.

---

Date: 2025-11-26
Short Title: Add Task Planner link and card
Summary:

- Added inline access to the full minimal clock and repointed the hub card to the Task Planner Linear Clock with concise Now/Not Now messaging.

LCL Technical Details:

- HTML pages updated: index.html now includes a helper link under the 12/24h toggle pointing to clock.html and repurposes the former Minimal Clock card to task-planner-lc.html with a new title/description.
- CSS/JS: No changes to rail behavior, toggle logic, or marker/stats updates.
- Navigation: Hub highlights Task Planner entry; other cards remain unchanged.
- SEO/meta: No updates.
- Accessibility/Responsive: Link uses existing base styling; layout unchanged.

Files Touched:

- index.html
- CHANGELOG.md

Testing Notes:

- Manual: Load index.html; click the inline clock link to open clock.html; click the Task Planner card to open task-planner-lc.html; confirm other cards stay the same.
- Browser: Smoke in Chrome/Firefox/Edge/Safari.

Risks & Edge Cases:

- Minimal risk beyond link destinations; no functional logic altered.

Follow-Up Suggestions (Optional):

- Consider adding a brief Task Planner highlight near the hub intro.

---

Date: 2025-11-26
Short Title: Planner UI and copy updates
Summary:

- Improved Task Planner UI with live time display, format helper, grouped color options, corrected footer symbol, and refreshed description copy.

LCL Technical Details:

- HTML/CSS: Added accent current time display and muted format helper near rail; ensured rail layout remains full width; corrected footer to use &copy;.
- JavaScript: Added time display and format helper updates tied to render, ticker, and format toggle; color selects now use semantic optgroups without changing tokens or storage keys.
- Content: Updated meta description and lead paragraph with new messaging.
- Navigation/SEO: Meta description updated only for task-planner-lc.
- Accessibility/Responsive: New labels reuse existing muted styling; no structural changes elsewhere.

Files Touched:

- task-planner-lc.html
- CHANGELOG.md

Testing Notes:

- Manual: Load task-planner-lc.html; confirm current time display matches 12h/24h toggle, format helper text updates, rail spans expected width, optgroup selections persist, and footer shows ©.
- Browser: Smoke in Chrome/Firefox/Edge/Safari.

Risks & Edge Cases:

- Time display relies on client clock; incorrect system time affects accuracy.
- Dropdown grouping should preserve selections; verify localStorage values remain unchanged.
- Rail/label layout may compress on very narrow screens; check mobile.

Follow-Up Suggestions (Optional):

- Add a reset-to-defaults control for templates and clamp font sizes for narrow viewports if needed.

---

Date: 2025-11-26
Short Title: Fix planner rail and labels
Summary:

- Adjusted Task Planner rail width and label formatting to match the main clock style, ensuring even spacing and clean hour markers.

LCL Technical Details:

- HTML/CSS: task-planner-lc.html bar height tuned to clock-standard sizing; label row uses evenly spaced spans over 95% width.
- JavaScript: Added hour-label formatter respecting 12h/24h toggle and renderLabels now outputs whole-hour markers (0/24 or 1-12) without :00.
- Navigation/SEO: No changes.
- Accessibility/Responsive: Label spacing now mirrors clock layout for clarity.

Files Touched:

- task-planner-lc.html
- CHANGELOG.md

Testing Notes:

- Manual: Open task-planner-lc.html; confirm bar spans the expected width; labels are evenly spaced numbers (12h/24h) without :00; rail marker still tracks current time.
- Browser: Smoke in Chrome/Firefox/Edge/Safari.

Risks & Edge Cases:

- Label density may compress on very narrow screens; rail still scales via 95% width.
- No logic changes to zones; existing localStorage data should remain unaffected.

Follow-Up Suggestions (Optional):

- Consider responsive font-size clamp for labels if further density tuning is needed.

---

Date: 2025-11-26
Short Title: Add Task Planner Linear Clock
Summary:

- Added a dedicated task-planner-lc page with 24-hour zone rail, template switching, now/next summaries, and per-template editing with persistence.

LCL Technical Details:

- HTML: New task-planner-lc.html mirrors clock layout with intro, template selector, time-format toggle, rail + ticks, now/next panel, zone list, and zone editor.
- CSS: Inline :root includes existing core tokens plus required --zone-\* palette; rail/segment/marker styles follow clock-family patterns with subtle glow highlighting.
- JavaScript: Inline logic loads/saves templates via lcl-taskplanner-templates/active-template/timeformat keys, formats minutes-based times for 12h/24h, renders contiguous zone segments, computes now/next summaries, and supports add/edit/delete with normalization.
- Navigation: Includes LCL back link to index.html.
- SEO/meta: Standard head block with canonical/social tags and dark-mode enforcement link to lcl.css.
- Accessibility/Responsive: Uses aria labels on controls, percent-based rail width, auto-fit grids for summaries and editor rows, and minute-level ticker for updates.

Files Touched:

- task-planner-lc.html
- CHANGELOG.md

Testing Notes:

- Manual: Load task-planner-lc.html on desktop/mobile; switch templates and confirm zones render and persist after reload; toggle 12h/24h and verify labels, zone list, and now/next reflect selection.
- Browser: Smoke test in Chrome, Firefox, Edge, Safari.
- Behavior: Confirm marker aligns with current time, current/next zone highlighting updates at least each minute, and add/edit/delete actions re-render and store to localStorage.

Risks & Edge Cases:

- User-supplied zone times rely on client clock; incorrect system time skews highlights.
- Templates with overlapping or identical start times rely on sort order; users may need to adjust times for clarity.
- New localStorage data may conflict if keys were previously used for other experiments.

Follow-Up Suggestions (Optional):

- Add validation hints for overlapping zones and an explicit reset-to-defaults control per template.

---

Date: 2025-11-22
Short Title: Clarify changelog separators
Summary:

- Updated agent rules to mandate `---` dividers between changelog entries for readability; log reflects this guidance.

LCL Technical Details:

- Documentation: AGENTS.md now requires separator lines between changelog entries; CHANGELOG.md entry added to record the rule change.
- HTML/CSS/JS: No changes.

Files Touched:

- AGENTS.md
- CHANGELOG.md

Testing Notes:

- Docs-only change; no runtime testing required.

Risks & Edge Cases:

- None.

Follow-Up Suggestions (Optional):

- Continue using `---` separators when adding future entries.

---

Date: 2025-11-22
Short Title: Add changelog separators
Summary:

- Inserted visual separators between changelog entries to improve readability.

LCL Technical Details:

- Documentation: Added `---` divider lines between entries in CHANGELOG.md.
- HTML/CSS/JS: No changes.

Files Touched:

- CHANGELOG.md

Testing Notes:

- Docs-only change; no runtime testing required.

Risks & Edge Cases:

- None.

Follow-Up Suggestions (Optional):

- Keep using divider lines when adding future entries for clarity.

---

Date: 2025-11-22
Short Title: Add head/meta checklist
Summary:

- Documented a quick smoke checklist to keep head/meta blocks consistent across future pages.

LCL Technical Details:

- Documentation: AGENTS.md gained a head/meta smoke checklist covering charset, viewport, color-scheme/theme-color, lcl.css link, SEO/OG/Twitter, icons, and script placement.
- HTML/CSS/JS: No changes.

Files Touched:

- AGENTS.md
- CHANGELOG.md

Testing Notes:

- Docs-only change; no runtime testing required.

Risks & Edge Cases:

- None; informational addition only.

Follow-Up Suggestions (Optional):

- Use the checklist during code reviews for new or updated pages.

Date: 2025-11-22
Short Title: Enforce dark theme assets
Summary:

- Added unified dark-theme head entries across tool pages, introduced shared lcl.css for global background/foreground enforcement, removed light-mode overrides, documented current design/architecture, and refreshed badges.

LCL Technical Details:

- HTML: Added color-scheme/theme-color meta tags and lcl.css link to index.html, about.html, clock.html, clock_presets.html, dashboard.html, focus.html, multi-clock.html, stopwatch.html, timer.html.
- CSS: Created lcl.css with global dark enforcement and forced-colors guard; removed @media (prefers-color-scheme: light) blocks from about.html and focus.html.
- JavaScript: No changes.
- Tokens: No new tokens; global enforcement uses existing --bg/--fg variables.
- Navigation: No changes.
- SEO/meta: Added color-scheme + theme-color meta entries to the updated pages.
- Accessibility/Responsive: Improved consistency in dark contrast and forced-colors handling.
- Documentation: Added lcl.md design/style/architecture guide; updated README badge set with CSS shield.

Files Touched:

- index.html
- about.html
- clock.html
- clock_presets.html
- dashboard.html
- focus.html
- multi-clock.html
- stopwatch.html
- timer.html
- lcl.css
- lcl.md
- README.md
- CHANGELOG.md

Testing Notes:

- Manual: Load each updated HTML page to confirm dark theme persists (including on light-mode systems) and lcl.css loads correctly.
- Visual: Verify forced-colors handling and absence of light-mode overrides on about.html and focus.html.
- Automated: Not run.

Risks & Edge Cases:

- Browser caching could delay pickup of new lcl.css.
- Ensure no CDN blocks access to lcl.css when served statically.
- Verify no duplicate meta tags cause unexpected overrides in older browsers.

Follow-Up Suggestions (Optional):

- Add a simple smoke checklist to verify head/meta consistency across future pages.
- Date: 2025-11-26
  Short Title: Simplify Task Planner Next panel
  Summary:

- Simplified the Task Planner “Next” section to show only the upcoming block name and its start time, removing countdown text.

LCL Technical Details:

- HTML/JS: task-planner-lc.html Next panel now renders next zone name plus start time using existing formatTime helper; all countdown/duration strings removed.
- Navigation/SEO: No changes.
- Accessibility/Responsive: No layout changes; display text trimmed for clarity.

Files Touched:

- task-planner-lc.html
- CHANGELOG.md

Testing Notes:

- Manual: Load task-planner-lc.html; confirm Now panel unchanged; Next panel shows only name and start time (no countdown); verify 12h/24h toggle updates the Next start time format.
- Browser: Smoke in Chrome/Firefox/Edge/Safari.

Risks & Edge Cases:

- Minimal; depends on correct next zone detection; formatTime still driven by toggle state.

Follow-Up Suggestions (Optional):

- None.

---

Date: 2025-11-26
Short Title: Improve Task Planner marker visibility
Summary:

- Updated the Task Planner current-time marker to a high-contrast white neon style for consistent visibility across all zone colors.

LCL Technical Details:

- CSS: task-planner-lc.html #marker now uses white background with dual white/blue glow for universal contrast; dimensions and positioning unchanged.
- HTML/JS: No logic or structure changes.
- Navigation/SEO: No changes.

Files Touched:

- task-planner-lc.html
- CHANGELOG.md

Testing Notes:

- Manual: Load task-planner-lc.html and verify the current-time marker remains visible over all zone colors.
- Browser: Smoke in Chrome, Firefox, Edge, Safari.

Risks & Edge Cases:

- None expected; glow intensity remains subtle but brighter contrast may vary slightly on very bright displays.

Follow-Up Suggestions (Optional):

- None.

---

Date: 2025-11-26
Short Title: Invert Task Planner time marker
Summary:

- Updated the Task Planner rail marker to invert the active zone color and apply a fixed white glow for consistent contrast across all zone palettes.

LCL Technical Details:

- JavaScript: Added helpers to read zone token colors, invert them, and apply the inverted color to the marker background with a white glow fallback; marker color now refreshes with current zone updates.
- CSS: Marker box-shadow simplified to a single white glow while retaining size/position.
- HTML/Layout: No structural changes.

Files Touched:

- task-planner-lc.html
- CHANGELOG.md

Testing Notes:

- Manual: Load task-planner-lc.html; confirm marker tracks current zone position and visibly contrasts against all zone colors; verify fallback accent when no zone active.
- Browser: Smoke in Chrome, Firefox, Edge, Safari.

Risks & Edge Cases:

- Non-hex token values would fall back to accent; ensure tokens remain hex-based.
- If no current zone is detected, fallback marker styling appears instead of inverted color.

Follow-Up Suggestions (Optional):

- Consider adding a tiny status note when fallback color is in use (not implemented here).

---

Date: 2025-11-26
Short Title: Add dedicated workday end zone color
Summary:

- Introduced a `--zone-workend` token and applied it to the Workday “workday ends” block so evening transitions no longer reuse neighboring colors.

LCL Technical Details:

- Added `--zone-workend` token to task-planner-lc.html :root palette and to UI_RULES.md zone palette spec with guidance.
- Updated defaultTemplates().Workday to assign `--zone-workend` to “workday ends” while keeping other evening blocks on break/evening tokens.
- Documented approved palette expansion and usage guidelines for work-to-personal boundaries.

Files Touched:

- task-planner-lc.html
- UI_RULES.md
- CHANGELOG.md

Testing Notes:

- Clear `lcl-taskplanner-templates` in localStorage or use a fresh profile; open task-planner-lc.html, select Workday, and confirm “workday ends” displays a distinct color between work and dinner.
- Verify Now/Next and rail markers still identify current/next zones correctly.

Risks & Edge Cases:

- Users with customized templates retain their stored colors until reset/import.
- Palette expansion is limited to the documented `--zone-workend`; no other new tokens should be introduced.

---

Date: 2025-11-26
Short Title: Add JSON Export/Import for Task Planner
Summary:

- Added backup/restore controls so Task Planner templates can be exported to and imported from JSON without changing other planner behavior.

LCL Technical Details:

- HTML/JS: task-planner-lc.html now includes Export (Blob download) and Import (FileReader) controls in the zone editor; imported data is sanitized with existing helpers, saved to localStorage, and re-rendered.
- Data model: Templates retained the same JSON structure (name, colorToken, startMinutes) and use existing sanitizeTemplate logic; active template falls back to Workday or first available if missing.
- Layout/Styling: Uses existing .btn and muted styles; no new tokens added.

Files Touched:

- task-planner-lc.html
- CHANGELOG.md

Testing Notes:

- Manual: Export templates and confirm a .json downloads; modify a zone in the JSON and re-import; verify templates update, renderAll refreshes, and active template selection remains valid.
- Browser: Smoke in Chrome/Firefox/Edge/Safari.

Risks & Edge Cases:

- Malformed or non-hex token colors are sanitized; invalid JSON aborts import without saving.
- Missing/extra templates or empty imports fall back to existing defaults; active template may switch to Workday or first valid entry if current is absent.

---

Date: 2025-11-26
Short Title: Break up Workday evening color wall
Summary:

- Recolored Workday evening defaults so “workday ends,” “dinner,” and “evening activities” no longer form a single color wall, improving visual clarity per palette rules.

LCL Technical Details:

- Updated defaultTemplates().Workday colorToken assignments: “dinner” now uses --zone-break while neighboring blocks remain --zone-evening to avoid triple repetition.
- Ensured no three consecutive distinct zones share the same token in Workday defaults; other templates already avoided color walls.
- Confirmed adherence to approved Zone Color Palette tokens without changing times or structures.

Files Touched:

- task-planner-lc.html
- CHANGELOG.md

Testing Notes:

- Clear lcl-taskplanner-templates in localStorage or use a fresh profile; load task-planner-lc.html and select Workday to verify distinct colors for “workday ends,” “dinner,” and “evening activities.”
- Confirm Now/Next highlights still track the correct zones and marker behavior is unchanged.

Risks & Edge Cases:

- Users with customized templates in localStorage will retain their colors until they reset or import defaults.
- No logic changes; only default color assignments adjusted.

---

Date: 2025-11-26
Short Title: Align Task Planner hour labels with rail
Summary:

- Fixed the Task Planner hour labels to use the same 0–24 scale as the rail ticks and marker, eliminating the one-hour visual shift.

LCL Technical Details:

- Updated the hour label loop in task-planner-lc.html to generate labels from 0 through 24, matching the rail’s time scale.
- Adjusted formatPlannerHourLabel to keep 24h labels as simple integers (no leading zeros) while retaining 12h formatting aligned to the same positions.
- Ticks and marker logic remain unchanged; only label generation now matches the existing 0–24 rail scale.

Files Touched:

- task-planner-lc.html
- CHANGELOG.md

Testing Notes:

- Load task-planner-lc.html and confirm the marker aligns with the corresponding hour label on the rail (e.g., at 14:23 the marker sits under the 14 label in 24h mode).
- Toggle between 12h/24h modes to verify formatting changes but label positions/count stay consistent.

Risks & Edge Cases:

- Future changes to tick or marker positioning must keep label generation aligned to the same 0–24 scale.
- Users familiar with the previous off-by-one labels may notice the shift; behavior is now correct.

---

Date: 2025-11-26
Short Title: Fix Task Planner rail label alignment
Summary:

- Aligned Task Planner hour labels with the rail’s 0–24 scale so labels, ticks, and marker share the same positions as the original minimal clock.

LCL Technical Details:

- Updated task-planner-lc.html label generation to produce 25 labels (0–24) in sync with the rail scale and format them without leading zeros in 24h mode.
- Ensured bar and label row use matching min(95%, 980px) widths to mirror the original minimal clock’s alignment.
- Retained marker/tick positioning logic; only label alignment and width reference were adjusted.

Files Touched:

- task-planner-lc.html
- CHANGELOG.md

Testing Notes:

- Load task-planner-lc.html and index.html; in 24h mode at a known time (e.g., 14:23), verify the marker sits under the corresponding “14” label on both clocks.
- Toggle 12h/24h modes to confirm only label text changes while positions stay aligned.

Risks & Edge Cases:

- Future rail or tick spacing changes must keep label generation on the same 0–24 scale and width reference.
- Users may notice a slight shift from the previous misaligned labels, but this reflects correct behavior.

---

Date: 2025-11-26
Short Title: Zero-pad Task Planner hour labels
Summary:

- Updated the Task Planner Linear Clock to zero-pad 24-hour labels (00–24), matching the original minimal clock’s visual format while keeping alignment and marker behavior unchanged.

LCL Technical Details:

- Updated the 24-hour branch of formatPlannerHourLabel in task-planner-lc.html to return two-digit, zero-padded hour labels (00–24).
- Kept label count, positions, ticks, and marker alignment intact on the existing 0–24 rail.
- Left 12-hour mode logic unchanged; only the 24-hour label text formatting was adjusted.

Files Touched:

- task-planner-lc.html
- CHANGELOG.md

Testing Notes:

- Load task-planner-lc.html in 24-hour mode and verify labels show as 00 01 02 … 23 24.
- Confirm the marker still aligns with corresponding hour positions (e.g., 14:23 near label 14).
- Toggle between 12h and 24h and verify only label text changes.

Risks & Edge Cases:

- Future label-format changes must preserve zero-padding in 24-hour mode to stay consistent with index.html.
- Label count/layout must remain unchanged to keep alignment with ticks and marker.

---

Date: 2025-11-26
Short Title: Zero-pad Task Planner 12h labels
Summary:

- Updated the Task Planner Linear Clock 12-hour labels to use two-digit, zero-padded formatting (01–12) for consistency with the minimal clock while leaving 24h labels unchanged.

LCL Technical Details:

- Adjusted the 12-hour branch of formatPlannerHourLabel in task-planner-lc.html to pad hour labels to two digits (01–12).
- Kept the 24-hour branch as-is (00–24) and left label counts/positions unchanged so ticks and marker alignment remain intact.
- No changes to ticks, marker positioning, or template data.

Files Touched:

- task-planner-lc.html
- CHANGELOG.md

Testing Notes:

- Load task-planner-lc.html and switch to 12-hour mode; verify labels render as 01 02 03 … 11 12.
- Switch back to 24-hour mode and confirm labels remain 00 01 02 … 23 24; marker alignment should be unaffected.
- Confirm marker alignment against labels in both modes (e.g., 2 PM near label 14 in 24h and 02 in 12h).

Risks & Edge Cases:

- Future label-format changes must preserve zero-padding in both modes; altering label counts or positions would misalign ticks/marker.

---

Date: 2025-11-26
Short Title: Fix Task Planner marker offset
Summary:

- Corrected the Task Planner marker math so it aligns with true time-of-day, matching the minimal clock’s rail behavior in both 12h and 24h modes.

LCL Technical Details:

- Updated marker positioning in task-planner-lc.html to use the same fraction-of-day placement as clock.html, removing the prior offset while leaving ticks and labels unchanged.
- No changes to label formatting, tick generation, or template data; only marker positioning logic was adjusted.

Files Touched:

- task-planner-lc.html
- CHANGELOG.md

Testing Notes:

- Load clock.html and task-planner-lc.html side by side; verify markers align at the same positions for the same system time across morning, midday, and evening.
- Toggle 12h/24h modes in the Task Planner and confirm marker position stays consistent while labels only change text.

Risks & Edge Cases:

- Future changes to rail width or tick math must keep marker placement on the same 0–24 fraction to avoid drift.
- DST/timezone depends on browser Date; no new handling was added.

---

Date: 2025-11-26
Short Title: Added Task Planner section to About page
Summary:

- Inserted a Task Planner documentation block into about.html before the copyright section; no other sections were modified.

LCL Technical Details:

- Added a new Task Planner section with completed/planned lists in about.html, maintaining existing section styling and layout.
- No changes to scripts, styles, or other content.

Files Touched:

- about.html
- CHANGELOG.md

Testing Notes:

- Load about.html and verify the Task Planner section appears above Copyright & License with consistent styling.

Risks & Edge Cases:

- None; content-only addition.

---
