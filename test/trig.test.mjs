import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import vm from "node:vm";
import { readFileSync } from "node:fs";

const require = createRequire(import.meta.url);
const T = require("../lib.js");

const close = (a, b, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)), `${a} should be ${b}`);

test("amplitude, period and the highest and lowest points", () => {
  const w = T.wave({ amplitude: 3, frequency: 2 });
  close(w.amplitude, 3);
  close(w.period, Math.PI);
  close(w.maximum, 3);
  close(w.minimum, -3);
  close(w.midLine, 0);
});

test("a vertical shift moves the whole wave", () => {
  const w = T.wave({ amplitude: 2, frequency: 1, vertical: 5 });
  close(w.maximum, 7);
  close(w.minimum, 3);
  close(w.midLine, 5);
});

test("the phase shift from C over B", () => {
  const w = T.wave({ amplitude: 1, frequency: 2, phase: -Math.PI / 2 });
  close(w.phaseShift, Math.PI / 4);
  const v = T.wave({ amplitude: 1, frequency: 1, phase: Math.PI / 2 });
  close(v.phaseShift, -Math.PI / 2);
});

test("a negative A flips the wave over its middle line", () => {
  const w = T.wave({ amplitude: -2, frequency: 1 });
  assert.equal(w.reflected, true);
  close(w.amplitude, 2);
  close(w.maximum, 2);
  close(w.minimum, -2);
});

test("the value at a point", () => {
  const w = { amplitude: 2, frequency: 1 };
  close(T.valueAt(w, 0).value, 0);
  close(T.valueAt(w, Math.PI / 2).value, 2);
  close(T.valueAt(w, Math.PI).value, 0, 1e-12);
  close(T.valueAt({ amplitude: 1, frequency: 1, vertical: 3 }, 0).value, 3);
});

test("the degrees mode changes the period and the value", () => {
  const w = T.wave({ amplitude: 1, frequency: 2, degrees: true });
  close(w.period, 180);
  close(T.valueAt({ amplitude: 1, frequency: 1, degrees: true }, 90).value, 1);
});

test("where the wave crosses zero inside a range", () => {
  const z = T.zeros({ amplitude: 1, frequency: 2 }, 0, Math.PI);
  assert.equal(z.length, 3);
  close(z[0].x, 0);
  close(z[1].x, Math.PI / 2);
  close(z[2].x, Math.PI);
  // sin(x - pi/2) is zero at pi/2 and 3pi/2, so only the first of the two falls inside 0 to pi
  const shifted = T.zeros({ amplitude: 1, frequency: 1, phase: -Math.PI / 2 }, 0, Math.PI);
  assert.equal(shifted.length, 1);
  close(shifted[0].x, Math.PI / 2);
  const wide = T.zeros({ amplitude: 1, frequency: 1, phase: -Math.PI / 2 }, 0, 2 * Math.PI);
  assert.equal(wide.length, 2);
});

test("a table of points, and what it refuses", () => {
  const t = T.table({ amplitude: 1, frequency: 1 }, 0, Math.PI, 2);
  assert.equal(t.rows.length, 3);
  close(t.rows[1].x, Math.PI / 2);
  close(t.rows[1].y, 1);
  assert.throws(() => T.wave({ amplitude: 1, frequency: 0 }), /مش ممكن يكون صفر/);
  assert.throws(() => T.wave({ amplitude: 0, frequency: 1 }), /مفيش موجة/);
  assert.throws(() => T.wave({ amplitude: "abc" }), /لازم يكون رقم/);
  assert.throws(() => T.zeros({ amplitude: 1, frequency: 1 }, 5, 5), /أكبر من بدايته/);
  assert.throws(() => T.table({ amplitude: 1, frequency: 1 }, 0, 1, 0), /رقم صحيح موجب/);

  const code = readFileSync(new URL("../lib.js", import.meta.url), "utf8");
  const box = { Math: Math, Number: Number, isFinite: isFinite };
  box.globalThis = box;
  vm.createContext(box);
  vm.runInContext(code, box);
  assert.equal(typeof box.TrigGraphs.wave, "function");
  close(box.TrigGraphs.wave({ amplitude: 3, frequency: 2 }).period, Math.PI);

  // the page works the defaults out as soon as it opens; without this the boxes sat empty until a click
  const page = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  assert.match(page, /runWave\(\);\s*\n\s*runPoints\(\);/);
  assert.match(page, /src="lib\.js"/);
  // a negative number in a right-to-left cell needs isolating, or it reads as "- 3"
  assert.match(page, /td\.num\{[^}]*unicode-bidi:isolate/);
});