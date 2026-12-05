// Meghanshu Verma — shared scripts
// 1. Animated figures for each publication (schematic, monochrome SVG)
// 2. The natural-gradient figure on the research page
{
const css = `
.a-fade{animation:aFade 4.8s ease-in-out infinite;opacity:0}
.a-draw{stroke-dasharray:400;stroke-dashoffset:400;animation:aDraw 4.8s ease-in-out infinite}
.a-move{animation:aMove 4.8s linear infinite}
.a-sweep{animation:aSweep 4.8s ease-in-out infinite}
.a-pulse{stroke-dasharray:6 6;animation:aDash 1.2s linear infinite}
.a-grow{transform-box:fill-box;transform-origin:center;animation:aGrow 4.8s ease-in-out infinite}
@keyframes aFade{0%,15%{opacity:0}30%,80%{opacity:1}95%,100%{opacity:0}}
@keyframes aDraw{0%{stroke-dashoffset:400}55%,85%{stroke-dashoffset:0}100%{stroke-dashoffset:0;opacity:0}}
@keyframes aMove{from{transform:translateX(0)}to{transform:translateX(200px)}}
@keyframes aSweep{0%{transform:translateY(0)}60%{transform:translateY(100px)}100%{transform:translateY(100px);opacity:0}}
@keyframes aDash{to{stroke-dashoffset:-12}}
@keyframes aGrow{0%,10%{transform:scale(.4)}60%,100%{transform:scale(1)}}`;

const S = 'stroke="var(--ink)" fill="none"';
const M = 'stroke="var(--mid)" fill="none"';
const curve = (n, f, x0, x1) => Array.from({length:n}, (_, i) => { const x = x0 + (x1 - x0) * i / (n - 1); return [x, f(x)]; });
const pts = a => a.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
const wave = x => 112 - 62 * Math.exp(-((x - 105) ** 2) / 900) - 30 * Math.exp(-((x - 175) ** 2) / 500);

const figs = {
  // Self-attention forecasting: the forecast step attends to earlier points of the case curve
  attention() {
    const past = curve(14, wave, 20, 168);
    const now = past[past.length - 1];
    const keys = [2, 5, 7, 9, 12];
    const arcs = keys.map((k, i) => { const p = past[k]; const mx = (p[0] + now[0]) / 2; return `<path class="a-fade" style="animation-delay:${i * .25}s" d="M${now[0]},${now[1]} Q${mx},${Math.min(p[1], now[1]) - 34 - i * 4} ${p[0]},${p[1]}" stroke="var(--mid)" fill="none" stroke-width="1"/>`; }).join('');
    const fut = curve(6, wave, 168, 222);
    return `${arcs}<polyline points="${pts(past)}" ${S} stroke-width="2"/>${past.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="2.2" fill="var(--ink)"/>`).join('')}<polyline class="a-draw" points="${pts(fut)}" ${S} stroke-width="2" stroke-dasharray="4 4"/><line x1="168" y1="20" x2="168" y2="132" stroke="var(--rule)"/>`;
  },
  // SW-LSTM: a strong and a weak stream fused into one forecast
  swlstm() {
    const strong = 'M16,48 C60,48 70,72 112,74';
    const weak = 'M16,104 C60,104 70,78 112,76';
    const out = curve(10, x => 75 - 34 * Math.sin((x - 128) / 30) * Math.exp(-(x - 128) / 120), 128, 224);
    return `<path d="${strong}" ${S} stroke-width="3"/><path d="${weak}" ${M} stroke-width="1.2"/><path class="a-pulse" d="${strong}" stroke="var(--bg)" stroke-width="1.4" fill="none"/><circle cx="120" cy="75" r="9" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/><circle cx="120" cy="75" r="3.5" fill="var(--ink)"/><polyline class="a-draw" points="${pts(out)}" ${S} stroke-width="2"/>`;
  },
  // Quantum CNN with residual learning: gates sweep across qubit wires, a skip connection carries the input forward
  qcnn() {
    const ys = [44, 70, 96, 122];
    const wires = ys.map(y => `<line x1="20" y1="${y}" x2="220" y2="${y}" stroke="var(--mid)" stroke-width="1"/>`).join('');
    const gates = [0, 1, 2].map(g => `<g class="a-move" style="animation-delay:${-g * 1.6}s">${ys.map((y, i) => (i + g) % 2 ? '' : `<rect x="-4" y="${y - 7}" width="14" height="14" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.6"/>`).join('')}<line x1="3" y1="${ys[0]}" x2="3" y2="${ys[3]}" stroke="var(--ink)" stroke-width="1" opacity=".5"/></g>`).join('');
    return `${wires}<g clip-path="url(#qc)">${gates}</g><path class="a-pulse" d="M28,44 C28,10 212,10 212,44" stroke="var(--ink)" stroke-width="1.6" fill="none"/><circle cx="28" cy="44" r="3" fill="var(--ink)"/><circle cx="212" cy="44" r="4" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.6"/><defs><clipPath id="qc"><rect x="20" y="0" width="200" height="150"/></clipPath></defs>`;
  },
  // Caries detection: a scan line sweeps an intraoral scan; a lesion is boxed
  caries() {
    const tooth = 'M78,36 C78,22 98,20 108,28 C116,22 126,22 132,28 C142,20 162,22 162,36 C164,64 154,88 146,112 C142,124 132,122 130,112 L125,90 C123,84 117,84 115,90 L110,112 C108,122 98,124 94,112 C86,88 76,64 78,36 Z';
    return `<path d="${tooth}" ${S} stroke-width="2"/><path d="M92,46 C104,52 136,52 148,46" ${M}/><circle cx="136" cy="62" r="6" fill="var(--ink)" class="a-grow"/><g class="a-sweep"><line x1="60" y1="18" x2="180" y2="18" stroke="var(--ink)" stroke-width="1.4"/><rect x="60" y="8" width="120" height="10" fill="var(--ink)" opacity=".08"/></g><rect class="a-fade" x="124" y="50" width="24" height="24" fill="none" stroke="var(--ink)" stroke-width="1.6" stroke-dasharray="3 2" style="animation-delay:.6s"/>`;
  },
  // Early diagnosis: decay grows across stages; detection catches it at the first
  decay() {
    const t = x => `M${x - 26},40 C${x - 26},30 ${x - 12},28 ${x - 6},34 C${x},30 ${x + 6},30 ${x + 6},34 C${x + 12},28 ${x + 26},30 ${x + 26},40 C${x + 27},62 ${x + 20},84 ${x + 14},104 C${x + 11},112 ${x + 4},110 ${x + 3},104 L${x},92 L${x - 3},104 C${x - 4},110 ${x - 11},112 ${x - 14},104 C${x - 20},84 ${x - 27},62 ${x - 26},40 Z`;
    const xs = [60, 120, 180], rs = [3, 7, 12];
    return xs.map((x, i) => `<path d="${t(x)}" ${i ? M : S} stroke-width="${i ? 1.2 : 2}"/><circle cx="${x + 8}" cy="52" r="${rs[i]}" fill="${i ? 'var(--mid)' : 'var(--ink)'}" class="a-grow" style="animation-delay:${i * .4}s"/>`).join('') + `<path class="a-fade" d="M36,124 L36,130 L84,130 L84,124" stroke="var(--ink)" stroke-width="1.6" fill="none"/><line x1="96" y1="128" x2="204" y2="128" stroke="var(--rule)"/>`;
  }
};

