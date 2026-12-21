# Linear Clock Lab Provenance

## Known origin and license

[README.md](README.md) credits jm5k as the creator of Linear Clock Lab.
[LICENSE](LICENSE) contains the MIT License and a 2025 jm5k copyright notice.
Preserve its notice and license conditions when redistributing covered code.

## Runtime dependencies and references

The inspected implementation uses browser-native HTML, CSS, and JavaScript,
repository-local styles and utilities, and no runtime JavaScript or CSS library
dependencies. Timezone behavior uses the browser's Intl timezone data; it is
limited by the installed browser/OS database.

Production metadata references https://linearclocklab.com/profile.png. README
badges and external hyperlinks are references rather than core tool dependencies.

## Lunar Feature References (2026-11-21)

- Original dependency-free code in lcl-moon.js implements orbital mathematics
  described by Paul Schlyter in [Computing planetary positions](https://stjarnhimlen.se/comp/ppcomp.html),
  sections 4-9: solar/lunar orbital elements, Kepler solution, and lunar
  perturbations. No external source code or library was imported. This reduced
  phase display does not claim the full reference algorithm's positional accuracy.
- Twelve independent UTC phase-event fixtures from the
  [US Naval Observatory's 2026 phase table](https://aa.usno.navy.mil/calculated/moon/phases?date=2026-01-01&format=p&nump=60&submit=Get+Data)
  validate broad phase positions and illumination, not event prediction accuracy
  over the full supported year range.
- The user supplied a moon-calendar image as layout inspiration. Its ownership
  and license have not been established; no pixels, faces, artwork, or fonts
  were copied into the repository. Moon icons are original geometric SVG paths.
- No dependencies or downloaded assets were added. Reference sites are consulted
  only during development; runtime calculations make no network requests.

## Annual Almanac frost stations

Source: NOAA National Centers for Environmental Information, [U.S. Annual/Seasonal
Climate Normals 1991-2020](https://www.ncei.noaa.gov/access/metadata/landing-page/bin/iso?id=gov.noaa.ncdc%3AC01619),
version 1.0.1. [Station archive](https://www.ncei.noaa.gov/data/normals-annualseasonal/1991-2020/archive/us-climate-normals_1991-2020_v1.0.1_annualseasonal_multivariate_by-station_c20230404.tar.gz)
and [annual field definitions](https://www.ncei.noaa.gov/data/normals-annualseasonal/1991-2020/doc/Normals_ANN_Documentation_1991-2020.pdf).
Archive SHA-256: 0fdb814203150780d4ee0c5d53c7844a237a21881101fb7d922b0aa3a1fd190f.

- The local almanac-frost.js snapshot contains 7,247 stations across all
  50 states with a U.S. station name suffix and the 36 F probability fields.
  The raw archive is not shipped. Station coordinates are public metadata.
- Read each CSV by field name. Split NAME at the final state suffix, retain
  STATION, LATITUDE and LONGITUDE, and round ELEVATION in meters to feet.
  Sort by state code, station name and ID. Keep duplicate names with separate IDs.
- Convert ANN-TMIN-PRBLST-T36FP50 and ANN-TMIN-PRBFST-T36FP50 from MM/DD
  to MM-DD. These are 50% dates for minimum air temperatures at or below
  36 F, a frost risk indicator. They do not predict actual ground frost.
  Of 6,692 pairs, 90 have an earlier first-frost month/day than the last
  frost. The planner places that next frost in the following year.
- For missing pairs retain the NOAA measurement flag and a null end date.
  V means year-round risk (475), Y means insufficient values (80).
  No dates are inferred for either. Completeness codes are S standard,
  R representative, E estimated and P provisional. Some records rely on
  nearby stations or fewer than 30 years of observations.
- The browser estimates straight-line distances from the existing Daylight
  coordinates. Closest stations may differ in elevation and microclimate.
  The six original NWS Cleveland presets retain their saved dates until
  replaced. They are independent of the new median lookup.
- Verify replacements against the source and run node tests/almanac.test.js
  after reviewing coverage, flags and dates for the new period.

## Unresolved provenance

The original sources and separate licensing, if any, of profile imagery, icons,
and other image assets have not yet been established. This review did not perform
a complete asset or imported-code provenance audit; the repository license alone
does not establish ownership of all external material.
