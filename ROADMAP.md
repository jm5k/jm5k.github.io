# Linear Clock Lab Roadmap

## Current status

The static suite contains 15 sitemap-listed public pages. See [README.md](README.md)
for implemented tools and [VERIFICATION.md](VERIFICATION.md) for current checks.

## Active work

Search metadata refresh (2026-12-03): the owner requested clearer page titles
and descriptions. Updated all 15 public pages locally, including matching
social previews. Search Console is already set up per the owner, who reports
minimal traffic and mostly bots; no account data or traffic attribution was
independently inspected. Search impact remains unmeasured until deployment
and subsequent performance review. The Date Calculator, homepage explanation,
and Time Calculator follow-ups below are approved; other marketing work remains unapproved.

Time Calculator guide (2026-12-03): approved and implemented locally as a compact
guide below the calculator, with three worked examples and expandable answers
about decimal hours, midnight, and approximate calendar-unit conversions.
Calculation logic and existing controls are unchanged. Owner visual acceptance
and deployment are pending; search impact remains unmeasured.

Homepage explanation preview (2026-12-03): the owner approved a cautious local
preview while preserving the current appearance. Added one small heading and
one paragraph below the existing tool cards, without a panel or extra controls.
Owner visual review is pending; no commit, push, or deployment for this change.

Date Calculator guide (2026-12-03): the owner approved a compact explanation,
three worked examples, and common questions below the calculator. Implemented
locally without calculation changes. Browser acceptance and deployment remain
pending. After publishing, compare page impressions, clicks, and search terms
over four weeks, extending the window if the sample remains small; no traffic
improvement has been established.

The owner approved F04 Multi-Clock. Direct numeric zone rendering and live
offset/dropdown refresh are implemented locally, with regression coverage for
DST gaps/repeats, host-zone independence, selection/order, and saved-list
compatibility. Browser acceptance is pending. The owner authorized including
this fix with the Clock Colors updates in the current commit/push checkpoint.

The owner approved the next Timer/FocusLine batch: F03 deadline checks and
lifecycle catch-up, F05 once-only focus completion, F09 timer input validation,
and reducing FocusLine settings writes. These are implemented locally with a
full-controller fake-clock regression suite. Browser acceptance is pending;
the owner has now authorized committing and pushing this batch separately.

Checkpoint 88af717 (Moon Phases plus all-page review) was committed and pushed
to origin/main on 2026-11-21 at the owner's request. This confirms the push,
not completion of any hosting deployment.

The owner then authorized the two P1 fixes. F01 Dashboard input/rendering
boundaries and F02 To Do date-only normalization are implemented locally with
regression coverage; browser acceptance remains pending. The owner authorized
committing and pushing these fixes as a separate checkpoint after 88af717.
See current verification and Git history for the repair commit.

Moon Phases implemented locally on 2026-11-21: current phase beside the homepage
Julian date opens a daily current-calendar-year grid with year controls. The
user approved an About card and explicitly excluded an additional homepage
card. See [verification](VERIFICATION.md) for automated and pending acceptance.
The user reported that the lunar result matched the requested appearance and
behavior, then confirmed the online clock display updates in 8e9a385 look and
work correctly. Independent cross-browser acceptance remains unverified.
No Git or deployment operation was performed during the initial implementation;
the subsequent checkpoint push is recorded above.

## All-page review recommendations (2026-11-21)

The review is complete. F01/F02 were repaired and pushed in 46adb19. F03/F05/F09
and the FocusLine settings-write follow-up were pushed in bece91e. F04 is now
implemented locally after approval. Remaining findings are recommendations,
not approved work.
[VERIFICATION.md](VERIFICATION.md#all-page-maintenance-review-2026-11-21)
records all 15 page outcomes, reproduced cases, priorities, and references.

- Completed locally: F01 Dashboard imported-markup handling and F02 To Do
  date-only normalization. Existing storage keys and canonical saved dates are
  preserved; no guessed correction of possibly shifted dates is performed.
- Completed locally in the second repair batch: independent Timer/FocusLine
  deadline checks and catch-up, once-only FocusLine completion, Timer duration
  validation, and settings writes on changes. Background alarm timing remains
  limited by browser throttling/suspension.
- Completed locally in the third repair batch: F04 Multi-Clock direct numeric
  zone handling and refreshed clock/dropdown offsets with selection preserved.
- Further suggested repairs: F06 guarded storage, F07 Clock Colors' DST scale, and F08 Date Calculator's
  Today reference.
- Lower-priority follow-up: rare skipped-date handling in Moon Phases, older
  contributor/About wording, and optional Dashboard quick-add maintenance.
- Regression coverage includes F01/F02 and the new Timer/FocusLine controller
  suite. See VERIFICATION.md for current executed results and limitations.

Next actionable step after the authorized checkpoint: owner checks Multi-Clock
and chooses another remaining item. Timer/FocusLine browser
acceptance is also still pending. No other repair item is authorized yet.

## Existing planned ideas

The [README planned updates](README.md#-planned-updates) list workday-only mode,
custom marker zones, saved multi-clock groups, global theme sync, and stopwatch
export logs. These remain ideas without a newly approved implementation order.

## Known follow-up

- The earlier back-arrow documentation mismatch was corrected while documenting
  the lunar feature's navigation exception; see current verification results.
- !CONTRIBUTORS.md contains older inline-only, shared-CSS, and mobile-testing
  guidance that conflicts with the current hybrid, desktop-first agent rules.
  Follow the higher-priority agent rules; reconcile contributor guidance in a
  future documentation task.
- Hands-on browser acceptance remains with the user.

Deferred or rejected feature decisions have not yet been established here.
