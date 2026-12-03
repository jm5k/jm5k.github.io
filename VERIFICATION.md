# Linear Clock Lab Verification

## Time Calculator guide: 2026-12-03

- Added a static four-mode explanation, three worked examples, and three
  native expandable answers below the existing calculator and before its
  footer. Uses existing page tokens and matches the Date Calculator guide.
  Calculation scripts, controls, metadata, and navigation are unchanged.
- PASS: duration-utils, time-utils, site-audit (15 pages), docs-audit, inline
  script syntax, and guide placement/three-example/three-answer assertions.
- PASS: Eleven assertions against LCLDuration verify the documented interval
  count/remainder/exact count (2.5 hours / 20 minutes = 7, 10 minutes, 7.5),
  overnight duration (23:30-01:15 = 6300 seconds), 14:45 + 95 minutes =
  16:20/same day, 1.5 hours = 90 minutes, equal clock times = 0, 23:30 +
  2 hours = 01:30/next day, and 1 average Gregorian year = 365.2425 days.
- NOT RUN: Browser visual, narrow-window, keyboard, and screen-reader
  acceptance. Check that the calculator remains prominent, example columns
  wrap without clipping, and answers expand with visible keyboard focus.
- No server, commit, push, deployment, or measured search effect.

## Homepage explanation preview: 2026-12-03

- Added one small heading and a single static paragraph below the twelve
  existing hub cards and before the motto/footer. Uses existing foreground/
  muted tokens, a 780px maximum width, and no new panel, links, or controls.
- PASS: time-utils, moon-utils, moon-calendar, site-audit (15 public pages),
  docs-audit, inline script syntax, and source placement/content assertions.
  Site audit retains the twelve-card hub contract. Clock scripts, existing
  clock/card CSS, metadata, and navigation were not changed.
- NOT RUN: Browser visual acceptance or narrow-window rendering. Owner should
  open index.html locally and review the short section below the cards.
  Interactive/visual acceptance remains with the owner; no server was started.
- Local preview only: no commit, push, deployment, or search-impact measurement.

## Date Calculator guide: 2026-12-03

- Added static usage guidance, three worked examples, and three native
  expandable answers below the calculator, before the footer. Existing mode
  panels, inputs, calculations, metadata, and scripts are unchanged.
- PASS: date-utils, site-audit (15 public pages), docs-audit, inline script
  syntax, and source placement below the calculator.
- PASS: Executed eight assertions against LCLDate for the documented results:
  Dec 3-25, 2026 = 22 days; Jan 1, 2027 + 90 days = Apr 1; Feb 1-Mar 1 =
  29 days in 2028 and 28 in 2027; Jan 31, 2027 + 1 month = Feb 28;
  Feb 29, 2028 + 1 year = Feb 28, 2029; adjacent dates = 1, same date = 0.
- NOT RUN: Browser visual, narrow-window, keyboard, and screen-reader acceptance.
  Confirm the calculator remains first, examples wrap without overflow, and
  all three answers open/close with keyboard and show visible focus.
- No development server, commit, push, or deployment. Search traffic effects
  are unmeasured. The documented overnight Today limitation remains F08.

## Automated checks

## Search metadata refresh: 2026-12-03

- Updated titles, meta descriptions, and Open Graph/Twitter titles and
  descriptions for all 15 sitemap-listed pages. Copy describes existing
  capabilities; calendar wording remains evergreen.