document.querySelectorAll('[data-anim]').forEach(el => {
  const f = figs[el.dataset.anim];
  if (f) el.innerHTML = `<svg viewBox="0 0 240 150" aria-hidden="true"><style>${css}</style>${f()}</svg>`;
});

// Natural-gradient figure
const box = document.getElementById('ngfig');
if (box) {
  const th = -0.38, c = Math.cos(th), sn = Math.sin(th), l1 = 1, l2 = 11;
  const toXY = (u, v) => [u * c - v * sn, u * sn + v * c];
  const draw = () => {
    const W = box.clientWidth, H = box.clientHeight; if (!W || !H) return;
    const s = Math.min(W / 4.4, H / 2.5), cx = W / 2 + s * 0.15, cy = H / 2;
    const P = ([x, y]) => [cx + x * s, cy - y * s];
    let out = '';
    for (let k = 1; k <= 9; k++) {
      const a = 2.15 * k / 9, b = a * Math.sqrt(l1 / l2), p = [];
      for (let i = 0; i <= 96; i++) { const t = i / 96 * 2 * Math.PI; p.push(P(toXY(a * Math.cos(t), b * Math.sin(t)))); }
      out += `<polyline points="${pts(p)}" fill="none" stroke="var(--faint)" stroke-width="${k % 3 === 0 ? 1.5 : 1}"/>`;
    }
    let u = -1.8, v = 0.42; const gd = [P(toXY(u, v))];
    for (let i = 0; i < 34; i++) { u -= 0.165 * l1 * u; v -= 0.165 * l2 * v; gd.push(P(toXY(u, v))); }
    let glen = 0; for (let i = 1; i < gd.length; i++) glen += Math.hypot(gd[i][0] - gd[i - 1][0], gd[i][1] - gd[i - 1][1]);
    out += `<polyline class="gdp" style="--len:${glen.toFixed(0)}" points="${pts(gd)}" fill="none" stroke="var(--mid)" stroke-width="1.4"/>`;
    const a0 = gd[0], z = P([0, 0]), len = Math.hypot(z[0] - a0[0], z[1] - a0[1]);
    out += `<line class="ngd" style="--len:${len.toFixed(0)}" x1="${a0[0]}" y1="${a0[1]}" x2="${z[0]}" y2="${z[1]}" stroke="var(--ink)" stroke-width="2.6"/>`;
    out += `<circle cx="${a0[0]}" cy="${a0[1]}" r="5" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/><circle cx="${z[0]}" cy="${z[1]}" r="5.5" fill="var(--ink)"/>`;
    const nm = [(a0[0] + z[0]) / 2, (a0[1] + z[1]) / 2], g = gd[3];
    out += `<text x="${nm[0] - 6}" y="${nm[1] - 12}" text-anchor="middle" font-weight="600">Natural gradient</text>`;
    out += `<text x="${g[0]}" y="${g[1] + (W < 520 ? 30 : 34)}" text-anchor="middle" fill="var(--mid)">Gradient descent</text>`;
    out += `<text x="${z[0] + 10}" y="${z[1] - 10}">Optimum</text><text x="${a0[0]}" y="${a0[1] - 14}" text-anchor="middle" fill="var(--mid)">Start</text>`;
    box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${out}</svg>`;
  };
  const ro = new ResizeObserver(draw); ro.observe(box);
  const btn = document.getElementById('replay');
  if (btn) btn.addEventListener('click', draw);
}

// Portrait: fall back to initials when no photo is present
document.querySelectorAll('.portrait img').forEach(img => {
  const fail = () => { img.hidden = true; };
  if (img.complete && !img.naturalWidth) fail(); else img.addEventListener('error', fail);
});
}
