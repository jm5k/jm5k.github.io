const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const assert = require("node:assert/strict");
const html = fs.readFileSync(path.join(__dirname, "../almanac.html"), "utf8");
const stationData = fs.readFileSync(path.join(__dirname, "../almanac-frost.js"), "utf8");
const LCLFrostStations = vm.runInNewContext(stationData + "\nLCLFrostStations;");
const source = html.split("<script>")[1].split("    const $ =")[0];
const { calendar, daylight, iso, cities, daylightClock, annualDaylight, frostRange, nearbyStations, stationMatches } = vm.runInNewContext(
    source + "return { calendar, daylight, iso, cities, daylightClock, annualDaylight, frostRange, nearbyStations, stationMatches }; })();",
    { LCLFrostStations, LCLMoon: require("../lcl-moon.js") }
);

const home = fs.readFileSync(path.join(__dirname, "../index.html"), "utf8");
assert.equal((home.match(/href="almanac.html"/g) || []).length, 1);
assert.ok(html.indexOf('src="lcl-moon.js"') < html.indexOf("LCLMoon.phaseAt"));
new vm.Script(html.split("<script>")[1].split("</script>")[0]);

assert.ok(html.includes('<script src="almanac-frost.js"></script>'));
assert.equal(LCLFrostStations.length, 7247);
const ids = new Set(), states = new Set();
let pairs = 0, rollover = 0, cold = 0, insufficient = 0;
for (const [id, state, name, lat, lon, last, next, elevation, quality] of LCLFrostStations) {
    assert.match(id, /^US[A-Za-z0-9]{9}$/);
    assert.ok(!ids.has(id) && name.length > 0);
    ids.add(id);
    states.add(state);
    assert.ok(lat > 18 && lat < 72 && lon > -180 && lon < -66);
    assert.ok(Number.isInteger(elevation));
    if (!next) {
        assert.equal(next, null);
        assert.ok(last === "Y" || last === "V");
        if (last === "V") cold++;
        else insufficient++;
        continue;
    }
    assert.match(quality, /^[SREP]$/);
    pairs++;
    if (last > next) rollover++;
    for (const year of [2026, 2028]) {
        const [a, b] = frostRange(year, [last, next, id]);
        assert.equal(iso(a), year + "-" + last);
        assert.equal(iso(b), (year + Number(last > next)) + "-" + next);
        assert.ok(a < b && b - a <= 366 * 86400000);
    }
}
assert.equal(states.size, 50);
assert.deepEqual([pairs, rollover, cold, insufficient], [6692, 90, 475, 80]);
assert.equal(stationMatches("FL", "tampa intl")[0][0], "USW00012842");
assert.equal(stationMatches("", "usw00014820")[0][1], "OH");
assert.equal(stationMatches("HI", "tampa").length, 0);
assert.equal(nearbyStations([35.68, 139.69]).length, 0);
const nearby = nearbyStations([27.9619, -82.5403]);
assert.equal(nearby[0].row[0], "USW00012842");
assert.equal(nearby[0].miles, 0);
assert.equal(nearby.length, 10);
assert.ok(nearby.every((item, i) => item.miles <= 100 && (!i || item.miles >= nearby[i-1].miles)));
assert.equal(frostRange(2026, ["01-29", "01-08", ""]), null);
assert.equal(frostRange(2026, ["02-29", "10-01", ""]), null);
const tampa = frostRange(2026, ["01-29", "01-08", "USW00012842"]);
const gardenEvents = calendar(2026, false, tampa).events.filter(e => e.group === "Garden");
assert.equal(gardenEvents.length, 5);
assert.ok(gardenEvents.every(e => iso(e.t).startsWith("2026-")));
assert.ok(gardenEvents.some(e => iso(e.t) === "2026-12-18" && e.label.includes("peppers")));

