# Amer Karim — Trig Graphs

The trigonometric-graph part of the maths course as a working page: a wave written as y = A sin(Bx + C) + D, read
for its amplitude, its period, its phase shift, its middle line and its highest and lowest points, with its value
at any x and the points where it crosses zero inside a range.

Live page: <https://amerkarim2.github.io/Amer-Karim-Trig-Graphs/>

Every number on the page comes from `lib.js`, the same file the test suite runs, so the page and the tests
cannot drift apart.

## What it does

- **Amplitude |A|, period 2π/|B|** (or 360/|B| in degrees), **phase shift −C/B**, the middle line at D and the
  highest and lowest points D ± |A|, with the reflected case named when A is negative.
- **The value at any x**, with the angle inside the sine printed so a wrong mode is easy to spot.
- **The zeros**: the roots of Bx + C = kπ inside the range you give, listed in order.
- **A table of points** across a range for plotting by hand.
- **Degrees or radians** as a switch, since a paper can ask in either.
- Refusals: B = 0 (a flat line, not a wave), A = 0 (no wave), a range that ends before it starts, a step count that
  is not a positive whole number, and text where a number belongs.

## Worked cases

- y = 3 sin 2x has amplitude 3, period π, maximum 3 and minimum −3.
- y = 2 sin x + 5 has its maximum at 7, its minimum at 3 and its middle line at 5.
- y = sin(2x) crosses zero at 0, π/2 and π inside 0 to π.
- In degrees, y = sin 2x has a period of 180.

## What it does not do

Sine only: a cosine wave is a sine with a phase shift, and the page expects you to put that shift in. No tangent or
reciprocal graphs, no drawing, and no fitting a curve to measured points.

## Why the numbers can be trusted

`lib.js` holds the maths and is loaded by both the page and the suite. The suite checks the amplitude, period and
extremes of a plain wave, a vertically shifted one, two phase shifts with their signs, a reflected wave, four
values at points, the degrees mode on both period and value, three zeros in a range and two in a wider one, a
three-point table, every refusal, and that the file defines its global in a bare context with no module.

```
npm test
```

## Files

- `lib.js` — the maths, no DOM, works in the page and in Node.
- `index.html` — the page, two sections, Arabic labels, numbers isolated left to right.
- `test/trig.test.mjs` — the suite.
- `.github/workflows/ci.yml` — runs the suite on Node 18, 20 and 22 and checks the page still loads `lib.js`.

MIT licensed.