- PASS: All 14 tests/*.test.js suites, including site-audit and docs-audit.
- PASS: Compared each edited head with its pre-edit snapshot: only the six
  intended metadata values and incidental blank-line whitespace changed.
  All titles and social previews match reviewed copy. Descriptions are unique
  and 144-159 characters; this is an editorial choice, not a Google limit.
- NOT RUN: Browser/social-platform preview acceptance, deployment, search
  recrawl, ranking, click-through, or traffic measurement. No commit/push.
- Owner reports Search Console is already configured and traffic is minimal,
  mostly bots. No Search Console export or account was accessed; no independent
  diagnosis of traffic quality or keyword demand was made.
- Guidance consulted: [Google title links](https://developers.google.com/search/docs/appearance/title-link)
  and [search snippets](https://developers.google.com/search/docs/appearance/snippet).

### Available commands

Run these dependency-free checks from the repository root with Node.js:

    node tests/time-utils.test.js
    node tests/moon-utils.test.js
    node tests/moon-calendar.test.js
    node tests/duration-utils.test.js
    node tests/date-utils.test.js
    node tests/timezone-utils.test.js
    node tests/timezone-select-utils.test.js
    node tests/site-audit.test.js
    node tests/docs-audit.test.js

The [README testing section](README.md#-testing) describes coverage. Follow
agents.md for change-specific required checks.

## Initial review results: 2026-11-21

- PASS: time, duration, date, timezone, and timezone-selector utility suites.
- PASS: site audit covering 14 public pages, metadata, navigation, copyright,
  sitemap, and local assets.
- FAIL: documentation audit stops at tests/docs-audit.test.js:70 because the
  agents.md navigation example uses a literal arrow instead of `&larr;`.
  Later assertions are unverified until that failure is resolved.
- PASS: live homepage content retrieved from https://linearclocklab.com/;
  its tool directory agrees with the local homepage directory.
- NOT RUN: rendered desktop appearance, cross-browser compatibility, keyboard
  and screen-reader acceptance, timers, notifications, and storage persistence.
  Reading the live page does not establish interactive behavior.

## Manual acceptance

The user performs interactive and visual acceptance. For a changed tool, open
the page on desktop, exercise its controls and boundary cases, check keyboard
focus and labels, and verify reload persistence when applicable. Compare in
Chrome, Edge, Firefox, and Safari as available. Run narrow-window/mobile checks
only when the task affects responsive behavior.

Historical verification beyond existing changelog entries has not yet been
established in this file. No development server was started during this review.

## Moon Phases implementation: 2026-11-21

- PASS: node tests/moon-utils.test.js. Twelve independent USNO UTC fixtures
  spanning January, June/July, and December 2026 agree within 0.003 cycles and
  one percentage point of illumination at the primary phases. Daily continuity
  and numeric bounds checked for 1900, 2000, 2024, 2026, and 2100. Geometry
  branches, invalid inputs, and frozen API records checked.
- PASS: node tests/moon-calendar.test.js. Actual inline controller executed in
  an in-memory DOM surface: 365/366 valid dates, 1900/2100 century exceptions,
  current/previous/next/direct year controls, year bounds, today marker,
  one tab stop, arrow/Home/End navigation, March-to-February clamping, and
  date-rollover focus preservation. This is a unit check, not browser acceptance.
  Also passed with TZ=Pacific/Kiritimati and TZ=America/Los_Angeles.
- PASS: node tests/time-utils.test.js for the changed homepage consumer.
- PASS: node tests/site-audit.test.js for 15 public pages, required metadata,
  navigation, local assets, copyright, lunar utility order, one homepage moon
  entry, one About card, and the preserved twelve-card homepage directory.
- PASS: node tests/docs-audit.test.js. The earlier literal-arrow example mismatch
  was corrected in agents.md and UI_RULES.md using the existing &larr; convention.
- PASS: modified inline controllers parse with Node's vm.Script.
- NOT RUN: rendered desktop/narrow-window layouts, real-browser keyboard and
  screen-reader behavior, hover/focus appearance, or cross-browser acceptance.
  No application, development server, or browser was started for this feature.
- NOT RUN: publication. All changes remain local; no Git operation performed.

Manual acceptance: on Home confirm the phase icon sits beside the Julian date,
its tooltip names the phase, and clicking opens the calendar without a new hub
card. Check the About card and calendar home arrow. Try leap/non-leap years,
1900/2100 limits, direct entry, keyboard navigation, today's highlight, legend,
and daily details. At narrow widths, confirm scrolling stays within the calendar.

The calendar uses local-noon estimates and Northern Hemisphere icon orientation;
the homepage uses the current instant. No precise event-time accuracy or
independent historical/future accuracy across the full year range is claimed.

## All-page maintenance review: 2026-11-21

Scope: all 15 repository HTML pages, their controllers, seven standalone JS
assets, shared styles, publishing contracts, and current documentation. Current
browser behavior was checked against MDN references below. This is a source and
automated logic review, not rendered-browser acceptance or a deployed/source
version comparison. A web retrieval of Home returned cached content; it does
not establish deployment freshness.

### Verification executed

- PASS: all nine tests/*.test.js suites, executed directly with Node.
- PASS: all 13 inline controllers in the 15 HTML pages parsed with vm.Script;
  About has no controller and To Do uses its external controller. All seven
  standalone JS assets parsed successfully.
- FAIL (targeted behavior): F02, F04, F05, F06 (malformed saved preference),
  F07, F09, and F10 reproduced by executing extracted source functions or their
  exact date arithmetic in isolated Node contexts. F01's raw-markup construction
  was reproduced with an inert test string; no browser exploit was executed.
- Source-confirmed: F03's animation-frame scheduling, F04's stale offset labels,
  F06's unguarded storage calls, F08's captured Today value, and F11's stale text.
  The F08 Today handler was executed against its captured startup date and
  returned that old date. Real-browser midnight/hidden-tab testing was NOT RUN.
- NOT RUN: visual, interactive, screen-reader, cross-browser, or mobile checks;
  no app/server started, dependency installed, Git operation, or application fix.

### Page coverage

All pages passed the metadata, navigation, copyright, sitemap, and local-asset
audit. Finding IDs below identify additional issues beyond those contracts.

| Page | Additional review outcome |
| --- | --- |
| index.html | F06: malformed shared preference stops initialization |
| clock.html | F06: same startup vulnerability |
| clock_presets.html | F06, F07: storage guards and DST rail mismatch |
| multi-clock.html | F04: host-zone reinterpretation and stale offsets |
| task-planner-lc.html | F06: unguarded saved-state reads/writes |
| focus.html | F03, F05, F06; frequent settings writes noted below |
| timer.html | F03, F09: background completion and input validation |
| stopwatch.html | No additional correctness finding established; browser/sleep acceptance remains unverified |
| time-calculator.html | Utility tests and source review found no additional confirmed defect |
| date-calculator.html | F08: stale Today reference after midnight |
| time-zone-converter.html | Utility tests and source review found no additional confirmed defect; accuracy depends on browser/OS timezone data |
| moon-phases.html | F10: rare skipped civil-date normalization |
| dashboard.html | F01, F06, F11: imported markup, persistence, older quick-add list |
| todo.html / todo.js | F02, F06: date normalization and storage availability |
| about.html | F11: wording about leaving Timer is too broad |

### Findings and recommended corrections

These are review recommendations, not authorization to implement or redesign.
P1 = fix first; P2 = ordinary correctness/reliability; P3 = lower-impact edge
case or maintenance. Line references identify the reviewed source snapshot.

1. **F01 / P1 - Dashboard interprets imported titles and URLs as markup.**
   dashboard.html:504-514 interpolates model.title and model.url into innerHTML;
   the importer at line 828 accepts tiles without field/protocol validation and
   saves before rendering. A title containing an image tag remains executable
   markup rather than text, consistent with MDN's documented injection risk.
   A crafted imported layout could execute same-origin script and access local
   suite data. Build text/attributes through DOM properties, validate tile shape
   and allowed URL schemes, and validate before replacing saved state. No actual
   script execution or data access was attempted.
2. **F02 / P1 - To Do due dates move backward.** todo.js:186-193 parses an ISO
   date-only string as a timestamp, then reads local fields. Under
   America/New_York, actual normalizeDateString calls produced
   2026-11-21 -> 2026-11-20 -> 2026-11-19 -> 2026-11-18. Task creation, editing,
   export (line 297), and import reuse the helper, so repeated backups can shift
   dates repeatedly. Preserve and validate date-only fields using the existing
   Gregorian utility. Do not guess a bulk correction for already-shifted data.
3. **F03 / P2 - Timer and FocusLine completion depend on animation frames.**
   timer.html:464-487 and focus.html:362-369 check expiry only in
   requestAnimationFrame. Browsers generally pause these callbacks in hidden
   tabs/iframes, delaying completion sounds, notifications, and phase changes
   until the page is active. Separate deadline bookkeeping from animation,
   reconcile on visibility changes, and describe background/sleep limitations;
   changing to setInterval alone cannot guarantee asleep/closed-page alarms.
4. **F04 / P2 - Multi-Clock reinterprets foreign wall times in the host zone.**
   multi-clock.html:165-171 formats target-zone fields then constructs a local
   Date. With host America/New_York and instant 2026-03-08T02:30Z, UTC should
   show 02:30 but the function returns 03:30 because local 02:30 does not exist
   on that date. Render numeric zone fields directly, following the converter's
   existing approach. Separately, header offsets (line 235) and dropdown offsets
   (line 194) are built once; tickClock (line 343) never refreshes them after a
   DST change. Refresh date-sensitive labels as offsets change.
5. **F05 / P2 - FocusLine can count the same work block twice.** With
   auto-advance off, finishPhase (focus.html:407) leaves completed elapsed state;
   start (line 372) resumes at the completed duration and finishes it again.
   Extracted source functions reproduced 25 + 25 recorded minutes from one
   completed block followed by Start. Define an explicit completed-state action
   that advances/resets once and prevents duplicate history credit.
6. **F06 / P2 - Stored-setting failures can disable otherwise local tools.**
   index.html:376 and clock.html:401 throw SyntaxError on malformed use24h JSON,
   before initializing their clocks. Unguarded storage access also occurs in
   FocusLine saveTimer, Task Planner active/format reads, Clock Colors initial
   reads, Dashboard saves, and To Do active-planner reads/saves. Storage can be
   blocked or writes can fail. Guard access, validate shapes, preserve existing
   key contracts, and keep usable in-memory state when persistence is unavailable.
7. **F07 / P2 - Clock Colors' marker drifts from its hour labels on DST days.**
   clock_presets.html:333-342 uses actual elapsed time divided by a 23/25-hour
   day while its rail labels use equal wall-clock hour spacing. On New York's
   2026-03-08 at noon, the marker is at 47.83% rather than the noon position,
   50%. Keep wall-clock placement separate from an actual-time-to-midnight
   statistic, or explicitly label and redesign the scale if elapsed time is
   intended. Do not silently change the clock-family time convention.
8. **F08 / P2 - Date Calculator's Today becomes yesterday.**
   date-calculator.html:484-485 captures today and todayIso only during startup;
   From Now reuses that reference, and the Today button (line 769) assigns the
   captured ISO date. Recalculate the current local date for those operations
   or refresh it on date/visibility changes, preserving explicit user inputs.
9. **F09 / P2 - Timer accepts negative durations despite input limits.**
   timer.html:293-295 checks only whether totalMs is truthy; Add is a click
   handler rather than a validated form submission. Executing addTimer with
   -1 minute creates a timer with totalMs=-60000. Validate finite, nonnegative
   component values and a positive finite total before creating a timer.
10. **F10 / P3 - Moon calendar can duplicate a historical skipped date.**
    moon-phases.html:159-160 constructs local noon and checks only the month.
    Under Pacific/Apia, 2011-12-30 normalizes to December 31 (the skipped civil
    day), passes the month test, and uses December 31's label/phase for row 30.
    Validate all returned date fields and show an unavailable-local-date state,
    or choose a clearly documented fallback instant. The current-year ordinary
    date behavior is unaffected by this rare historical case.
11. **F11 / P3 - Older documentation and discovery lists need reconciliation.**
    !CONTRIBUTORS.md:40-42 still says all controllers are inline and lcl.css only
    enforces dark mode; line 135 requires universal mobile checks, conflicting
    with the newer hybrid/desktop-first rules. About:427 says leaving Timer
    pauses it; the implementation promises paused restoration after reload,
    not a general tab-switch pause. Dashboard's quick-add list (line 321 onward)
    contains six older tools and omits newer calculators and other existing
    tools; Custom URL still works. Updating that list is optional, and the
    approved Moon Phases icon/About-only discovery must remain intact.

Performance follow-up (source-observed, not benchmarked): FocusLine updateUI
(focus.html:435-441) writes settings synchronously on every running animation
frame. Save settings on changes or debounce writes instead; this is separate
from reliable deadline handling.

### Current primary references

- [MDN Date parsing and local/UTC interpretation](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)
- [MDN requestAnimationFrame hidden-tab behavior](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame)
- [MDN background timer throttling](https://developer.mozilla.org/en-US/docs/Web/API/Window/setTimeout)
- [MDN innerHTML injection considerations](https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML)
- [MDN localStorage availability and exceptions](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)

These browser behaviors are longstanding; no verified recent browser change
requires replacing the static architecture, adding frameworks, or installing
dependencies. Existing date/timezone utilities provide useful patterns for
repairing older page-local logic. Passing tests do not cover every listed case.

## P1 repairs after checkpoint: 2026-11-21

Checkpoint 88af717 was committed and pushed successfully to origin/main before
these repairs. The owner authorized F01 and F02; other review findings remain
open. The owner subsequently authorized committing and pushing these repairs
as a separate checkpoint. Hosting deployment was not checked or claimed.

- F01 RESOLVED LOCALLY: Dashboard uses static tile markup and DOM properties
  for titles and iframe URLs. Inline validators cover load/import/Add/Edit,
  HTTP(S)/relative URLs, finite tile geometry, and unique IDs. Invalid imports
  are rejected before persistence or active-state changes. Storage failure on
  import also preserves the prior active layout. Invalid saved layouts are not
  rendered or automatically rewritten during load.
- F02 RESOLVED LOCALLY: To Do loads the existing Gregorian utility before its
  deferred controller. Canonical date-only values are validated and formatted
  without conversion through a timestamp. Explicit ISO timestamp inputs retain
  their earlier local-date interpretation; invalid dates return null. No bulk
  saved-data correction, key rename, or export-format change is performed.
- PASS: node tests/dashboard-safety.test.js. Actual inline validators, renderer,
  Edit, saved-layout loader, and Import handler executed with recording DOM and
  storage doubles. Covered literal malicious-looking titles, unsafe schemes,
  relative/external HTTP(S) URLs, malformed/duplicate tile data, rejected edits,
  invalid mixed imports, storage failure, valid import/reload, and no automatic
  overwrite of invalid saved data. No browser payload was executed.
- PASS: node tests/todo-dates.test.js. Actual normalization, creation, editing,
  export, and import helpers checked in America/New_York, America/Los_Angeles,
  UTC, Pacific/Kiritimati, and Pacific/Apia. Covered leap/invalid dates, DST dates,
  year bounds, Samoa's skipped historical local date, legacy import shapes,
  explicit timestamps, and ten repeated backups per zone without date drift.
- Site audit now enforces a single deferred lcl-date.js before deferred todo.js.
- PASS: all eleven Node test suites after implementation and documentation
  updates. Dashboard's complete inline controller and todo.js syntax checks
  passed. Diff whitespace check passed with Windows CR-at-EOL accounted for.
- NOT RUN: browser visual/interactive acceptance, real iframe loading, malicious
  script execution, deployment, or existing-user-data migration.

Manual acceptance: create/edit Dashboard tiles with quoted names; export/reimport
a normal layout; confirm an invalid URL/import shows an error without replacing
the current layout. Add/edit a To Do due date and repeat export/import; confirm
the selected date stays fixed. Existing potentially shifted dates require user
review against their original intended dates, not an automatic correction.

## Homepage time size: 2026-11-21

- Changed only the homepage time display from 1.6rem to 2.4rem via the local
  --home-time-size token, to balance the Julian date and moon row beneath it.
- PASS: time-utils, site-audit (15 pages), moon-utils, and moon-calendar suites.
- NOT RUN: visual browser acceptance; user should check the larger time above
  the existing centered date/moon row in both 12-hour and 24-hour modes.
- Local change only; no Git or deployment operation performed for this update.

## Minimal Clock moon and time size: 2026-11-21

- Matched the approved Home time size at 2.4rem using --clock-time-size.
- Added a centered Julian-date/moon row above the existing rail cluster. The
  moon links to the lunar calendar, uses LCLMoon SVG geometry, and refreshes
  once per minute with matching title/accessible label and visible focus.
- PASS: time-utils, site-audit (15 pages), moon-utils, moon-calendar, and
  docs-audit suites; complete Minimal Clock inline controller syntax.
- NOT RUN: rendered browser acceptance. Check horizontal/vertical rails,
  forward/backward direction, 12/24-hour mode, tooltip, keyboard focus, lunar
  calendar link, and Home return control. Clock calculations are unchanged.
- Local change only; no commit, push, server, or deployment for this update.

## Minimal Clock visible heading: 2026-11-21

- Removed the visible page label above the time by making the existing H1
  screen-reader only. It no longer occupies layout space above the readout.
- PASS: time-utils, site-audit, moon-utils, moon-calendar, and docs-audit suites.
- NOT RUN: visual and screen-reader browser acceptance. No Git or deployment
  operation performed; this remains a local change.

## Clock display checkpoint: 2026-11-21

The owner accepted the larger Home/Minimal Clock time displays, Minimal Clock
moon link, and removal of its visible heading, then authorized commit and push.
The five relevant checks passed for these changes. Hosting deployment and
independent cross-browser acceptance remain unverified.

## Timer and FocusLine repair batch: 2026-11-21

Owner-approved scope: F03 independent completion checks and catch-up, F05
once-only FocusLine work credit, F09 Timer input validation, and reducing
FocusLine settings writes. Implemented locally; no Git operation or publication
was performed for this batch. F04/F06/F07/F08/F10 and the remaining F11 items
remain open. About's Timer reload wording was corrected as part of this work.

- PASS: all twelve Node suites, including tests/timer-focus.test.js, plus complete
  inline-controller syntax for timer.html and focus.html.
- PASS: actual complete Timer and FocusLine controllers executed in isolated
  DOM/storage/clock doubles. No animation callback was allowed; performance.now
  remained frozen while Date.now advanced, modeling a suspension gap.
- PASS: Timer's independent 250ms interval, visibilitychange/focus/pageshow
  registrations, hidden expiry, delayed-callback catch-up, once-only alerts,
  pause-between-ticks accuracy, paused elapsed gaps, resume/reset, repeated
  Resume All, saved-field compatibility, and paused reload restoration.
- PASS: negative, zero, fractional, nonfinite, nonnumeric, out-of-range seconds,
  and unsafe numeric totals are rejected before adding state; inline validation
  marks the inputs, invalid Add preserves its label, and a valid 1m59s entry
  creates the expected 119000ms timer.
- PASS: FocusLine hidden completion credits 25 minutes once at the original
  deadline; repeated checks, lifecycle events, and direct duplicate completion
  attempts do not add credit. Start next advances to a new phase. Pause/resume,
  reset, paused partial-work Skip, and running duration edits preserve expected
  progress. Auto-advance prepares one paused next phase with no unattended
  cycle backfill. Reload restores a paused Work phase and saved preferences.
- PASS: 100 running checks produce no FocusLine timer-settings writes. Checkbox
  preference changes each save once while paused. Notes persistence is unchanged.
- NOT RUN: real-browser throttling/sleep, audio/notification permission and
  autoplay behavior, live visual/accessibility/cross-browser acceptance, or
  deployment. No app/server or dependency installation was used.

Manual acceptance: start short timers, switch tabs, return after expiry, and
confirm one alert and a stopped row. Try Pause All, Resume All, Reset, reload,
negative/fractional inputs, and seconds above 59. In FocusLine, complete work
with Auto-advance off, press Start next, and confirm the total does not double;
also check normal auto-advance, Skip, paused/resumed progress, settings changes,
and saved checkbox preferences after reload.

Limits: intervals can still be throttled or suspended. Deadlines are runtime
wall-clock values and react to device-clock corrections. No guaranteed alert
is available while the page is closed or the device is asleep; resumption
reconciles overdue state. FocusLine does not infer unattended completed cycles.
These limits follow the browser behavior documented in the review's MDN links.

## Timer/FocusLine checkpoint authorization: 2026-11-21

The owner authorized committing and pushing the completed batch. All twelve
Node suites passed for the implementation; no application code changed during
checkpoint preparation. Browser acceptance and hosting deployment remain
unverified. F04 Multi-Clock is the suggested next repair, not yet authorized.

## F04 Multi-Clock repair: 2026-11-21

The owner subsequently approved F04. The repair is implemented locally; no
Git operation, server/application launch, dependency installation, or publication
was performed for this batch. F06/F07/F08/F10 and remaining F11 items stay open.

- PASS: all thirteen Node test suites, including tests/multi-clock.test.js,
  shared time/timezone/selector regressions, publishing, and documentation audits.
- PASS: Multi-Clock's complete inline-controller syntax.
- PASS: Actual time/rendering, persistence, refresh, initialization, and reorder
  functions run in isolated DOM/clock doubles. Four host zones (New York,
  Los Angeles, UTC, Apia) produce the same expected foreign-zone fields for
  spring-gap, repeated-hour, midnight, fractional-offset, date-boundary, and
  historical skipped-day fixtures. The original UTC 02:30 -> local 03:30 error
  now renders 02:30 correctly.
- PASS: New York spring 01:59:59 -> 03:00 and fall 01:59:59 -> 01:00 update
  both displayed time and card/dropdown UTC offsets. London spring offsets
  update from +00:00 to +01:00. Lifecycle handlers reconcile immediately.
- PASS: Dropdown groups are recalculated at most once per minute during normal
  ticking. Unchanged groups do not replace option DOM. Changed groups preserve
  the selected zone, include it explicitly through offset deduplication, and
  retain shared pinned/order rules. Offset updates never recreate clock cards
  or label editors. Clock labels and saved schema/order survive the checks.
- PASS: Refresh/startup produce no persistence writes; explicit reorder/save
  retains the existing jm5k_multi_clocks_v2 key and {tz,label} record format.
- Site audit now requires the existing lcl-timezone.js utility before its
  Multi-Clock consumer and rejects foreign wall-clock string Date constructors.
- NOT RUN: Real-browser interaction, desktop/screen-reader/cross-browser
  acceptance, native dropdown behavior while open, or deployment verification.

Manual acceptance: compare UTC, New York, and a fractional-offset zone; switch
tabs and return, keeping a dropdown selection. Confirm labels, reorder/drag,
JSON import/export, and reload still work. Automated fixtures cover future DST
boundaries without changing the user's system clock.

Limits: Card ticks are one second and background callbacks can be throttled.
Dropdown checks occur by minute or immediately on lifecycle return; unchanged
options stay intact. The existing rail is a nominal 24-hour wall-clock scale,
so its position follows skipped/repeated hours rather than actual 23/25-hour
elapsed-day duration. Zone authority remains the browser/OS IANA database.

## Clock Colors heading and statistics: 2026-11-21

- Removed the visible Clock Colors heading by retaining its semantic H1 as
  screen-reader-only content with no reserved heading space.
- Centered the existing statistics row below the rail using flex justification
  and text alignment. Julian date and existing wrapping remain intact.
- PASS: time-utils, 15-page site audit, and docs-audit.
- NOT RUN: browser visual/screen-reader acceptance. Check the desktop row and
  centered wrapping in a narrow window. No clock calculations changed.
- Local update only; no commit, push, app/server launch, or deployment.

## Clock Colors time-format toggle: 2026-11-21

- Added the shared-style 12/24-hour switch inside Preset and display settings.
  It immediately updates the time readout (retaining seconds, with AM/PM in
  12-hour mode) and the 24 hour labels. Existing label positions/offset, rail
  scale, Julian date, percentages, and remaining duration stay unchanged.
- Reuses boolean use24h storage, with guarded preference reads/writes and
  default 24-hour mode for missing, malformed, or nonboolean values. Existing
  theme/storage/backup keys are unchanged; no migration was performed.
- PASS: tests/clock-presets-format.test.js executes actual preference, label,
  formatter, update, and change-handler code with recording DOM/storage doubles.
  Covers midnight/noon/late evening, persisted reload, two-way toggles, no label
  duplication, unchanged positions/statistics, and new helper storage fallback.
  It does not establish full-page behavior with all storage blocked; F06's other
  legacy storage accesses remain open.
- PASS: time-utils, site-audit (15 pages), docs-audit, and complete inline syntax.
- NOT RUN: real browser/keyboard/screen-reader acceptance. Open settings, toggle
  both ways, reload, and check the readout, labels, theme controls, and saved
  preference. No server, Git operation, or deployment for this update.

## Clock Colors readout precision: 2026-11-21

- Main readout now shows HH:MM in 24-hour mode or hh:mm AM/PM in 12-hour mode.
  Its loading placeholder also omits seconds. Time-left remains HH:MM:SS.
- PASS: clock-presets-format, time-utils, site-audit, and docs-audit. Regression
  assertions confirm 13:05 / 01:05 PM with a 10:54:51 countdown at 13:05:09.
- NOT RUN: browser visual acceptance. Local change only; no commit or push.

## Clock Colors palette review: 2026-11-21

- PASS: Inspected all 16 preset token dictionaries and compared complete token
  sets programmatically; no exact duplicate palette was found.
- Source-based similarity findings: CyberCrimson/InfraVoid (red),
  NeonMist/Ghostline (pale cyan), Terminal Green/AuroraPulse (green/mint),
  and TechnoLust/IonStorm (bright cyan) have the closest dominant-color overlap.
  Midnight Blue/DeepCircuit are another related cool-blue pair, with a more
  visible saturation difference. ZenMint is a softer member of the mint family.
- Secondary rail colors differentiate these pairs, but mostly near-black
  backgrounds, identical layout, and low-opacity rail color overlays reduce
  their visible distinction. Vaporwave's pink marker and VoidLux's purple
  primary accent are stronger differentiators.
- NOT RUN: Rendered side-by-side browser comparison or perceptual-distance
  measurement. These are qualitative findings from palette/CSS inspection.
- No theme changes requested or made; no consolidation/redesign is approved.

## Clock Colors preset removal: 2026-11-21

- Removed Mono Minimal, Ghostline, Solar-ish Dark, and Midnight Blue as requested;
  twelve presets remain. Earlier palette review above describes the prior state.
- Saved or imported retired/unknown names fall back to TechnoLust. Loading does
  not rewrite saved theme data; custom colors and glow remain available.
- PASS: clock-presets-format checks all twelve retained names and four removals,
  saved-selection fallback, preserved stored custom colors/glow, and actual import
  handling for retained/retired presets with custom colors/glow.
- PASS: time-utils, site-audit (15 public pages), and docs-audit.
- NOT RUN: browser acceptance. Check the settings list and an older saved theme.
  No server, commit, push, or deployment performed.

## Clock Colors theme ordering: 2026-11-21

- TechnoLust's label no longer includes "(Neon)"; all twelve options are
  alphabetical by display name. TechnoLust remains the default selected option.
- PASS: Source review of the option labels/order; clock-presets-format,
  time-utils, and site-audit (15 public pages).
- NOT RUN: Browser visual acceptance of the settings dropdown.

## Clock Colors time size: 2026-11-21

- Increased #currentTimeTop from 1.6rem to the page-local --clock-time-size
  value of 2.4rem, matching Home and Minimal Clock.
- PASS: Source comparison of the three readout sizes; clock-presets-format,
  time-utils, site-audit, and docs-audit.
- NOT RUN: Browser visual acceptance in 12/24-hour modes.

## Clock Colors digital visibility: 2026-11-21

- Show digital clock switch in settings hides only currentTimeTop. Defaults to
  shown and stores a boolean under lcl-clock-presets-show-digital.
- PASS: clock-presets-format executes the actual visibility initialization and
  change handler; covers both directions, persisted reload, missing/malformed
  preference fallback, blocked preference reads/writes, and panel placement.
  This does not establish whole-page operation with all storage blocked (F06).
- PASS: time-utils, site-audit, and docs-audit.
- NOT RUN: Browser visual and keyboard/screen-reader acceptance. Toggle off/on,
  confirm rail/statistics remain, reload to verify persistence, and check time
  is current when shown again.

## Commit checkpoint validation: 2026-11-21

- Owner approved the Clock Colors appearance and requested commit/push.
  Checkpoint includes the previously approved Multi-Clock repair.
- PASS: All 14 tests/*.test.js suites executed successfully before commit.
- PASS: Whitespace review with core.whitespace=cr-at-eol.
- NOT RUN: New browser session or deployment acceptance. Existing Multi-Clock
  and other previously documented browser acceptance gaps remain.

## Clock Colors current moon: 2026-11-21

- Added the shared moon disc immediately right of the statistics-row Julian
  date, linking to moon-phases.html. Existing update ticks refresh its geometry
  and accessible phase/illumination description once per minute.
- PASS: clock-presets-format executes the actual clock update with LCLMoon and
  checks the phase description and SVG path; moon-utils and moon-calendar pass.
- PASS: time-utils, site-audit, docs-audit, and complete inline script syntax.
  Updated the site audit for the date/moon grouping, retained accessible date
  label, calendar link position, and lunar utility load order.
- NOT RUN: Browser visual, keyboard, and screen-reader acceptance. Check the
  icon beside the date, hover description, calendar destination, theme colors,
  and visibility with the digital clock hidden.