let solarCount = 0, lunarCount = 0;
for (let y = 2007; y <= 2100; y++) {
    const { events, workdays } = calendar(y, false, null);
    const eclipses = events.filter(e => e.label.endsWith(" eclipse"));
    assert.ok(eclipses.length >= 4 && eclipses.length <= 7);
    assert.equal(new Set(eclipses.map(e => e.t)).size, eclipses.length);
    solarCount += eclipses.filter(e => e.label.endsWith("solar eclipse")).length;
    lunarCount += eclipses.filter(e => e.label.endsWith("lunar eclipse")).length;
    assert.ok(workdays >= 248 && workdays <= 253);
    assert.equal(events.filter(e => e.group === "Seasons").length, 8);
    for (const marker of ["(full)", "New moon"]) {
        const n = events.filter(e => e.label.includes(marker)).length;
        assert.ok(n === 12 || n === 13);
    }
    events.forEach(({ t }, i) => {
        assert.equal(new Date(t).getUTCFullYear(), y);
        if (i) assert.ok(events[i - 1].t <= t);
    });
}
assert.equal(solarCount, 212);
assert.equal(lunarCount, 214);
const has = (rows, date, label) => rows.some(e => iso(e.t) === date && e.label === label);
assert.ok(has(calendar(2007).events, "2007-03-03", "Total lunar eclipse"));
assert.ok(has(calendar(2045).events, "2045-08-12", "Total solar eclipse"));
assert.ok(has(calendar(2100).events, "2100-09-04", "Total solar eclipse"));
const a = calendar(2027, false, null);
assert.equal(a.workdays, 249);
assert.ok(has(a.events, "2027-12-31", "New Year's Day (observed)"));
assert.ok(has(a.events, "2027-08-02", "Total solar eclipse"));
assert.ok(has(a.events, "2027-11-25", "Thanksgiving"));
assert.ok(has(a.events, "2027-03-14", "U.S. daylight saving begins"));
const b = calendar(2028, true, [Date.UTC(2028, 4, 4), Date.UTC(2028, 9, 14)]);
assert.ok(has(b.events, "2028-03-01", "Meteorological autumn"));
assert.ok(has(b.events, "2028-04-06", "Start tomatoes indoors"));
assert.ok(!calendar(2020).events.some(e => e.label.includes("Juneteenth")));
const june = Date.UTC(2026, 5, 21);
assert.ok(cities.size >= 12);
for (const [name, [lat, lon, zone]] of cities) {
    const format = daylightClock(zone);
    const sun = daylight(june, lat, lon);
    assert.match(format(sun.rise, june), /AM$/, name);
    assert.match(format(sun.set, june), /PM$/, name);
}
const winter = Date.UTC(2026, 0, 1);
for (const [name, jan, jun] of [
    ["New York", "7:00 AM", "8:00 AM"], ["Los Angeles", "4:00 AM", "5:00 AM"],
    ["Paris", "1:00 PM", "2:00 PM"], ["Tokyo", "9:00 PM", "9:00 PM"]
]) {
    const format = daylightClock(cities.get(name)[2]);
    assert.equal(format(winter + 43200000, winter), jan);
    assert.equal(format(june + 43200000, june), jun);
}
assert.equal(daylightClock("Asia/Tokyo")(june + 20 * 3600000, june), "5:00 AM (Jun 22)");
// Compare monthly means and extrema against the individual daily samples.
for (const year of [2026, 2028, 2100]) {
    for (const coords of [[40.71, -74.01], [-33.87, 151.21], [0, 0], [80, 0], [-80, 0]]) {
        const { averages, high, low, longest, shortest } = annualDaylight(year, coords);
        const days = [];
        assert.equal(averages.length, 12);
        for (let m = 0; m < 12; m++) {
            const count = new Date(Date.UTC(year, m + 1, 0)).getUTCDate();
            let total = 0;
            for (let d = 1; d <= count; d++) {
                const date = Date.UTC(year, m, d);
                const { rise, set } = daylight(date, ...coords);
                const minutes = (set - rise) / 60000;
                total += minutes;
                days.push({ date, minutes });
            }
            assert.equal(averages[m], Math.round(total / count));
            assert.ok(averages[m] >= 0 && averages[m] <= 1440);
        }
        const values = days.map(d => d.minutes);
        assert.equal(longest, Math.max(...values));
        assert.equal(shortest, Math.min(...values));
        assert.equal(high, days[values.indexOf(longest)].date);
        assert.equal(low, days[values.indexOf(shortest)].date);
        if (coords[0] > 0) assert.ok(averages[5] > averages[11]);
        if (coords[0] < 0) assert.ok(averages[5] < averages[11]);
        if (coords[0] === 80) {
            assert.equal(averages[5], 1440);
            assert.equal(averages[11], 0);
        }
    }
}
const ny = daylight(june, 40.71, -74.01);
const edges = [-18, -12, -6, -4, -0.833, 6].map(angle => daylight(june, 40.71, -74.01, angle));
for (let i = 1; i < edges.length; i++) {
    assert.ok(edges[i].rise > edges[i - 1].rise && edges[i].set < edges[i - 1].set);
}
assert.ok(daylight(june, 65, 0, -18).polar);
assert.ok(Math.abs(ny.minutes - 906) <= 3);
assert.ok(Math.abs(ny.rise - (june + 565 * 60000)) < 4 * 60000);
assert.equal(daylight(june, 80, 0).minutes, 1440);
assert.equal(daylight(june, -80, 0).minutes, 0);
console.log("Annual Almanac passed all 94 years, holidays, eclipses, gardening and daylight checks.");
