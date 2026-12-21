const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const assert = require("node:assert/strict");
const html = fs.readFileSync(path.join(__dirname, "../almanac.html"), "utf8");
const source = html.split("<script>")[1].split("    const $ =")[0];
const { calendar, daylight, iso } = vm.runInNewContext(
    source + "return { calendar, daylight, iso }; })();",
    { LCLMoon: require("../lcl-moon.js") }
);

const home = fs.readFileSync(path.join(__dirname, "../index.html"), "utf8");
assert.equal((home.match(/href="almanac.html"/g) || []).length, 1);
assert.ok(html.indexOf('src="lcl-moon.js"') < html.indexOf("LCLMoon.phaseAt"));
new vm.Script(html.split("<script>")[1].split("</script>")[0]);

for (let y = 2007; y <= 2100; y++) {
    const { events, workdays } = calendar(y, false, null);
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
const has = (rows, date, label) => rows.some(e => iso(e.t) === date && e.label === label);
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
const ny = daylight(june, 40.71, -74.01);
assert.ok(Math.abs(ny.minutes - 906) <= 3);
assert.ok(Math.abs(ny.rise - (june + 565 * 60000)) < 4 * 60000);
assert.equal(daylight(june, 80, 0).minutes, 1440);
assert.equal(daylight(june, -80, 0).minutes, 0);
console.log("Annual Almanac passed all 94 years, holidays, eclipses, gardening and daylight checks.");
