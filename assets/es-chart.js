// Energy-on-final chart for the KMIA runway 30 page.
// Data rows, in time order: [signed distance ft (+ = before the threshold, - = past it),
//   energy height ft, window floor ft, energy at Vref ft, window top ft, groundspeed kt, altitude ft, seconds from the threshold]
// The accident series ends with two ground points in the overrun (no window values) and one NTSB rest
// point flagged 'ntsb' as a 9th field. The line to that point is dashed because it is not measured.
(function () {
  var el = document.getElementById('es-chart');
  if (!el || !window.ES_DATA) return;
  var D = window.ES_DATA, NM = 6076.12;
  var W = 860, H = 430, L = 64, R = 20, T = 18, B = 58;
  var X0 = 9.5, X1 = -2.2;           // NM before the threshold (left) to NM past it (right)
  var Y0 = 0, Y1 = 5500;             // energy height, ft
  function sx(nm) { return L + (X0 - nm) / (X0 - X1) * (W - L - R); }
  function sy(v) { return T + (Y1 - v) / (Y1 - Y0) * (H - T - B); }
  function inRange(r) { var nm = r[0] / NM; return nm <= X0 && nm >= X1; }
  function line(rows, idx) {
    return rows.filter(inRange).map(function (r, i) {
      return (i ? 'L' : 'M') + sx(r[0] / NM).toFixed(1) + ',' + sy(r[idx]).toFixed(1);
    }).join(' ');
  }
  var RWY_END = -8415;               // ft past the threshold: far end of the runway (the runway 12 threshold)
  // Where each airplane touched down, in ft past the threshold. Accident: first tire marks in the NTSB
  // preliminary report (left main gear, 3,750 ft). Normal landing: first ADS-B report at 0 ft.
  // Before these points the airplane is still in the air, even though it is past the threshold.
  var TD_ACC = 3750;
  var all = D.accident, ref = D.reference;
  var acc = all.filter(function (r) { return r[8] !== 'ntsb'; });
  var tdRef = ref.filter(function (r) { return r[0] < 0 && r[6] <= 0; })[0];
  var TD_REF = tdRef ? -tdRef[0] : 0;
  var rest = all.filter(function (r) { return r[8] === 'ntsb'; })[0];
  // The target window only applies in the air, so it stops at the threshold.
  var band = acc.filter(function (r) { return inRange(r) && r[0] >= 0 && r[2] != null; });
  var bandPath = band.map(function (r, i) { return (i ? 'L' : 'M') + sx(r[0] / NM).toFixed(1) + ',' + sy(r[4]).toFixed(1); }).join(' ')
    + ' ' + band.slice().reverse().map(function (r) { return 'L' + sx(r[0] / NM).toFixed(1) + ',' + sy(r[2]).toFixed(1); }).join(' ') + ' Z';
  var vref = band.map(function (r, i) { return (i ? 'L' : 'M') + sx(r[0] / NM).toFixed(1) + ',' + sy(r[3]).toFixed(1); }).join(' ');

  var g = '';
  for (var v = 0; v <= Y1; v += 500) {
    g += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + sy(v) + '" y2="' + sy(v) + '" class="ln-grid"/>';
    g += '<text x="' + (L - 8) + '" y="' + (sy(v) + 4) + '" class="t-ax" text-anchor="end">' + v.toLocaleString('en-US') + '</text>';
  }
  for (var n = 9; n >= 1; n--) {
    g += '<line x1="' + sx(n) + '" x2="' + sx(n) + '" y1="' + (H - B) + '" y2="' + (H - B + 5) + '" class="ln-grid"/>';
    g += '<text x="' + sx(n) + '" y="' + (H - B + 19) + '" class="t-ax" text-anchor="middle">' + n + '</text>';
  }
  var xe = sx(RWY_END / NM);
  g += '<rect x="' + sx(0) + '" y="' + (H - B - 7) + '" width="' + (xe - sx(0)) + '" height="7" class="ln-rwy"/>';
  g += '<text x="' + ((sx(0) + xe) / 2) + '" y="' + (H - B + 19) + '" class="t-ax" text-anchor="middle">Runway</text>';
  g += '<text x="' + ((xe + sx(X1)) / 2) + '" y="' + (H - B + 19) + '" class="t-ax" text-anchor="middle">Overrun</text>';
  g += '<line x1="' + xe + '" x2="' + xe + '" y1="' + (T + 20) + '" y2="' + (H - B) + '" class="ln-thr"/>';
  g += '<text x="' + (xe - 4) + '" y="' + (T + 34) + '" class="t-ax" text-anchor="end">Runway end</text>';
  g += '<line x1="' + sx(0) + '" x2="' + sx(0) + '" y1="' + T + '" y2="' + (H - B) + '" class="ln-thr"/>';
  g += '<text x="' + (sx(0) + 6) + '" y="' + (T + 14) + '" class="t-ax">Threshold</text>';
  g += '<text x="' + ((L + sx(0)) / 2) + '" y="' + (H - 12) + '" class="t-ax" text-anchor="middle">Miles to go to the runway 30 threshold, NM</text>';
  g += '<text transform="translate(16 ' + (T + (H - T - B) / 2) + ') rotate(-90)" class="t-ax" text-anchor="middle">Energy height, ft</text>';

  var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Energy on final versus distance for the accident and reference flights" style="width:100%;min-width:560px;height:auto;display:block">'
    + '<style>.t-ax{fill:var(--muted);font:500 11px var(--f-m)}.ln-thr{stroke:var(--fg);stroke-width:1;stroke-dasharray:3 3;opacity:.6}.ln-rwy{fill:var(--muted);opacity:.5}</style>'
    + g
    + '<path d="' + bandPath + '" class="fill-soft"/>'
    + '<path d="' + vref + '" fill="none" style="stroke:var(--accent);stroke-width:1.2;stroke-dasharray:6 4;opacity:.7"/>'
    + '<path id="es-ref" d="' + line(ref, 1) + '" fill="none" class="ln-muted"/>'
    + '<path d="' + line(acc, 1) + '" fill="none" class="ln-warn"/>'
    + (rest ? '<path d="M' + sx(acc[acc.length - 1][0] / NM).toFixed(1) + ',' + sy(acc[acc.length - 1][1]).toFixed(1) + ' L' + sx(rest[0] / NM).toFixed(1) + ',' + sy(0).toFixed(1) + '" fill="none" class="ln-warn" style="stroke-dasharray:5 4"/>'
      + '<circle cx="' + sx(rest[0] / NM).toFixed(1) + '" cy="' + sy(0).toFixed(1) + '" r="4.5" style="fill:var(--warn)"/>'
      + '<text x="' + (W - R - 2) + '" y="' + (sy(0) - 38) + '" class="t-ax" text-anchor="end">Stopped</text>' : '')
    + '<line id="es-cur" x1="0" x2="0" y1="' + T + '" y2="' + (H - B) + '" class="ln-grid" style="stroke:var(--fg);opacity:0"/>'
    + '<circle id="es-pa" r="4.5" cx="-10" cy="-10" style="fill:var(--warn)"/>'
    + '<circle id="es-pr" r="4" cx="-10" cy="-10" style="fill:var(--muted)"/>'
    + '<rect id="es-hit" x="' + L + '" y="' + T + '" width="' + (W - L - R) + '" height="' + (H - T - B) + '" fill="transparent"/>'
    + '</svg>';
  el.innerHTML = svg;

  var out = document.getElementById('es-readout');
  var showRef = document.getElementById('es-show-ref');
  var refPath = document.getElementById('es-ref');
  if (showRef) showRef.addEventListener('change', function () { refPath.style.display = showRef.checked ? '' : 'none'; document.getElementById('es-pr').style.display = showRef.checked ? '' : 'none'; });

  function nearest(rows, ft) {
    var best = null, bd = 1e12;
    rows.forEach(function (r) { var d = Math.abs(r[0] - ft); if (d < bd && inRange(r)) { bd = d; best = r; } });
    return bd < 2500 ? best : null;
  }
  function fmt(n) { return Math.round(n).toLocaleString('en-US'); }
  function describe(r, who, td) {
    if (r[8] === 'ntsb') return who + ': came to rest about ' + fmt(-r[0]) + ' ft past the threshold (NTSB report). Speed and energy height zero. The dashed line is not measured. ';
    if (-r[0] > -RWY_END) return who + ': in the overrun at ' + r[5] + ' kt, energy height ' + fmt(r[1]) + ' ft. ';
    if (r[0] < 0 && -r[0] < td && r[6] > 0) return who + ': still in the air, about ' + fmt(r[6]) + ' ft above the runway at ' + r[5] + ' kt, energy height ' + fmt(r[1]) + ' ft. ';
    if (r[0] >= 0) return who + ': energy height ' + fmt(r[1]) + ' ft (' + fmt(r[6]) + ' ft up, ' + r[5] + ' kt). Window top ' + fmt(r[4]) + ' ft. ';
    return who + ': on the runway at ' + r[5] + ' kt, energy height ' + fmt(r[1]) + ' ft. ';
  }
  function at(clientX) {
    var svgEl = el.querySelector('svg'), box = svgEl.getBoundingClientRect();
    var x = (clientX - box.left) / box.width * W;
    var nm = X0 - (x - L) / (W - L - R) * (X0 - X1);
    var ft = nm * NM;
    var a = nearest(all, ft), r = nearest(ref, ft);
    var cur = document.getElementById('es-cur');
    cur.setAttribute('x1', x); cur.setAttribute('x2', x); cur.style.opacity = .35;
    var pa = document.getElementById('es-pa'), pr = document.getElementById('es-pr');
    if (a) { pa.setAttribute('cx', sx(a[0] / NM)); pa.setAttribute('cy', sy(a[1])); } else { pa.setAttribute('cx', -10); }
    if (r) { pr.setAttribute('cx', sx(r[0] / NM)); pr.setAttribute('cy', sy(r[1])); } else { pr.setAttribute('cx', -10); }
    var where = nm >= 0 ? nm.toFixed(2) + ' NM to go' : fmt(-ft) + ' ft past the threshold';
    // One block per line of text, with a blank line between the location, the accident and the normal landing.
    var parts = [where + '.'];
    if (a) parts.push(describe(a, 'Accident', TD_ACC).trim());
    if (r && (!showRef || showRef.checked)) parts.push(describe(r, 'Normal landing', TD_REF).trim());
    if (!a && !r) parts.push('No ADS-B point near here.');
    out.textContent = '';
    parts.forEach(function (s, i) {
      var d = document.createElement('div');
      d.textContent = s;
      if (i) d.style.marginTop = '1em';
      out.appendChild(d);
    });
  }
  var hit = document.getElementById('es-hit');
  hit.addEventListener('pointermove', function (e) { at(e.clientX); });
  hit.addEventListener('pointerdown', function (e) { at(e.clientX); });
})();
