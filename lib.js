// Amer Karim Trig Graphs - a wave written as y = A sin(Bx + C) + D read for its amplitude, its period, its
// shift, its highest and lowest points and where it crosses zero (no DOM)
(function (root) {
  'use strict';

  function num(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error(name + ' لازم يكون رقم');
    return n;
  }

  function wave(o) {
    var A = num(o.amplitude === undefined ? 1 : o.amplitude, 'المعامل A');
    var B = num(o.frequency === undefined ? 1 : o.frequency, 'المعامل B');
    var C = num(o.phase === undefined ? 0 : o.phase, 'المعامل C');
    var D = num(o.vertical === undefined ? 0 : o.vertical, 'الإزاحة الرأسية D');
    var degrees = o.degrees === true;
    if (B === 0) throw new Error('المعامل B مش ممكن يكون صفر، وإلا تبقى الدالة ثابتة');
    if (A === 0) throw new Error('المعامل A مش ممكن يكون صفر، وإلا مفيش موجة');
    var period = degrees ? 360 / Math.abs(B) : 2 * Math.PI / Math.abs(B);
    return {
      amplitude: Math.abs(A),
      period: period,
      degrees: degrees,
      phaseShift: -C / B,
      vertical: D,
      maximum: D + Math.abs(A),
      minimum: D - Math.abs(A),
      midLine: D,
      reflected: A < 0,
      B: B,
      A: A,
      C: C
    };
  }

  function valueAt(o, x) {
    var w = wave(o);
    var t = num(x, 'قيمة x');
    var arg = w.B * t + w.C;
    var angle = w.degrees ? arg * Math.PI / 180 : arg;
    return { value: w.A * Math.sin(angle) + w.vertical, angle: arg, degrees: w.degrees };
  }

  function zeros(o, fromX, toX) {
    var w = wave(o);
    var from = num(fromX, 'بداية المدى');
    var to = num(toX, 'نهاية المدى');
    if (to <= from) throw new Error('نهاية المدى لازم تكون أكبر من بدايته');
    var out = [];
    // Bx + C = k pi  =>  x = (k pi - C)/B, then keep those inside the range
    var step = Math.PI;
    var kFrom = Math.floor((w.B * from + w.C) / step) - 1;
    var kTo = Math.ceil((w.B * to + w.C) / step) + 1;
    for (var k = kFrom; k <= kTo; k++) {
      var x = (k * step - w.C) / w.B;
      if (x >= from - 1e-12 && x <= to + 1e-12) {
        var shifted = w.degrees ? x : x;
        out.push({ k: k, x: shifted, angle: k * Math.PI });
      }
    }
    out.sort(function (p, q) { return p.x - q.x; });
    return out;
  }

  function table(o, fromX, toX, steps) {
    var w = wave(o);
    var from = num(fromX, 'بداية المدى');
    var to = num(toX, 'نهاية المدى');
    var n = Number(steps);
    if (!isFinite(n) || Math.floor(n) !== n || n < 1) throw new Error('عدد الخطوات لازم يكون رقم صحيح موجب');
    if (to <= from) throw new Error('نهاية المدى لازم تكون أكبر من بدايته');
    var rows = [];
    var h = (to - from) / n;
    for (var i = 0; i <= n; i++) {
      var x = from + i * h;
      rows.push({ x: x, y: valueAt(o, x).value });
    }
    return { rows: rows, period: w.period, amplitude: w.amplitude };
  }

  var api = {
    wave: wave,
    valueAt: valueAt,
    zeros: zeros,
    table: table
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  root.TrigGraphs = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);