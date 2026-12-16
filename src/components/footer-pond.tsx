/* eslint-disable */
// @ts-nocheck
'use client'
/**
 * Footer pond animation by Nexvyn (nexvyn.dev), used with permission.
 * Procedural canvas: LotusPond (lotus flowers, lily pads, ripples,
 * fireflies at night) + HalftoneFlight (butterfly, light mode only).
 * Ported from the live site's client chunks; theme is read from
 * document.documentElement.dataset.theme (light / blueprint / dark)
 * and weather effects are fixed at calm (no /api/weather fetch).
 */
import * as React from 'react'
import * as jsxRuntime from 'react/jsx-runtime'

const d = jsxRuntime
const e = React
const g = { c: (...parts: unknown[]) => parts.filter(Boolean).join(' ') }
const f = {
  i: () => {
    const [theme, setTheme] = React.useState<string | undefined>(undefined)
    React.useEffect(() => {
      const root = document.documentElement
      const update = () => setTheme(root.dataset.theme || 'light')
      update()
      const observer = new MutationObserver(update)
      observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] })
      return () => observer.disconnect()
    }, [])
    return { resolvedTheme: theme }
  },
}

let b, c;
let h = [
  {
    dx: -0.8,
    dy: 1.5,
    a: -0.52,
    closed: [-2.3, -23.3, 7.5, 5.9],
    open: [
      [1.4, -3.3, -2.4, -10.3, -5.3, -16.4],
      [-7.4, -22.7, -14.3, -25.9, -15.9, -28.2],
      [-16.8, -27.4, -22.5, -23.1, -21.8, -17.1],
      [-21, -9.3, -8.9, 0.4, -0.8, 1.5],
    ],
    delay: 0.29,
    tone: 0,
    face: "in",
  },
  {
    dx: -0.3,
    dy: 1.5,
    a: -0.06,
    closed: [0.1, -25.5, 7.2, 7.5],
    open: [
      [3.6, -1.4, 9.3, -11.5, 8.7, -20.2],
      [8.4, -27.1, -0.8, -30.2, -2.1, -33.1],
      [-3.6, -31, -12.3, -27.2, -12.2, -19.9],
      [-12, -11.2, -6.1, -3.4, -0.3, 1.5],
    ],
    delay: 0.32,
    tone: 0,
    face: "in",
  },
  {
    dx: 0.8,
    dy: 1.8,
    a: 0.5,
    closed: [2.1, -24, 6.2, 7.1],
    open: [
      [9.8, -1.1, 20.3, -8.4, 21.7, -17.5],
      [22.7, -24.1, 16.7, -27.7, 15, -29.4],
      [13.5, -28.1, 5.8, -24.5, 3.5, -18.2],
      [0.8, -11.7, 0, -4.4, 0.8, 1.8],
    ],
    delay: 0.24,
    tone: 0,
    face: "in",
  },
  {
    dx: -1.35,
    dy: 2.7,
    a: -1.02,
    closed: [-2.6, -22.3, 7.1, 6.4],
    open: [
      [-4.4, -3.5, -9.7, -15.4, -17.3, -18.5],
      [-22.4, -20.8, -26.2, -18.2, -27.8, -18.2],
      [-27, -16.3, -24.5, -8.5, -18.4, -5.1],
      [-13, -2.4, -6.4, -0.1, -1.35, 2.7],
    ],
    delay: 0,
    tone: 1,
    face: "in",
  },
  {
    dx: 1.45,
    dy: 2.8,
    a: 1.02,
    closed: [3.1, -22.6, 6, 7.3],
    open: [
      [7.2, 1.1, 16.6, -0.2, 21.6, -6.1],
      [25.1, -10.2, 26.1, -15, 27.5, -19.2],
      [25.6, -18.9, 21.2, -21.1, 15.5, -17.7],
      [8.6, -13.4, 4.5, -1.8, 1.45, 2.8],
    ],
    delay: 0.04,
    tone: 1,
    face: "in",
  },
  {
    dx: -0.85,
    dy: 2.5,
    a: -0.73,
    closed: [-1.6, -22.8, 6.7, 6.3],
    open: [
      [2, -2.6, 0.1, -10.7, -5.9, -16],
      [-11.6, -21.4, -17.3, -21.6, -20.9, -23.1],
      [-20.7, -21.8, -23.7, -15.7, -18.6, -9.8],
      [-13.1, -3.3, -6.8, 0.4, -0.85, 2.5],
    ],
    delay: 0.17,
    tone: 0,
    face: "in",
  },
  {
    dx: -0.8,
    dy: 3.6,
    a: -0.73,
    closed: [-2.7, -21.5, 8.3, 6.2],
    open: [
      [1.4, -0.2, -2.1, -8.2, -6.8, -12.5],
      [-11.4, -16.4, -16.5, -15.8, -19, -17.5],
      [-18.8, -16.2, -21.8, -10.5, -17.5, -5.2],
      [-13.2, 0.4, -6.9, 2.6, -0.8, 3.6],
    ],
    delay: 0.12,
    tone: 1,
    face: "out",
  },
  {
    dx: 0.9,
    dy: 3.5,
    a: 0.67,
    closed: [2.2, -22.3, 5.3, 8.1],
    open: [
      [6.9, 3.5, 14.1, -0.1, 17.5, -7.1],
      [20.1, -12.6, 18.3, -16.4, 18.9, -18.4],
      [17.4, -17.6, 10.7, -18.2, 6.7, -12.6],
      [3.7, -8.2, 1.2, -3.6, 0.9, 3.5],
    ],
    delay: 0.18,
    tone: 2,
    face: "out",
  },
  {
    dx: 0.1,
    dy: 4,
    a: 0.09,
    closed: [0.4, -24.5, 9.1, 8.6],
    open: [
      [4.9, 4, 11.1, -1.4, 10.2, -7.1],
      [9.5, -9.9, 2.4, -10.1, 0.9, -12],
      [-0.9, -10.1, -8.4, -10, -10.5, -6.8],
      [-11.4, -2.7, -6.7, 3.9, 0.1, 4],
    ],
    delay: 0.38,
    tone: 1,
    face: "out",
  },
];
h.length;
let i = {
  pink: {
    base: ["#fcf1f3", "#fbe8ed", "#f9dfe7"],
    tip: ["#ef9db6", "#e8829f", "#df6c91"],
    blush: "rgba(214, 70, 120, 0.5)",
    vein: "rgba(190, 80, 120, 0.15)",
    edge: "rgba(170, 66, 104, 0.23)",
    shadow: "rgba(120, 36, 70, 0.28)",
    dark: "rgba(150, 50, 90, 0.18)",
  },
  blush: {
    base: ["#fdf5f7", "#fcedf1", "#fae6ec"],
    tip: ["#f4bccc", "#efa6bb", "#e990aa"],
    blush: "rgba(214, 80, 126, 0.36)",
    vein: "rgba(190, 90, 126, 0.13)",
    edge: "rgba(170, 76, 110, 0.2)",
    shadow: "rgba(120, 40, 74, 0.24)",
    dark: "rgba(150, 56, 94, 0.15)",
  },
  deep: {
    base: ["#fbebf0", "#f9dfe7", "#f6d2de"],
    tip: ["#ea86a3", "#e1688d", "#d5527c"],
    blush: "rgba(204, 52, 106, 0.55)",
    vein: "rgba(180, 64, 108, 0.17)",
    edge: "rgba(160, 52, 94, 0.26)",
    shadow: "rgba(116, 30, 64, 0.3)",
    dark: "rgba(146, 42, 84, 0.2)",
  },
  white: {
    base: ["#e8eed6", "#f0f3e4", "#f6f7ee"],
    tip: ["#ffffff", "#fffefb", "#fffaf8"],
    blush: "rgba(244, 196, 210, 0.3)",
    vein: "rgba(140, 158, 130, 0.15)",
    edge: "rgba(120, 138, 116, 0.24)",
    shadow: "rgba(50, 72, 56, 0.22)",
    dark: "rgba(90, 110, 90, 0.14)",
  },
  rose: {
    base: ["#fdf0f4", "#fbe2ea", "#f8d2de"],
    tip: ["#f28cae", "#ec6f99", "#e25488"],
    blush: "rgba(230, 70, 130, 0.5)",
    vein: "rgba(200, 70, 120, 0.15)",
    edge: "rgba(180, 56, 104, 0.23)",
    shadow: "rgba(120, 30, 70, 0.28)",
    dark: "rgba(160, 40, 90, 0.18)",
  },
  indigo: {
    base: ["#f1f2fb", "#e4e6f8", "#d4d8f3"],
    tip: ["#8e90e2", "#7271d2", "#5b56c0"],
    blush: "rgba(92, 82, 200, 0.4)",
    vein: "rgba(80, 80, 170, 0.15)",
    edge: "rgba(70, 64, 150, 0.25)",
    shadow: "rgba(40, 36, 100, 0.28)",
    dark: "rgba(60, 56, 140, 0.18)",
  },
  yellow: {
    base: ["#fff8d2", "#fff1b4", "#ffe892"],
    tip: ["#ffd84a", "#f8c630", "#f0b020"],
    blush: "rgba(232, 110, 60, 0.4)",
    vein: "rgba(200, 150, 40, 0.15)",
    edge: "rgba(190, 130, 30, 0.23)",
    shadow: "rgba(110, 80, 20, 0.26)",
    dark: "rgba(170, 110, 20, 0.18)",
  },
};
function j(a, b, c) {
  c &&
    (a.save(),
    a.clip(b),
    (a.globalCompositeOperation = "source-atop"),
    (a.fillStyle = "rgba(8, 14, 22, 0.22)"),
    a.fillRect(-60, -60, 120, 100),
    a.restore());
}
function k(a, b, c, d, e) {
  let { dx: f, dy: g, face: h, tone: k } = c,
    l = i[b],
    m = Math.max(0, Math.min(1, (e - c.delay) / (1 - c.delay))),
    n = m * m * (3 - 2 * m),
    o =
      1 === n
        ? c.open
        : (function ({ dx: a, dy: b, closed: [c, d, e, f] }) {
            let g = 0.86 * c,
              h = 0.86 * e,
              i = 0.86 * f,
              j = b - d,
              k = d + 0.55 * j;
            return [
              [a + 0.73 * i, b - 0.9, g + 1.06 * i, k + 0.2 * j, g + i, k],
              [g + 0.9 * i, k - 0.24 * j, g + 2.3, d + 2, g, d],
              [g - 2.1, d + 1.7, g - 0.9 * h, k - 0.21 * j, g - h, k + 0.8],
              [g - 1.08 * h, k + 0.22 * j, a - 0.7 * h, b - 0.4, a, b],
            ];
          })(c);
  n > 0 &&
    n < 1 &&
    o.forEach((a, b) => {
      let d = c.open[b];
      a.forEach((b, c) => {
        a[c] = b + (d[c] - b) * n;
      });
    });
  let [p, q, r, s, t, u] = o[1],
    [, , , , v, w] = o[0],
    [x, y, z, A, B, C] = o[2],
    D = (B + v) / 2,
    E = (C + w) / 2,
    F = Math.hypot(t - f, u - g),
    G = new Path2D();
  for (let a of (G.moveTo(f, g), o)) G.bezierCurveTo(...a);
  G.closePath();
  let H = a.createLinearGradient(f, g, t, u);
  (H.addColorStop(0, l.base[k]),
    H.addColorStop("in" === h ? 0.54 : 0.4, l.base[k]),
    H.addColorStop(1, l.tip[k]),
    (a.fillStyle = H),
    a.fill(G),
    a.save(),
    a.clip(G));
  let I = a.createRadialGradient(t, u, 0, t, u, 0.56 * F);
  (I.addColorStop(0, l.blush),
    I.addColorStop(1, "rgba(255, 255, 255, 0)"),
    (a.fillStyle = I),
    a.fillRect(-32, -36, 64, 44));
  let J = a.createLinearGradient(B, C, v, w);
  if (
    (J.addColorStop(0, "in" === h ? l.dark : "rgba(255, 255, 255, 0.3)"),
    J.addColorStop(0.5, "rgba(255, 255, 255, 0)"),
    J.addColorStop(1, "in" === h ? "rgba(255, 255, 255, 0.2)" : l.dark),
    (a.fillStyle = J),
    a.fillRect(-32, -36, 64, 44),
    "in" === h)
  ) {
    let b = a.createRadialGradient(f, g, 0, f, g, 0.55 * F);
    (b.addColorStop(0, l.shadow),
      b.addColorStop(1, "rgba(0, 0, 0, 0)"),
      (a.fillStyle = b),
      a.fillRect(-32, -36, 64, 44));
  }
  let K = v - B,
    L = w - C;
  ((a.lineCap = "round"), (a.strokeStyle = l.vein), (a.lineWidth = 0.26));
  let M = new Path2D();
  for (let a of [-0.4, -0.28, -0.15, -0.02, 0.11, 0.24, 0.37]) {
    let b = 0.15 + 0.55 * Math.abs(a);
    (M.moveTo(
      f + (D - f) * 0.14 + a * K * 0.09,
      g + (E - g) * 0.14 + a * L * 0.09,
    ),
      M.bezierCurveTo(
        f + (D - f) * 0.65 + a * K * 0.94,
        g + (E - g) * 0.65 + a * L * 0.94,
        D + a * K * 0.9,
        E + a * L * 0.9,
        t + (D - t) * b + a * K * 0.31,
        u + (E - u) * b + a * L * 0.31,
      ));
  }
  a.stroke(M);
  let N = Math.min(0.09, 1.45 / F),
    O = (f - t) * N,
    P = (g - u) * N,
    Q = new Path2D();
  (Q.moveTo(v, w),
    Q.bezierCurveTo(
      p + 0.48 * O,
      q + 0.48 * P,
      r + 1.16 * O,
      s + 1.16 * P,
      t + O,
      u + P,
    ),
    Q.bezierCurveTo(
      x + 1.1 * O,
      y + 1.1 * P,
      z + 0.55 * O,
      A + 0.55 * P,
      B,
      C,
    ));
  let R = new Path2D(Q);
  (R.bezierCurveTo(z, A, x, y, t, u),
    R.bezierCurveTo(r, s, p, q, v, w),
    R.closePath(),
    (a.fillStyle = "rgba(255, 255, 255, 0.22)"),
    a.fill(R),
    (a.lineWidth = 0.22),
    a.stroke(Q));
  let S = a.createLinearGradient(f, g, t, u);
  (S.addColorStop("in" === h ? 0.43 : 0.23, "rgba(255, 255, 255, 0)"),
    S.addColorStop(
      0.78,
      d ? "rgba(255, 255, 255, 0.25)" : "rgba(255, 255, 255, 0.5)",
    ),
    S.addColorStop(
      1,
      d ? "rgba(255, 255, 255, 0.16)" : "rgba(255, 255, 255, 0.32)",
    ),
    (a.strokeStyle = S),
    (a.lineWidth = 1.45),
    a.stroke(G),
    a.restore(),
    (a.strokeStyle = l.edge),
    (a.lineWidth = 0.32),
    a.stroke(G),
    j(a, G, d));
}
let l = [
    [-2.5, -8.1, -7.55, -12.35],
    [-2.8, -9.25, -7.3, -13.45],
    [-2.7, -9.55, -6.6, -14.65],
    [-2.95, -9.5, -6.15, -15.7],
    [-2.15, -9.8, -5.3, -16.5],
    [-1.95, -9.65, -4.25, -16.1],
    [-1.8, -10.1, -3.55, -17.15],
    [-1.38, -10, -2.3, -16.8],
    [-0.8, -10.1, -1.05, -17.35],
    [-0.2, -9.9, 0.28, -17],
    [0.4, -10.1, 1.5, -17.57],
    [1, -9.8, 2.65, -16.65],
    [1.5, -10.2, 3.7, -17.1],
    [2, -9.3, 4.6, -16.05],
    [2.4, -9.85, 5.65, -16.2],
    [2.6, -9.1, 6.35, -15.05],
    [2.75, -8.7, 7.25, -14.1],
    [2.5, -8.4, 7.65, -12.8],
  ],
  m = [
    [-1.95, -8.6, -5.6, -13],
    [-1.65, -8.65, -4.15, -11.65],
    [-0.95, -8.4, -2.28, -12.45],
    [0.36, -8.65, 0.34, -11.95],
    [1.2, -8.75, 2.54, -12.28],
    [1.9, -8.7, 5.05, -12.65],
  ];
function n(a, b, c) {
  let d = new Path2D(),
    e = new Path2D();
  for (let [a, c, f, g] of b) {
    let b = f - a,
      h = c - g;
    (d.moveTo(a - 0.22, c),
      d.quadraticCurveTo(a + 0.38 * b - 0.24, c - 0.66 * h, f - 0.16, g),
      d.lineTo(f + 0.16, g),
      d.quadraticCurveTo(a + 0.38 * b + 0.24, c - 0.66 * h, a + 0.22, c),
      d.closePath());
    let i = 0.55 * Math.atan2(b, h),
      j = 0.27 + 0.017 * Math.abs(b);
    (e.moveTo(f + j * Math.cos(i), g + j * Math.sin(i)),
      e.ellipse(f, g, j, 0.48, i, 0, 2 * Math.PI),
      e.closePath());
  }
  ((a.fillStyle = "#f0cf6a"),
    a.fill(d),
    j(a, d, c),
    (a.fillStyle = "#e2b24a"),
    a.fill(e),
    j(a, e, c));
}
function o(a, b) {
  a.save();
  let c = new Path2D();
  (c.moveTo(-1.7, -8.6),
    c.quadraticCurveTo(0, -9.2, 1.65, -8.6),
    c.quadraticCurveTo(1.12, -2.7, 1.45, 3.6),
    c.quadraticCurveTo(-0.05, 4, -1.55, 3.6),
    c.quadraticCurveTo(-1.3, -2.2, -1.7, -8.6),
    c.closePath(),
    (a.fillStyle = "#668463"),
    a.fill(c),
    j(a, c, b),
    n(a, l, b));
  let d = new Path2D();
  (d.moveTo(-4.65, -15.4),
    d.lineTo(4.65, -15.4),
    d.bezierCurveTo(4.05, -12.5, 2.8, -9.6, 1.52, -7.9),
    d.quadraticCurveTo(-0.15, -7.25, -1.62, -7.95),
    d.bezierCurveTo(-2.85, -9.35, -4.4, -12.95, -4.65, -15.4),
    d.closePath());
  let e = a.createLinearGradient(-3.2, -15.4 + 0.7, 3.8, -8.3);
  (e.addColorStop(0, "#b9c26c"),
    e.addColorStop(0.55, "#aab666"),
    e.addColorStop(1, "#93a35c"),
    (a.fillStyle = e),
    a.fill(d),
    j(a, d, b));
  let f = new Path2D();
  for (let [b, c] of (f.ellipse(0, -15.4, 4.65, 1.35, 0, 0, 2 * Math.PI),
  (a.fillStyle = "#d9d98a"),
  a.fill(f),
  (a.fillStyle = "rgba(94, 110, 61, 0.63)"),
  [
    [-3.25, -0.02],
    [-2.15, -0.57],
    [-1.75, 0.53],
    [-0.65, 0.04],
    [0.45, -0.67],
    [1, 0.55],
    [2.03, -0.27],
    [3.03, 0.24],
  ]))
    (a.beginPath(),
      a.ellipse(b, -15.4 + c, 0.22, 0.14, 0, 0, 2 * Math.PI),
      a.fill());
  (j(a, f, b), n(a, m, b), a.restore());
}
let p = [
    { n: 9, len: 31, lift: 0.22, twist: 0 },
    { n: 8, len: 26, lift: 0.62, twist: 0.36 },
    { n: 6, len: 19, lift: 1.05, twist: 0.1 },
  ].flatMap(({ n: a, len: b, lift: c, twist: d }, e) =>
    Array.from({ length: a }, (f, g) => {
      let h = 43758.5453 * Math.sin(12.9898 * g + 78.233 * e),
        i = h - Math.floor(h);
      return {
        a: (g / a) * Math.PI * 2 + d + (i - 0.5) * 0.18,
        len: b * (0.9 + 0.2 * i),
        lift: c + (i - 0.5) * 0.12,
        ring: e,
      };
    }),
  ),
  q = p
    .filter((a) => 0 > Math.sin(a.a))
    .sort((a, b) => a.ring - b.ring || Math.sin(a.a) - Math.sin(b.a)),
  r = p
    .filter((a) => Math.sin(a.a) >= 0)
    .sort((a, b) => b.ring - a.ring || Math.sin(a.a) - Math.sin(b.a)),
  s = Array.from({ length: 22 }, (a, b) => {
    let c = (b / 22) * Math.PI * 2 + 0.2 * Math.sin(3.1 * b),
      d = 4.6 * Math.cos(c),
      e = -3 + 4.6 * Math.sin(c) * 0.42;
    return [d, e, 1.35 * d, e - 6.5 - 1.5 * Math.cos(1.7 * b)];
  });
function t(a, b, c, d) {
  let e = i[b],
    f = Math.cos(c.a),
    g = Math.sin(c.a),
    h = c.len * Math.cos(c.lift),
    k = 3.5 * f,
    l = -2 + 3.5 * g * 0.42,
    m = k + f * h,
    n = l + g * h * 0.42 - c.len * Math.sin(c.lift) * 0.91,
    o = 0.25 * c.len,
    p = -g * o,
    q = f * o * 0.42,
    r = m - k,
    s = n - l,
    t = 0.22 * Math.sin(3 * c.a + c.ring),
    u = p * t,
    v = q * t,
    w = new Path2D();
  (w.moveTo(k, l),
    w.bezierCurveTo(
      k + 0.25 * r + p + u,
      l + 0.25 * s + q + v,
      k + 0.72 * r + 0.8 * p + u,
      l + 0.72 * s + 0.8 * q + v,
      m,
      n,
    ),
    w.bezierCurveTo(
      k + 0.72 * r - 0.8 * p + u,
      l + 0.72 * s - 0.8 * q + v,
      k + 0.25 * r - p + u,
      l + 0.25 * s - q + v,
      k,
      l,
    ),
    w.closePath());
  let x = a.createLinearGradient(k, l, m, n);
  (x.addColorStop(0, e.base[0]),
    x.addColorStop(0.4, e.base[1 + Math.min(1, c.ring)]),
    x.addColorStop(0.78, e.tip[0]),
    x.addColorStop(1, e.tip[0 === c.ring ? 2 : 1]),
    (a.fillStyle = x),
    a.fill(w),
    a.save(),
    a.clip(w));
  let y = a.createLinearGradient(k - p, l - q, k + p, l + q);
  (y.addColorStop(0, "rgba(255, 255, 255, 0)"),
    y.addColorStop(
      0.5,
      `rgba(255, 255, 255, ${0 === c.ring ? 0.18 : 0.3})`,
    ),
    y.addColorStop(1, "rgba(255, 255, 255, 0)"),
    (a.fillStyle = y),
    a.fillRect(-60, -60, 120, 100),
    0 === c.ring &&
      g > 0 &&
      ((a.fillStyle = e.dark), a.fillRect(-60, -60, 120, 100)),
    a.restore(),
    (a.strokeStyle = e.vein),
    (a.lineWidth = 0.35),
    a.beginPath(),
    a.moveTo(k + 0.08 * r, l + 0.08 * s),
    a.quadraticCurveTo(
      k + 0.5 * r + u,
      l + 0.5 * s + v,
      k + 0.85 * r,
      l + 0.85 * s,
    ),
    a.stroke(),
    (a.strokeStyle = e.edge),
    (a.lineWidth = 0.45),
    a.stroke(w),
    j(a, w, d));
}
let u = {
    fog: "#e2ebf1",
    water: ["#c2d6e4", "#8fb3cb", "#4f7896"],
    deep: "30, 54, 78",
    mist: "226, 235, 242",
    bank: "234, 241, 246",
    vignette: "26, 46, 66",
    stone: ["#6a6f6a", "#565c58", "#343c3d"],
    moss: "96, 116, 78",
    lightning: "244, 246, 255",
    dusk: 0,
    mirror: 0.9,
  },
  v = {
    fog: "#10161d",
    water: ["#1f2d3b", "#1a2938", "#111c27"],
    deep: "4, 10, 18",
    mist: "30, 40, 52",
    bank: "44, 58, 74",
    vignette: "2, 6, 12",
    stone: ["#3a434b", "#2a323a", "#181f26"],
    moss: "40, 54, 42",
    lightning: "190, 204, 236",
    dusk: 0.38,
    mirror: 0.62,
  },
  w = {
    ...u,
    fog: "#e6eff7",
    mist: "230, 239, 247",
    bank: "230, 239, 247",
  },
  x = 0.5,
  y = { rain: 0, fog: 0, wind: 0, storm: 0, heat: 0 },
  z = "pond-weather",
  A = "(prefers-reduced-motion: reduce)";
function B(a) {
  let b = window.matchMedia(A);
  return (
    b.addEventListener("change", a),
    () => b.removeEventListener("change", a)
  );
}
let C = [
    ["#5f8c5e", "#3c6444"],
    ["#6f9a66", "#46704b"],
    ["#557f57", "#34583d"],
    ["#7aa36f", "#4d7650"],
  ],
  D = [
    ["#7aa58a", "#4b7660"],
    ["#6f9c80", "#436d57"],
    ["#82ab8c", "#527c63"],
    ["#6a957a", "#3f6852"],
  ],
  E = "#587758",
  F = { x: 0, y: 0, push: 0, vel: 0 },
  G = { night: !1, still: !1, wind: 0, stir: 0, res: 1 };
function H(a, b) {
  let c = a - F.x,
    d = b - F.y;
  return F.push * Math.exp(-(c * c + d * d) / 12100);
}
function I(a, b) {
  let c = G.wind + G.stir;
  return c
    ? 14 *
        c *
        (0.55 +
          0.45 *
            Math.sin(0.5 * b - 0.012 * a) *
            Math.sin(0.21 * b - 0.004 * a + 1))
    : 0;
}
let J = [
    {
      dx: -150,
      dy: -10,
      r: 50,
      tilt: 0,
      squash: 0.3,
      notch: 2.4,
      shade: 1,
      raised: 0,
      phase: 1.2,
    },
    {
      dx: -145,
      dy: -40,
      r: 44,
      tilt: -0.55,
      squash: 0.55,
      notch: 2.1,
      shade: 2,
      raised: 72,
      phase: 2.1,
    },
    {
      dx: 8,
      dy: -30,
      r: 40,
      tilt: 0.35,
      squash: 0.5,
      notch: 1,
      shade: 1,
      raised: 95,
      phase: 2.7,
    },
    {
      dx: 75,
      dy: -40,
      r: 34,
      tilt: -0.2,
      squash: 0.5,
      notch: 1.8,
      shade: 0,
      raised: 150,
      phase: 1.7,
    },
    {
      dx: 133,
      dy: -20,
      r: 40,
      tilt: 0.3,
      squash: 0.45,
      notch: 1.4,
      shade: 2,
      raised: 72,
      phase: 0.5,
    },
    {
      dx: -300,
      dy: -4,
      r: 38,
      tilt: 0,
      squash: 0.29,
      notch: 1.5,
      shade: 1,
      raised: 0,
      phase: 2.4,
    },
    {
      dx: -232,
      dy: -24,
      r: 36,
      tilt: 0.3,
      squash: 0.5,
      notch: 2.8,
      shade: 3,
      raised: 96,
      phase: 1.8,
    },
    {
      dx: 170,
      dy: 18,
      r: 34,
      tilt: 0.08,
      squash: 0.32,
      notch: 1.1,
      shade: 0,
      raised: 0,
      phase: 2.9,
    },
    {
      dx: 195,
      dy: -30,
      r: 36,
      tilt: 0.42,
      squash: 0.5,
      notch: 1.6,
      shade: 2,
      raised: 112,
      phase: 0.9,
    },
    {
      dx: -380,
      dy: -14,
      r: 36,
      tilt: 0.3,
      squash: 0.48,
      notch: 2.6,
      shade: 2,
      raised: 88,
      phase: 1.6,
    },
    {
      dx: -260,
      dy: -30,
      r: 38,
      tilt: -0.36,
      squash: 0.5,
      notch: 0.9,
      shade: 0,
      raised: 140,
      phase: 2.5,
    },
    {
      dx: 25,
      dy: -36,
      r: 34,
      tilt: -0.3,
      squash: 0.5,
      notch: 2.2,
      shade: 2,
      raised: 130,
      phase: 0.3,
    },
    {
      dx: 280,
      dy: 10,
      r: 36,
      tilt: 0.36,
      squash: 0.5,
      notch: 1.4,
      shade: 1,
      raised: 88,
      phase: 1.3,
    },
    {
      dx: -200,
      dy: 30,
      r: 26,
      tilt: 0,
      squash: 0.29,
      notch: 1.2,
      shade: 2,
      raised: 0,
      phase: 0.9,
    },
    {
      dx: -40,
      dy: 58,
      r: 30,
      tilt: 0,
      squash: 0.3,
      notch: 2.1,
      shade: 0,
      raised: 0,
      phase: 2.7,
    },
    {
      dx: -250,
      dy: 66,
      r: 44,
      tilt: 0,
      squash: 0.31,
      notch: 2.9,
      shade: 1,
      raised: 0,
      phase: 1.8,
    },
    {
      dx: -120,
      dy: 70,
      r: 38,
      tilt: 0,
      squash: 0.32,
      notch: 0.4,
      shade: 3,
      raised: 0,
      phase: 0.2,
    },
  ].sort((a, b) => a.dy - b.dy),
  K = [
    {
      dx: -19,
      base: -10,
      h: 262,
      kind: "pink",
      k: 0.85,
      lean: -0.09,
      phase: 0.4,
    },
    {
      dx: 78,
      base: -20,
      h: 240,
      kind: "pink",
      k: 1,
      lean: -0.1,
      phase: 1.3,
      cycle: !0,
    },
    {
      dx: 15,
      base: -5,
      h: 196,
      kind: "pink",
      k: 0.95,
      lean: 0.2,
      phase: 2.2,
    },
    {
      dx: 128,
      base: -10,
      h: 138,
      kind: "pink",
      k: 0.75,
      lean: -0.17,
      phase: 0.9,
    },
    {
      dx: -55,
      base: 30,
      h: 122,
      kind: "pink",
      k: 1.35,
      lean: 0.05,
      phase: 2.8,
    },
    {
      dx: -92,
      base: 25,
      h: 52,
      kind: "pink",
      k: 1.3,
      lean: -0.08,
      phase: 1.7,
    },
    {
      dx: 90,
      base: 45,
      h: 35,
      kind: "white",
      k: 1.15,
      lean: -0.15,
      phase: 0.2,
    },
    {
      dx: 12,
      base: 60,
      h: 40,
      kind: "white",
      k: 1.2,
      lean: 0.1,
      phase: 2.5,
    },
    {
      dx: 165,
      base: 75,
      h: 22,
      kind: "white",
      k: 1.25,
      lean: -0.05,
      phase: 1.1,
      cycle: !0,
    },
    {
      dx: -205,
      base: -24,
      h: 205,
      kind: "pink",
      k: 0.8,
      lean: -0.12,
      phase: 1.5,
    },
    {
      dx: -322,
      base: 42,
      h: 8,
      kind: "white",
      k: 1.05,
      lean: 0.04,
      phase: 0.7,
    },
    {
      dx: -178,
      base: 50,
      h: 6,
      kind: "pink",
      k: 0.95,
      lean: -0.06,
      phase: 2.6,
      tint: "indigo",
    },
    {
      dx: -312,
      base: -20,
      h: 85,
      kind: "white",
      k: 1,
      lean: -0.06,
      phase: 0.1,
    },
    {
      dx: -162,
      base: -18,
      h: 118,
      kind: "pink",
      k: 1,
      lean: 0.08,
      phase: 1.6,
      cycle: !0,
    },
  ].sort((a, b) => a.base - b.base),
  L = ["blush", "pink", "deep"],
  M = (a) =>
    a.tint ?? ("pink" === a.kind ? L[Math.floor(7 * a.phase) % 3] : a.kind),
  N = (a) => a.h < az && !a.cycle,
  O = [
    {
      dx: -82,
      dy: -12,
      r: 38,
      tilt: -0.4,
      squash: 0.5,
      notch: 1.9,
      shade: 2,
      raised: 96,
      phase: 0.8,
    },
    {
      dx: 40,
      dy: -22,
      r: 32,
      tilt: 0.38,
      squash: 0.5,
      notch: 1.2,
      shade: 1,
      raised: 132,
      phase: 2.3,
    },
    {
      dx: -10,
      dy: 8,
      r: 40,
      tilt: 0,
      squash: 0.3,
      notch: 2.2,
      shade: 0,
      raised: 0,
      phase: 1.4,
    },
    {
      dx: 95,
      dy: 18,
      r: 30,
      tilt: 0,
      squash: 0.31,
      notch: 0.8,
      shade: 3,
      raised: 0,
      phase: 2,
    },
  ].sort((a, b) => a.dy - b.dy),
  P = [
    {
      dx: 0,
      base: -14,
      h: 160,
      kind: "pink",
      k: 0.95,
      lean: -0.08,
      phase: 1.9,
      cycle: !0,
    },
    {
      dx: 70,
      base: -4,
      h: 112,
      kind: "pink",
      k: 0.8,
      lean: 0.1,
      phase: 0.6,
    },
    {
      dx: -40,
      base: 24,
      h: 58,
      kind: "pink",
      k: 1.1,
      lean: 0.06,
      phase: 2.4,
    },
  ].sort((a, b) => a.base - b.base),
  Q = [
    {
      x: 0.05,
      y: 0.6,
      k: 0.55,
      r: 54,
      tilt: 0.05,
      squash: 0.24,
      notch: 1.6,
      shade: 0,
      phase: 0.4,
    },
    {
      x: 0.12,
      y: 0.63,
      k: 0.55,
      r: 40,
      tilt: -0.1,
      squash: 0.26,
      notch: 2.3,
      shade: 2,
      phase: 1.1,
      lily: "pink",
      tint: "rose",
    },
    {
      x: 0.24,
      y: 0.56,
      k: 0.44,
      r: 46,
      tilt: 0.08,
      squash: 0.22,
      notch: 1.1,
      shade: 1,
      phase: 2,
    },
    {
      x: 0.33,
      y: 0.6,
      k: 0.5,
      r: 40,
      tilt: -0.06,
      squash: 0.24,
      notch: 2.7,
      shade: 3,
      phase: 0.8,
      lily: "pink",
      tint: "indigo",
    },
    {
      x: 0.43,
      y: 0.54,
      k: 0.4,
      r: 44,
      tilt: 0.04,
      squash: 0.22,
      notch: 0.6,
      shade: 2,
      phase: 1.6,
    },
    {
      x: 0.5,
      y: 0.57,
      k: 0.42,
      r: 38,
      tilt: -0.08,
      squash: 0.24,
      notch: 1.9,
      shade: 0,
      phase: 2.4,
      lily: "white",
    },
    {
      x: 0.58,
      y: 0.52,
      k: 0.36,
      r: 42,
      tilt: 0.06,
      squash: 0.22,
      notch: 2.9,
      shade: 1,
      phase: 0.2,
    },
    {
      x: 0.18,
      y: 0.6,
      k: 0.45,
      r: 40,
      tilt: 0.04,
      squash: 0.22,
      notch: 2,
      shade: 1,
      phase: 1.7,
      lily: "pink",
      tint: "yellow",
    },
    {
      x: 0.38,
      y: 0.57,
      k: 0.42,
      r: 42,
      tilt: -0.05,
      squash: 0.22,
      notch: 0.4,
      shade: 3,
      phase: 2.8,
    },
  ],
  R = [
    {
      x: 0.07,
      y: 0.8,
      k: 0.8,
      r: 46,
      tilt: 0.05,
      squash: 0.28,
      notch: 1.6,
      shade: 2,
      phase: 0.6,
      lily: "pink",
      tint: "rose",
    },
    {
      x: 0.12,
      y: 0.77,
      k: 0.85,
      r: 40,
      tilt: -0.06,
      squash: 0.28,
      notch: 2.4,
      shade: 0,
      phase: 1.4,
      lily: "white",
    },
    {
      x: 0.21,
      y: 0.73,
      k: 0.7,
      r: 38,
      tilt: 0.04,
      squash: 0.26,
      notch: 0.9,
      shade: 1,
      phase: 2.2,
      lily: "pink",
      tint: "rose",
    },
    {
      x: 0.25,
      y: 0.84,
      k: 0.9,
      r: 42,
      tilt: -0.04,
      squash: 0.28,
      notch: 2.8,
      shade: 3,
      phase: 0.3,
      lily: "pink",
      tint: "yellow",
    },
    {
      x: 0.31,
      y: 0.79,
      k: 0.7,
      r: 34,
      tilt: 0.06,
      squash: 0.26,
      notch: 1.3,
      shade: 0,
      phase: 1.9,
    },
    {
      x: 0.02,
      y: 0.9,
      k: 0.95,
      r: 50,
      tilt: 0.04,
      squash: 0.28,
      notch: 2.1,
      shade: 1,
      phase: 2.6,
    },
    {
      x: 0.04,
      y: 0.7,
      k: 0.65,
      r: 42,
      tilt: -0.05,
      squash: 0.26,
      notch: 0.7,
      shade: 3,
      phase: 1,
    },
    {
      x: 0.15,
      y: 0.9,
      k: 0.95,
      r: 44,
      tilt: 0.05,
      squash: 0.28,
      notch: 1,
      shade: 2,
      phase: 0.2,
      lily: "white",
    },
    {
      x: 0.16,
      y: 0.69,
      k: 0.6,
      r: 40,
      tilt: 0.03,
      squash: 0.26,
      notch: 2.9,
      shade: 0,
      phase: 2,
    },
    {
      x: 0.28,
      y: 0.7,
      k: 0.62,
      r: 36,
      tilt: -0.04,
      squash: 0.26,
      notch: 1.9,
      shade: 2,
      phase: 0.9,
      lily: "pink",
      tint: "rose",
    },
    {
      x: 0.34,
      y: 0.91,
      k: 0.95,
      r: 46,
      tilt: 0.04,
      squash: 0.28,
      notch: 2.3,
      shade: 1,
      phase: 1.5,
      lily: "pink",
      tint: "yellow",
    },
    {
      x: 0.38,
      y: 0.74,
      k: 0.7,
      r: 40,
      tilt: -0.06,
      squash: 0.26,
      notch: 0.5,
      shade: 3,
      phase: 2.4,
    },
    {
      x: 0.42,
      y: 0.85,
      k: 0.8,
      r: 38,
      tilt: 0.05,
      squash: 0.28,
      notch: 1.6,
      shade: 0,
      phase: 0.7,
      lily: "white",
    },
    {
      x: 0.01,
      y: 0.78,
      k: 0.75,
      r: 44,
      tilt: -0.03,
      squash: 0.27,
      notch: 2.5,
      shade: 0,
      phase: 0.4,
    },
    {
      x: 0.09,
      y: 0.96,
      k: 1,
      r: 48,
      tilt: 0.05,
      squash: 0.28,
      notch: 1.2,
      shade: 3,
      phase: 1.8,
    },
    {
      x: 0.1,
      y: 0.68,
      k: 0.55,
      r: 40,
      tilt: 0.04,
      squash: 0.25,
      notch: 1.8,
      shade: 2,
      phase: 2.9,
    },
    {
      x: 0.19,
      y: 0.8,
      k: 0.8,
      r: 42,
      tilt: -0.05,
      squash: 0.28,
      notch: 0.4,
      shade: 1,
      phase: 0.8,
    },
    {
      x: 0.22,
      y: 0.97,
      k: 1,
      r: 46,
      tilt: 0.03,
      squash: 0.28,
      notch: 2.7,
      shade: 0,
      phase: 2.3,
    },
    {
      x: 0.23,
      y: 0.65,
      k: 0.5,
      r: 38,
      tilt: -0.04,
      squash: 0.24,
      notch: 1.4,
      shade: 3,
      phase: 1.2,
    },
    {
      x: 0.29,
      y: 0.88,
      k: 0.85,
      r: 40,
      tilt: 0.05,
      squash: 0.28,
      notch: 2,
      shade: 2,
      phase: 0.1,
    },
    {
      x: 0.33,
      y: 0.67,
      k: 0.55,
      r: 38,
      tilt: 0.04,
      squash: 0.25,
      notch: 0.8,
      shade: 1,
      phase: 2.6,
    },
    {
      x: 0.4,
      y: 0.95,
      k: 0.95,
      r: 44,
      tilt: -0.04,
      squash: 0.28,
      notch: 1.5,
      shade: 3,
      phase: 1.6,
    },
    {
      x: 0.45,
      y: 0.72,
      k: 0.65,
      r: 38,
      tilt: 0.06,
      squash: 0.26,
      notch: 2.4,
      shade: 0,
      phase: 0.5,
    },
    {
      x: 0.48,
      y: 0.9,
      k: 0.8,
      r: 40,
      tilt: -0.03,
      squash: 0.28,
      notch: 1.1,
      shade: 2,
      phase: 2,
    },
    {
      x: 0.06,
      y: 0.86,
      k: 0.7,
      r: 36,
      tilt: 0.04,
      squash: 0.27,
      notch: 2.9,
      shade: 1,
      phase: 1.3,
    },
  ].sort((a, b) => a.y - b.y),
  S = [
    { lily: "pink", tint: "rose" },
    { lily: "white" },
    { lily: "pink", tint: "yellow" },
    { lily: "white" },
    { lily: "pink" },
  ];
function T(a, b, c, d, e, f, g, h, i, j) {
  let k = $(a),
    l = [];
  for (let a = 0; a < c; a++)
    for (let m = 0; m < b; m++) {
      if (0.35 > k()) continue;
      let n = (a + 0.15 + 0.7 * k()) / c,
        o = (m + (a % 2 ? 0.5 : 0) + 0.6 * k() - 0.3) / b,
        p = k() < j ? S[Math.floor(k() * S.length)] : {};
      l.push({
        x: d + o * (e - d),
        y: f + n * (g - f),
        k: h + (i - h) * n,
        r: 30 + 24 * k(),
        tilt: (k() - 0.5) * 0.14,
        squash: 0.22 + 0.07 * n,
        notch: 3 * k(),
        shade: Math.floor(4 * k()),
        phase: 3 * k(),
        ...p,
      });
    }
  return l.sort((a, b) => a.y - b.y);
}
let U = T(7, 16, 2, -0.02, 1.02, 0.5, 0.62, 0.4, 0.5, 0.18),
  V = T(19, 13, 2, -0.02, 1.02, 0.6, 0.74, 0.5, 0.62, 0.22),
  W = T(31, 9, 1, -330, 170, -26, -8, 0.6, 0.66, 0.35),
  X = T(43, 8, 2, -320, 160, 0, 52, 0.72, 0.95, 0.4),
  Y = [
    ...[...Q, ...R, ...U, ...V].map((a) => [a, !1]),
    ...[...W, ...X].map((a) => [a, !0]),
  ];
function Z(a, b, c, d, e, f) {
  var g, h;
  let i,
    j,
    k = ae(b.y);
  (a.save(),
    a.translate(c * b.x, d * b.y),
    a.scale(b.k * e, b.k * e),
    aO(
      a,
      {
        dx: 0,
        dy: 0,
        r: b.r,
        tilt: b.tilt,
        squash: k,
        notch: b.notch,
        shade: b.shade,
        raised: 0,
        phase: b.phase,
      },
      f,
    ),
    b.lily &&
      ((g = a),
      (h = {
        dx: 0,
        base: 0,
        h: 4,
        kind: b.lily,
        k: 1,
        lean: 0,
        phase: b.phase,
        tint: b.tint,
      }),
      (i = 1.2 * Math.sin(0.6 * f + h.phase)),
      g.save(),
      g.translate(h.dx + i, h.base - h.h),
      g.rotate(h.lean + 0.012 * i),
      g.scale(h.k, h.k),
      g.save(),
      g.translate(3, 7),
      g.scale(1, 0.3),
      (j = g.createRadialGradient(0, 0, 0, 0, 0, 30)).addColorStop(
        0,
        "rgba(14, 30, 24, 0.34)",
      ),
      j.addColorStop(1, "rgba(14, 30, 24, 0)"),
      (g.fillStyle = j),
      g.fillRect(-32, -32, 64, 64),
      g.restore(),
      aG(g, h, 1),
      g.restore()),
    a.restore());
}
function $(a) {
  return () => {
    let b = Math.imul((a = (a + 0x6d2b79f5) | 0) ^ (a >>> 15), 1 | a);
    return (
      (((b = (b + Math.imul(b ^ (b >>> 7), 61 | b)) ^ b) ^ (b >>> 14)) >>>
        0) /
      0x100000000
    );
  };
}
let _ = new Map(),
  aa = new WeakSet(),
  ab = new WeakMap();
function ac(a, b, c, d, e, f, g, h = !1) {
  if (aa.has(a)) {
    (a.save(), g(a), a.restore());
    return;
  }
  let i = a.getTransform(),
    j = Math.hypot(i.a, i.b) * G.res,
    k = Math.hypot(i.c, i.d) * G.res,
    l = 1e-6 > Math.abs(i.b) && 1e-6 > Math.abs(i.c),
    m = h && l && i.a > 1e-6 && i.d > 1e-6,
    n = m ? j : Math.max(0.5, Math.ceil(1.25 * j * 4) / 4),
    o = m ? k : Math.max(0.5, Math.ceil(1.25 * k * 4) / 4),
    p = m ? `${b} @${n}x${o}` : `${b} @stable`,
    q = _.get(p),
    r = q ? Math.max(q.resX, n) : n,
    s = q ? Math.max(q.resY, o) : o;
  if (!q || r > q.resX || s > q.resY) {
    let a = document.createElement("canvas");
    ((a.width = Math.ceil(e * r)), (a.height = Math.ceil(f * s)));
    let b = a.getContext("2d");
    (b.scale(r, s),
      b.translate(-c, -d),
      ab.set(b, Math.max(j, k)),
      g(b),
      (q = { img: a, resX: r, resY: s }),
      _.set(p, q));
  }
  a.imageSmoothingQuality = "high";
  let t = q.img.width / q.resX,
    u = q.img.height / q.resY;
  if (m) {
    let b = (Math.round(i.a * c + i.e) - (i.a * c + i.e)) / i.a,
      e = (Math.round(i.d * d + i.f) - (i.d * d + i.f)) / i.d;
    a.drawImage(q.img, c + b, d + e, t, u);
    return;
  }
  a.drawImage(q.img, c, d, t, u);
}
let ad = (a) => (a < 0 ? 0 : a > 1 ? 1 : a),
  ae = (a) => 0.15 + 0.2 * ad((a - 0.5) / 0.5),
  af = (a) => 1 - Math.pow(1 - a, 3),
  ag = (a) => (a < 0.5 ? 4 * a * a * a : 1 - Math.pow(-2 * a + 2, 3) / 2),
  ah = (a, b, c) => {
    let d = [];
    for (let e = 0; e < 90; e++) {
      let f = (e / 90) * Math.PI * 2,
        g =
          1 +
          0.07 * Math.sin(2 * f + c) +
          0.05 * Math.sin(3 * f + 1.7 * c) +
          0.025 * Math.sin(7 * f + c) +
          0.01 * Math.sin(13 * f + 2 * c),
        h = Math.sin(f),
        i = h < 0 ? -Math.pow(-h, 0.8) * b * g : 12 * h;
      d.push({ x: Math.cos(f) * a * g + 0.14 * i, y: i });
    }
    return d;
  },
  ai = (() => {
    let a = $(23),
      b = [];
    for (let c = 0; c < 900; c++)
      b.push([
        2 * a() - 1,
        -a(),
        0.35 + 0.9 * a(),
        0.05 + 0.12 * a(),
        0.5 > a(),
      ]);
    return b;
  })(),
  aj = (() => {
    let a = $(31),
      b = [];
    for (let c = 0; c < 26; c++)
      b.push([2 * a() - 1, -a(), 0.08 + 0.16 * a(), a()]);
    return b;
  })(),
  ak =
    ((b = $(47)),
    Array.from({ length: 5 }, () => {
      let a = 1.5 * b() - 0.75,
        c = -0.25 - 0.6 * b(),
        d = b() * Math.PI * 2;
      return Array.from(
        { length: 4 + Math.floor(4 * b()) },
        () => (
          (d += (b() - 0.5) * 1.1),
          (a += 0.05 * Math.cos(d)),
          (c += 0.05 * Math.sin(d)),
          { x: a, y: c }
        ),
      );
    })),
  al = (() => {
    let a = $(59),
      b = [];
    for (let c = 0; c < 40; c++)
      b.push([
        2 * a() - 1,
        -0.03 - a() * a() * 0.36,
        0.03 + 0.07 * a(),
        a(),
      ]);
    return b;
  })(),
  am = (a, b, c, d, e, ...f) => {
    var g;
    let h;
    return {
      pts:
        ((g = f.map(([a, b]) => ({ x: a, y: b }))),
        (h = $(a)),
        g.flatMap((a, b) => {
          let c = g[(b + 1) % g.length];
          return Array.from({ length: 5 }, (b, d) => {
            let e = 0.07 * !!d;
            return {
              x: a.x + ((c.x - a.x) * d) / 5 + (h() - 0.5) * e,
              y: a.y + ((c.y - a.y) * d) / 5 + (h() - 0.5) * e,
            };
          });
        })),
      light: b,
      alpha: c,
      edge: d,
      fade: e,
    };
  },
  an = [
    am(
      11,
      !0,
      0.05,
      -0.47,
      -1,
      [-0.75, -0.98],
      [0.1, -1.1],
      [0.32, -0.74],
      [0.04, -0.52],
      [-0.42, -0.47],
      [-1.1, -0.6],
    ),
    am(
      13,
      !1,
      0.24,
      -0.85,
      0.6,
      [0.32, -0.74],
      [0.1, -1.1],
      [1.2, -1.1],
      [1.2, 0.1],
      [0.46, 0.1],
      [0.4, -0.32],
      [0.04, -0.52],
    ),
    am(
      17,
      !1,
      0.1,
      -0.52,
      -0.05,
      [-0.42, -0.47],
      [0.04, -0.52],
      [0.4, -0.32],
      [0.46, 0.1],
      [-0.62, 0.1],
      [-0.82, -0.24],
    ),
    am(
      19,
      !1,
      0.1,
      -0.55,
      0.1,
      [-1.1, -0.6],
      [-0.42, -0.47],
      [-0.82, -0.24],
      [-0.62, 0.1],
      [-1.3, 0.1],
    ),
    am(
      23,
      !0,
      0.05,
      -0.2,
      -0.7,
      [0.62, -0.62],
      [0.85, -0.7],
      [1.1, -0.3],
      [0.72, -0.18],
    ),
    am(
      29,
      !0,
      0.06,
      -0.66,
      -0.92,
      [-0.3, -0.86],
      [0.02, -0.92],
      [0.12, -0.72],
      [-0.18, -0.66],
    ),
  ],
  ao =
    ((c = $(83)),
    Array.from({ length: 22 }, () => {
      let a = 1.7 * c() - 0.85,
        b = -0.25 - 0.65 * c(),
        d = 0.008 + c() * c() * 0.03;
      return Array.from({ length: 9 }, (e, f) => {
        let g = (f / 9) * Math.PI * 2,
          h = d * (0.6 + 0.8 * c());
        return { x: a + Math.cos(g) * h, y: b + Math.sin(g) * h * 1.3 };
      });
    })),
  ap = (() => {
    let a = $(71),
      b = [];
    for (let c = 0; c < 14; c++)
      b.push([1.8 * a() - 0.9, -0.02 - 0.14 * a(), 0.03 + 0.08 * a()]);
    return b;
  })(),
  aq = ah(150, 200, 0.6),
  ar = ah(70, 62, 2.3);
function as(a, b = !0) {
  let c = new Path2D();
  c.moveTo(a[0].x, a[0].y);
  for (let b = 1; b < a.length; b++) c.lineTo(a[b].x, a[b].y);
  return (b && c.closePath(), c);
}
function at(a, b, c, d) {
  (a.save(),
    (a.strokeStyle = c),
    (a.lineWidth = d),
    (a.lineCap = "round"),
    (a.lineJoin = "round"),
    a.stroke(as(b, !1)),
    a.restore());
}
function au(a, b) {
  G.night &&
    (a.save(),
    a.clip(b),
    (a.globalCompositeOperation = "source-atop"),
    (a.fillStyle = "rgba(8, 14, 22, 0.22)"),
    a.fillRect(-1e4, -1e4, 2e4, 2e4),
    a.restore());
}
function av(a) {
  for (let b of (a.save(), [-1.35, 1.35])) {
    (a.save(), a.translate(0, 5), a.rotate(b));
    let c = (function () {
        let a = new Path2D();
        return (
          a.moveTo(0, 0),
          a.bezierCurveTo(2.108, -0.4, 3.604, -3.8, 3.264, -0.66 * 10),
          a.bezierCurveTo(2.856, -8.6, 0.34 * 3.4, -9, 0, -10),
          a.bezierCurveTo(
            -0.34 * 3.4,
            -9,
            -2.856,
            -8.6,
            -3.264,
            -0.66 * 10,
          ),
          a.bezierCurveTo(-3.604, -3.8, -2.108, -0.4, 0, 0),
          a.closePath(),
          a
        );
      })(),
      d = a.createLinearGradient(0, 0, 0, -10);
    (d.addColorStop(0, "#4f7350"),
      d.addColorStop(1, "#93b382"),
      (a.fillStyle = d),
      a.fill(c),
      (a.strokeStyle = "rgba(36, 62, 42, 0.4)"),
      (a.lineWidth = 0.45),
      a.stroke(c),
      a.restore());
  }
  a.restore();
}
function aw(a) {
  let b = new Path2D();
  (b.moveTo(-1.1, 9),
    b.quadraticCurveTo(-2.3, 5, -2.6, 1),
    b.lineTo(2.6, 1),
    b.quadraticCurveTo(2.3, 5, 1.1, 9),
    b.closePath(),
    (a.fillStyle = E),
    a.fill(b),
    (a.strokeStyle = "rgba(36, 62, 42, 0.35)"),
    (a.lineWidth = 0.45),
    a.stroke(b));
}
function ax(a, b, c, d = a.h) {
  let e = (function (a, b, c = a.h) {
      let d =
        Math.sin(
          b * Math.min(aD, aB * Math.sqrt(aC / Math.max(c, 1))) + a.phase,
        ) *
          (1.2 + 0.012 * a.h) *
          (1 + 1.5 * G.wind) +
        5 * H(a.dx, a.base - a.h) +
        I(a.dx, b) * (a.h / 250);
      return { x: a.dx + d, y: a.base - a.h, sway: d };
    })(a, b, d),
    f = Math.max(0, Math.min(aA, 0.5 * a.h)),
    g = a.lean + 0.012 * e.sway + c,
    h = 0.001 > Math.abs(g) ? 0.001 : g;
  return {
    x: e.x + (f * (1 - Math.cos(h))) / h,
    y: e.y + f - (f * Math.sin(h)) / h,
    sway: e.sway,
    px: e.x,
    py: e.y + f,
    len: f,
    turn: h,
  };
}
function ay(a, b, c) {
  let d = (function (a, b, c, d, e) {
    let f = b - d,
      g = [];
    for (let h = 0; h <= 16; h++) {
      let i = h / 16,
        j = 1 - i,
        k = j * j * j,
        l = 3 * j * j * i,
        m = 3 * j * i * i,
        n = i * i * i;
      g.push({
        x: k * a + l * (a + e) + m * c + n * c,
        y: k * b + l * (b - 0.35 * f) + m * (d + 0.35 * f) + n * d,
      });
    }
    return g;
  })(b.dx, b.base + 6, c.px, c.py, 53 * b.lean);
  for (let a = 1; a <= 10; a++) {
    let b = (a / 10) * c.turn;
    d.push({
      x: c.px + (c.len * (1 - Math.cos(b))) / c.turn,
      y: c.py - (c.len * Math.sin(b)) / c.turn,
    });
  }
  at(a, d, E, 2.2);
}
let az = 20,
  aA = 34,
  aB = 0.6,
  aC = 120,
  aD = 1.1,
  aE = [
    [0, -13],
    ...Array.from({ length: 6 }, (a, b) => {
      let c = (b / 6) * Math.PI * 2 + 0.3;
      return [5 * Math.cos(c), -13 + 1.5 * Math.sin(c)];
    }),
    ...Array.from({ length: 11 }, (a, b) => {
      let c = (b / 11) * Math.PI * 2;
      return [9.6 * Math.cos(c), -13 + 2.7 * Math.sin(c)];
    }),
  ];
function aF(a, b, c) {
  let d = (a, b) => parseInt(a.slice(1 + 2 * b, 3 + 2 * b), 16),
    e = [0, 1, 2].map((e) => Math.round(d(a, e) + (d(b, e) - d(a, e)) * c));
  return `rgb(${e[0]}, ${e[1]}, ${e[2]})`;
}
function aG(a, b, c, d = 1, e = !0) {
  if (c <= 0.01) return;
  if ((a.save(), (a.globalAlpha *= c), N(b))) {
    (ac(a, `lily ${M(b)} ${G.night}`, -52, -52, 104, 80, (a) =>
      (function (a, b, c) {
        for (let d of q) t(a, b, d, c);
        let d = new Path2D();
        d.ellipse(0, -3, 5.5, 2.31, 0, 0, 2 * Math.PI);
        let e = a.createRadialGradient(0, -3, 0, 0, -3, 5.5);
        for (let f of (e.addColorStop(0, "#f0d36a"),
        e.addColorStop(1, "#c99a34"),
        (a.fillStyle = e),
        a.fill(d),
        j(a, d, c),
        n(a, s, c),
        r))
          t(a, b, f, c);
      })(a, M(b), G.night),
    ),
      a.restore());
    return;
  }
  let f = (a) => {
    (e && (a.save(), a.scale(0.6, 0.6), av(a), a.restore()),
      (function (a, b, c, d) {
        a.save();
        for (let e = 0; e < h.length; e++) {
          if (6 === e) {
            let b = Math.max(0, Math.min(1, c));
            (a.save(), a.scale(0.82 + 0.18 * b, 1), o(a, d), a.restore());
          }
          k(a, b, h[e], d, c);
        }
        a.restore();
      })(a, M(b), d, G.night));
  };
  (d > 0 && d < 1
    ? f(a)
    : ac(
        a,
        `lotus bloom ${M(b)} ${d} ${G.night} ${e}`,
        -52,
        -52,
        104,
        80,
        f,
      ),
    a.restore());
}
function aH(a) {
  let b = Math.min(40, Math.max(26, 26 + 0.04 * a.h));
  return { r: b, dx: (a.lean >= 0 ? 1 : -1) * (b + 10), lift: 0.62 * a.h };
}
let aI = new Map();
function aJ(a, b, c, d, e) {
  if (d <= 0.3) return;
  (a.save(), a.translate(b + e * d * 0.9, c + 1), a.scale(1, 0.34));
  let f = a.createRadialGradient(-(0.3 * d), -(0.3 * d), 0, 0, 0, d);
  (f.addColorStop(0, "#a9c79a"),
    f.addColorStop(1, "#5f8763"),
    (a.fillStyle = f),
    a.beginPath(),
    a.moveTo(0, 0),
    a.arc(0, 0, d, -Math.PI / 2 + 0.25, 1.5 * Math.PI - 0.25),
    a.closePath(),
    a.fill(),
    (a.strokeStyle = "rgba(36, 62, 42, 0.45)"),
    (a.lineWidth = 0.6),
    a.stroke(),
    a.restore());
}
function aK(a, b, c, d, e) {
  if (d <= 0 || d >= 1) return;
  let f = 3 + e * af(d);
  (a.save(),
    (a.globalAlpha *= 0.6 * (1 - d)),
    (a.strokeStyle = "rgba(240, 246, 248, 0.9)"),
    (a.lineWidth = 0.8),
    a.beginPath(),
    a.ellipse(b, c, f, 0.3 * f, 0, 0, 2 * Math.PI),
    a.stroke(),
    a.restore());
}
function aL(a, b) {
  (a.beginPath(), a.rect(-1e4, -1e4, 2e4, 1e4 + b), a.clip());
}
function aM(a, b, c) {
  let d = !a.raised,
    e = d ? 0.15 : Math.min(0.8, 0.5 * Math.sqrt(90 / a.raised));
  return {
    x:
      a.dx +
      Math.sin(b * e + a.phase) * (d ? 0.8 : 1.2) +
      (d ? 0 : (5 * H(a.dx, a.dy - a.raised) + I(a.dx, b)) * 0.4),
    y: a.dy - a.raised + Math.sin(0.7 * b + a.phase) * (d ? 0.3 : 0.8) + c,
    tilt:
      a.tilt * (d ? 1 : 0.25) +
      0.02 * Math.sin(0.4 * b + a.phase) +
      (d ? 0 : 0.05 * G.wind * Math.sin(1.3 * b + 2 * a.phase)),
  };
}
function aN(a, b, c, d, e) {
  let f = b.dy + 4;
  (a.save(), a.translate(b.dx, f), a.scale(1, 0.24));
  let g = a.createRadialGradient(0, 0, 0, 0, 0, 0.85 * b.r);
  (g.addColorStop(0, "rgba(18, 38, 50, 0.24)"),
    g.addColorStop(1, "rgba(18, 38, 50, 0)"),
    (a.fillStyle = g),
    a.fillRect(-b.r, -b.r, 2 * b.r, 2 * b.r),
    a.restore());
  let h = aU(b, c, d, e);
  (at(
    a,
    (function (a, b, c, d, e) {
      let f = a + e,
        g = (b + d) / 2,
        h = [];
      for (let e = 0; e <= 16; e++) {
        let i = e / 16,
          j = 1 - i;
        h.push({
          x: j * j * a + 2 * j * i * f + i * i * c,
          y: j * j * b + 2 * j * i * g + i * i * d,
        });
      }
      return h;
    })(b.dx, f, h.x, h.y, -(20 * b.tilt)),
    E,
    2,
  ),
    (a.strokeStyle = "rgba(240, 246, 248, 0.35)"),
    (a.lineWidth = 0.7),
    a.beginPath(),
    a.ellipse(b.dx, f, 6, 1.6, 0, 0, 2 * Math.PI),
    a.stroke());
}
function aO(a, b, c, d = 0) {
  let e = !b.raised,
    { x: f, y: g, tilt: h } = aM(b, c, d),
    { r: i, squash: j } = b;
  b.raised && aN(a, b, f, g, h);
  let k = `pad ${i} ${j} ${b.notch} ${b.shade} ${b.phase} ${e} ${b.raised > 115} ${G.night}`;
  if ((a.save(), a.translate(f, g), e || a.rotate(h), e))
    ac(
      a,
      k,
      -1.12 * i - 2,
      -1.1 * i * j - 3,
      2.4 * i + 4,
      2.7 * i * j + 8,
      (a) =>
        (function (a, b) {
          let c,
            { r: d, squash: e, notch: f } = b;
          (a.save(), a.translate(0.1 * d, d * e * 0.42), a.scale(1, e));
          let g = a.createRadialGradient(0, 0, 0.55 * d, 0, 0, 1.12 * d);
          (g.addColorStop(0, "rgba(10, 28, 40, 0.32)"),
            g.addColorStop(1, "rgba(10, 28, 40, 0)"),
            (a.fillStyle = g),
            a.fillRect(-(1.2 * d), -(1.2 * d), 2.4 * d, 2.4 * d),
            a.restore());
          let [h, i] = C[b.shade],
            j = a.createLinearGradient(0, -d * e, 0, d * e);
          (j.addColorStop(0, h), j.addColorStop(1, i));
          let k = as(
            (function (a, b, c, d) {
              if (d) {
                let d = [{ x: 0, y: 0 }];
                for (let e = 0; e <= 40; e++) {
                  let f = c + 0.22 + (e / 40) * (2 * Math.PI - 0.44),
                    g = 1 + 0.025 * Math.sin(5 * f + a);
                  d.push({
                    x: Math.cos(f) * a * g,
                    y: Math.sin(f) * a * b * g,
                  });
                }
                return d;
              }
              let e = [];
              for (let d = 0; d < 56; d++) {
                let f = c + (d / 56) * Math.PI * 2,
                  g =
                    1 +
                    0.035 * Math.sin(7 * f + a) +
                    0.015 * Math.sin(13 * f + 2 * a);
                e.push({
                  x: Math.cos(f) * a * g,
                  y: Math.sin(f) * a * b * g,
                });
              }
              return e;
            })(d, e, f, !0),
          );
          (a.save(),
            a.translate(0, 1.6),
            (a.fillStyle = "rgba(52, 26, 34, 0.32)"),
            a.fill(k),
            a.translate(0, 1.4),
            (a.strokeStyle = "rgba(240, 248, 252, 0.3)"),
            (a.lineWidth = 1),
            a.stroke(k),
            a.restore(),
            a.save(),
            (a.fillStyle = j),
            a.fill(k),
            a.clip(k));
          let l = a.createRadialGradient(0, 0, 0.15 * d, 0, 0, d);
          (l.addColorStop(0, "rgba(200, 228, 180, 0.22)"),
            l.addColorStop(0.7, "rgba(0, 0, 0, 0)"),
            l.addColorStop(1, "rgba(18, 40, 26, 0.3)"),
            a.save(),
            a.scale(1, e),
            (a.fillStyle = l),
            a.fillRect(-d, -d, 2 * d, 2 * d),
            a.restore());
          for (let c = 1; c < 15; c++) {
            let g =
                f +
                (c / 15) * Math.PI * 2 +
                0.06 * Math.sin(2.3 * c + 5 * b.phase),
              h = Math.cos(g) * d * 0.94,
              i = Math.sin(g) * d * e * 0.94,
              j = Math.sin(1.7 * c) * d * 0.06;
            ((a.strokeStyle = "rgba(24, 48, 30, 0.26)"),
              (a.lineWidth = 0.75),
              a.beginPath(),
              a.moveTo(0, 0),
              a.quadraticCurveTo(
                0.5 * h - 0.1 * i + j,
                0.5 * i + j * e,
                h,
                i,
              ),
              a.stroke(),
              (a.strokeStyle = "rgba(214, 236, 200, 0.12)"),
              a.beginPath(),
              a.moveTo(0.8, -0.6),
              a.quadraticCurveTo(
                0.5 * h - 0.1 * i + j + 0.8,
                0.5 * i + j * e - 0.6,
                h + 0.8,
                i - 0.6,
              ),
              a.stroke());
          }
          let m = G.night ? 0.5 : 1;
          ((a.strokeStyle = `rgba(196, 224, 178, ${0.38 * m})`),
            (a.lineWidth = 2.4),
            a.stroke(k));
          let n = a.createRadialGradient(
            -(0.3 * d),
            -d * e * 0.4,
            0,
            -(0.3 * d),
            -d * e * 0.4,
            0.8 * d,
          );
          (n.addColorStop(0, `rgba(232, 244, 228, ${0.34 * m})`),
            n.addColorStop(1, "rgba(232, 244, 228, 0)"),
            (a.fillStyle = n),
            a.fillRect(-d, -d, 2 * d, 2 * d));
          let o = a.createLinearGradient(0, -d * e, 0, 0);
          (o.addColorStop(0, `rgba(240, 248, 250, ${0.24 * m})`),
            o.addColorStop(1, "rgba(240, 248, 250, 0)"),
            (a.fillStyle = o),
            a.fillRect(-d, -d * e, 2 * d, d * e),
            (a.fillStyle = "rgba(214, 232, 196, 0.6)"),
            a.beginPath(),
            a.ellipse(0, 0, 2, 2 * e + 0.6, 0, 0, 2 * Math.PI),
            a.fill());
          let p = $(Math.round(997 * b.phase + 31 * d)),
            q = Math.floor(1.5 * p());
          for (let b = 0; b < q; b++)
            aR(
              a,
              (2 * p() - 1) * 0.6 * d,
              (2 * p() - 1) * 0.6 * d * e,
              1.1 + 1.6 * p(),
            );
          a.restore();
          let r = a.createLinearGradient(-d, -d * e, d, d * e);
          (r.addColorStop(0, "rgba(226, 244, 206, 0.5)"),
            r.addColorStop(0.5, "rgba(34, 62, 42, 0.28)"),
            r.addColorStop(1, "rgba(8, 24, 16, 0.55)"),
            (a.strokeStyle = r),
            (c = a.getTransform()),
            (a.lineWidth = Math.max(
              0.9,
              1 /
                Math.max(
                  ab.get(a) ??
                    Math.max(Math.hypot(c.a, c.b), Math.hypot(c.c, c.d)),
                  1e-6,
                ),
            )),
            (a.lineJoin = "round"),
            a.stroke(k),
            au(a, k));
        })(a, b),
      !0,
    );
  else {
    let d = aS(i) - 4,
      e = 5 * H(b.dx, b.dy - b.raised) + I(b.dx, c),
      f = Math.min(1, Math.abs(e) / 10),
      g = aT(b);
    (a.translate(g.x, g.y),
      a.rotate(Math.sign(e) * aP * f),
      a.scale(1 - 0.08 * f, 1),
      a.translate(-g.x, -g.y),
      ac(
        a,
        k,
        -1.12 * i - 2,
        d,
        2.24 * i + 4,
        (function (a) {
          return 0.5 * a;
        })(i) +
          6 -
          d,
        (a) => aY(a, b),
      ));
  }
  (a.restore(),
    b.raised &&
      b.raised <= 115 &&
      0 === d &&
      (function (a, b, c, d, e, f) {
        if (G.still || Math.round(100 * b.phase) % 3) return;
        let g = (c + 7 * b.phase) % 23;
        if (g > 6.6) return;
        let { r: h } = b,
          i = 0.3 * h,
          j = 0 > Math.sin(5 * b.phase) ? -1 : 1,
          k = Math.cos(f),
          l = Math.sin(f),
          m = (a, b) => ({ x: d + a * k - b * l, y: e + a * l + b * k }),
          n = m(j * h * 0.42, -(0.3 * i)),
          o = m(0, 0.05 * i),
          p = m(j * h * 0.14, 0.95 * i),
          q = b.dy + 4;
        if (g < 0.45) {
          let b = g / 0.45;
          aQ(a, n.x, n.y - 70 * (1 - b * b), 1.1, 1.2);
          return;
        }
        if (g < 2.6) {
          let b = (g - 0.45) / 2.15,
            c = Math.max(0, 1 - 6 * b),
            d = ag(ad((b - 0.12) / 0.88));
          aQ(
            a,
            n.x + (o.x - n.x) * d,
            n.y + (o.y - n.y) * d,
            1.5 + 1.4 * c,
            1.3 - 0.7 * c,
          );
          return;
        }
        if (g < 3.8) return aQ(a, o.x, o.y, 1.7, 1.45);
        if (g < 4.7) {
          let b = ag((g - 3.8) / (4.7 - 3.8));
          aQ(
            a,
            o.x + (p.x - o.x) * b,
            o.y + (p.y - o.y) * b,
            1.7 - 0.3 * b,
            1.45 + 0.25 * b,
          );
          return;
        }
        if (g < 5.1) {
          let b = (g - 4.7) / (5.1 - 4.7);
          aQ(a, p.x, p.y + (q - p.y) * b * b, 1.2, 1.35);
          return;
        }
        let r = (g - 5.1) / 1.5;
        (aK(a, p.x, q, r, 10), aK(a, p.x, q, 1.4 * r - 0.25, 6));
      })(a, b, c, f, g, h));
}
let aP = 0.18;
function aQ(a, b, c, d, e) {
  let f = 1.3 * d,
    g = 1.3 * e;
  (a.save(),
    (a.globalAlpha *= G.night ? 0.6 : 1),
    (a.fillStyle = "rgba(30, 60, 40, 0.22)"),
    a.beginPath(),
    a.ellipse(b + 0.4, c + 0.7 * g, 1.1 * f, 0.45 * g, 0, 0, 2 * Math.PI),
    a.fill());
  let h = a.createRadialGradient(
    b - 0.35 * f,
    c - 0.4 * g,
    0,
    b,
    c,
    Math.max(f, g),
  );
  (h.addColorStop(0, "rgba(255, 255, 255, 0.95)"),
    h.addColorStop(0.45, "rgba(226, 238, 234, 0.7)"),
    h.addColorStop(1, "rgba(150, 182, 170, 0.55)"),
    (a.fillStyle = h),
    a.beginPath(),
    a.ellipse(b, c, f, g, 0, 0, 2 * Math.PI),
    a.fill(),
    (a.strokeStyle = "rgba(40, 70, 60, 0.3)"),
    (a.lineWidth = 0.35),
    a.stroke(),
    a.restore());
}
function aR(a, b, c, d) {
  ((a.fillStyle = "rgba(20, 44, 28, 0.25)"),
    a.beginPath(),
    a.ellipse(b + 0.6, c + 0.8, d, 0.75 * d, 0, 0, 2 * Math.PI),
    a.fill(),
    (a.fillStyle = "rgba(226, 240, 222, 0.45)"),
    a.beginPath(),
    a.ellipse(b, c, d, 0.75 * d, 0, 0, 2 * Math.PI),
    a.fill(),
    (a.fillStyle = "rgba(255, 255, 255, 0.95)"),
    a.beginPath(),
    a.arc(b - 0.35 * d, c - 0.3 * d, 0.28 * d, 0, 2 * Math.PI),
    a.fill());
}
function aS(a) {
  return -(0.325 * a);
}
function aT(a) {
  return a.raised > 115
    ? { x: 0, y: 0.3 * a.r * 0.25 }
    : { x: 0, y: 0.5 * a.r };
}
function aU(a, b, c, d) {
  let e = aT(a);
  return {
    x: b + e.x * Math.cos(d) - e.y * Math.sin(d),
    y: c + e.x * Math.sin(d) + e.y * Math.cos(d),
  };
}
let aV = new Map();
function aW(a, b, c) {
  let d = 1 - 0.7 * c;
  (a.save(),
    a.clip(aZ(b, aX(b.r, b.phase))),
    (a.globalCompositeOperation = "source-atop"),
    a.scale(1, 0.3));
  let e = a.createRadialGradient(0, 0, 0, 0, 0, b.r);
  (e.addColorStop(0, `rgba(156, 132, 70, ${0.35 * c ** 3})`),
    e.addColorStop(
      Math.max(0, d - 0.3),
      `rgba(156, 132, 70, ${0.35 * c ** 3})`,
    ),
    e.addColorStop(d, `rgba(146, 112, 58, ${0.55 * c})`),
    e.addColorStop(1, `rgba(116, 84, 42, ${0.8 * c})`),
    (a.fillStyle = e),
    a.fillRect(-1e4, -1e4, 2e4, 2e4),
    a.restore());
}
function aX(a, b) {
  let c = [];
  for (let d = 0; d <= 96; d++) {
    let e = (d / 96) * Math.PI * 2,
      f =
        1 +
        0.04 * Math.sin(7 * e + 5 * b) +
        0.018 * Math.sin(13 * e + 9 * b),
      g =
        a *
        (0.035 * Math.sin(5 * e + 3 * b) +
          0.015 * Math.sin(11 * e + 6 * b));
    c.push({ x: Math.cos(e) * a * f, y: Math.sin(e) * a * 0.3 * f - g });
  }
  return c;
}
function aY(a, b) {
  let c = aX(b.r, b.phase),
    d =
      b.raised > 115
        ? (function (a, b, c) {
            let { r: d } = b,
              e = 0.3 * d,
              f = c.slice(0, 49),
              g = new Path2D();
            (g.moveTo(-d, 0), g.quadraticCurveTo(0, 2 * aS(d), d, 0));
            let h = aZ(b, c),
              i = a.createLinearGradient(0, aS(d), 0, e);
            (i.addColorStop(0, "#a3bea7"),
              i.addColorStop(1, "#7a9a82"),
              (a.fillStyle = i),
              a.fill(h));
            let j = aT(b).y;
            (a.save(),
              a.clip(h),
              (a.strokeStyle = "rgba(70, 98, 76, 0.32)"),
              (a.lineWidth = 0.7));
            for (let b = 0; b < 18; b++) {
              let c = (b / 18) * Math.PI * 2 + 0.17,
                e = Math.cos(c) * d,
                g =
                  Math.sin(c) > 0
                    ? f[Math.round((c / Math.PI) * 48) % f.length]
                    : { x: e, y: aS(d) * (1 - (e * e) / (d * d)) };
              (a.beginPath(),
                a.moveTo(0, j),
                a.quadraticCurveTo(
                  0.55 * g.x,
                  (j + g.y) / 2 - 0.04 * d,
                  g.x,
                  g.y,
                ),
                a.stroke());
            }
            return (
              a.restore(),
              (a.strokeStyle = D[b.shade][1]),
              (a.lineWidth = 1.4),
              a.stroke(g),
              h
            );
          })(a, b, c)
        : (function (a, b, c) {
            let { r: d } = b,
              e = 0.3 * d,
              f = 0.2 * d,
              g = G.night ? 0.5 : 1,
              h = c.slice(0, 49),
              i = c.slice(48),
              j = as(c),
              k = as(h, !1);
            (k.lineTo(-0.97 * d, 0.15 * e),
              k.quadraticCurveTo(-0.5 * d, e + f, 0, e + f),
              k.quadraticCurveTo(0.5 * d, e + f, 0.97 * d, 0.15 * e),
              k.closePath());
            let l = a.createLinearGradient(0, 0, 0, e + f);
            (l.addColorStop(0, "#9cb8a0"),
              l.addColorStop(1, "#6d8d77"),
              (a.fillStyle = l),
              a.fill(k),
              (a.strokeStyle = "rgba(60, 86, 66, 0.25)"),
              (a.lineWidth = 0.6));
            for (let b = 1; b <= 8; b++) {
              let c = h[Math.round((48 * b) / 9)];
              (a.beginPath(),
                a.moveTo(0, e + f),
                a.lineTo(c.x, c.y),
                a.stroke());
            }
            let [m, n] = D[b.shade],
              o = a.createLinearGradient(0, -e, 0, e);
            (o.addColorStop(0, m),
              o.addColorStop(1, n),
              (a.fillStyle = o),
              a.fill(j));
            let p = 0.35 * e;
            ((a.fillStyle = "rgba(214, 232, 206, 0.7)"),
              a.beginPath(),
              a.ellipse(0, p, 2.2, 1.3, 0, 0, 2 * Math.PI),
              a.fill(),
              (a.strokeStyle = "rgba(220, 238, 214, 0.32)"),
              (a.lineWidth = 0.7));
            for (let b = 0; b < 19; b++) {
              let e = c[Math.round((96 * b) / 19)],
                f = Math.sin(1.7 * b) * d * 0.06;
              (a.beginPath(),
                a.moveTo(0, p),
                a.quadraticCurveTo(
                  0.5 * e.x + f,
                  (p + e.y) / 2 + 0.3 * f,
                  e.x,
                  e.y,
                ),
                a.stroke());
            }
            (a.save(), a.clip(j));
            let q = a.createRadialGradient(
              0,
              -(0.5 * e),
              0,
              0,
              -(0.5 * e),
              0.5 * d,
            );
            (q.addColorStop(0, `rgba(214, 232, 230, ${0.16 * g})`),
              q.addColorStop(1, "rgba(214, 232, 230, 0)"),
              (a.fillStyle = q),
              a.fillRect(-d, -d, 2 * d, 2 * d),
              a.restore(),
              (a.lineWidth = 0.8),
              (a.strokeStyle = "rgba(34, 62, 46, 0.35)"),
              a.stroke(as(i, !1)),
              (a.lineWidth = 1.2),
              (a.strokeStyle = `rgba(214, 234, 214, ${0.55 * g})`),
              a.stroke(as(h, !1)),
              aR(a, 0.14 * d, p + 1.6, 1.6));
            let r = new Path2D(j);
            return (r.addPath(k), r);
          })(a, b, c);
  au(a, d);
}
function aZ(a, b) {
  let { r: c } = a,
    d = 0.3 * c;
  if (a.raised > 115) {
    let a = new Path2D();
    for (let d of (a.moveTo(-c, 0),
    a.quadraticCurveTo(0, 2 * aS(c), c, 0),
    b.slice(0, 49)))
      a.lineTo(d.x, d.y);
    return (a.closePath(), a);
  }
  let e = as(b.slice(48), !1);
  return (
    e.lineTo(0.97 * c, 0.15 * d),
    e.quadraticCurveTo(0.5 * c, 0.5 * c, 0, 0.5 * c),
    e.quadraticCurveTo(-0.5 * c, 0.5 * c, -0.97 * c, 0.15 * d),
    e.closePath(),
    e
  );
}
function a$(a, b, c, d, e, f, g, h) {
  (a.save(), a.translate(b, c), a.rotate(f), a.scale(1, e / d));
  let i = a.createRadialGradient(0, 0, 0, 0, 0, d);
  (i.addColorStop(0, `rgba(${g}, ${h})`),
    i.addColorStop(0.45, `rgba(${g}, ${0.72 * h})`),
    i.addColorStop(0.75, `rgba(${g}, ${0.22 * h})`),
    i.addColorStop(1, `rgba(${g}, 0)`),
    (a.fillStyle = i),
    a.fillRect(-d, -d, 2 * d, 2 * d),
    a.restore());
}
function a_(a, b, c) {
  let d = document.createElement("canvas");
  ((d.width = Math.ceil(b.width / (1.5 * c))),
    (d.height = Math.ceil(b.height / (1.5 * c))));
  let e = d.getContext("2d");
  ((e.imageSmoothingQuality = "high"),
    e.drawImage(b, 0, 0, d.width, d.height),
    (a.imageSmoothingQuality = "high"),
    a.drawImage(d, 0, 0, b.width, b.height));
}
function a0(a, b, c, d, e) {
  (a.save(), a.clip(as(b)));
  let f = a.createLinearGradient(0, -d, 0, 0);
  for (let {
    pts: b,
    light: g,
    alpha: h,
    edge: i,
    fade: j,
  } of (f.addColorStop(0, e.stone[0]),
  f.addColorStop(0.55, e.stone[1]),
  f.addColorStop(1, e.stone[2]),
  (a.fillStyle = f),
  a.fillRect(-(1.5 * c), -(1.2 * d), 3 * c, 1.4 * d),
  a$(
    a,
    -(0.3 * c),
    -(0.8 * d),
    0.9 * c,
    0.45 * d,
    -0.25,
    "255, 255, 255",
    0.04,
  ),
  a$(a, 0.85 * c, -(0.4 * d), 0.75 * c, 0.9 * d, 0, e.deep, 0.5),
  a$(a, -(0.95 * c), -(0.2 * d), 0.4 * c, 0.6 * d, 0, e.deep, 0.22),
  an)) {
    let f = g ? "255, 255, 255" : e.deep,
      k = a.createLinearGradient(0, i * d, 0, j * d);
    (k.addColorStop(0, `rgba(${f}, ${h})`),
      k.addColorStop(1, `rgba(${f}, 0)`),
      (a.fillStyle = k),
      a.fill(as(b.map((a) => ({ x: a.x * c, y: a.y * d })))));
  }
  for (let [b, f, g, h] of aj) {
    let i = h < 0.55;
    a$(
      a,
      b * c,
      f * d,
      g * c * 1.5,
      g * c * 1.05,
      3 * h,
      i ? e.deep : "255, 255, 255",
      i ? 0.3 : 0.04,
    );
  }
  for (let [b, f, g, h, i] of ai) {
    let j = h * (0.55 + 0.45 * (1 + f));
    ((a.fillStyle = i
      ? `rgba(255, 255, 255, ${j})`
      : `rgba(${e.deep}, ${j})`),
      a.beginPath(),
      a.arc(b * c, f * d, g, 0, 2 * Math.PI),
      a.fill());
  }
  for (let b of (ao.forEach((b, f) => {
    ((a.fillStyle =
      f % 3 ? `rgba(${e.mist}, 0.03)` : `rgba(${e.moss}, 0.26)`),
      a.fill(as(b.map((a) => ({ x: a.x * c, y: a.y * d })))));
  }),
  (a.lineCap = "round"),
  (a.lineJoin = "round"),
  (a.strokeStyle = "rgba(255, 255, 255, 0.09)"),
  (a.lineWidth = 0.8),
  ak))
    a.stroke(
      as(
        b.map((a) => ({ x: a.x * c + 0.9, y: a.y * d + 0.9 })),
        !1,
      ),
    );
  for (let b of ((a.strokeStyle = `rgba(${e.deep}, 0.42)`),
  (a.lineWidth = 1.1),
  ak))
    a.stroke(
      as(
        b.map((a) => ({ x: a.x * c, y: a.y * d })),
        !1,
      ),
    );
  for (let [b, f, g, h] of al)
    a$(a, b * c, f * d, g * c, g * c * 0.6, 0, e.moss, 0.38 + 0.34 * h);
  let g = a.createLinearGradient(0, -(0.34 * d), 0, 0);
  for (let [b, f, h] of (g.addColorStop(0, `rgba(${e.deep}, 0)`),
  g.addColorStop(0.7, `rgba(${e.deep}, 0.46)`),
  g.addColorStop(1, `rgba(${e.deep}, 0.76)`),
  (a.fillStyle = g),
  a.fillRect(-(1.5 * c), -(0.34 * d), 3 * c, 0.34 * d + 14),
  (a.strokeStyle = "rgba(255, 255, 255, 0.1)"),
  (a.lineWidth = 1),
  a.beginPath(),
  ap))
    (a.moveTo((b - h) * c, f * d), a.lineTo((b + h) * c, f * d));
  (a.stroke(),
    a.restore(),
    (a.strokeStyle = `rgba(${e.mist}, 0.25)`),
    (a.lineWidth = 1),
    a.beginPath(),
    a.ellipse(
      -(0.02 * d),
      3,
      1.06 * c,
      7,
      0,
      0.05 * Math.PI,
      0.95 * Math.PI,
    ),
    a.stroke());
}
let a1 = [
  [1, 1],
  [0.74, 0.7],
  [0.5, 0.42],
];
function a2(a, b, c) {
  let d = c - b.born;
  if (d < 0) return;
  let e = d / b.life,
    f = Math.pow(1 - e, 1.5) * b.strength,
    g = b.size * af(e),
    h = b.x + 6 * G.wind * d;
  for (let [c, d] of ((a.lineWidth = 0.8), a1)) {
    let e = g * c;
    e < 0.8 ||
      ((a.strokeStyle = `rgba(52, 62, 60, ${0.22 * f * d})`),
      a.beginPath(),
      a.ellipse(h, b.y + 1, e, e * b.squash, 0, 0, 2 * Math.PI),
      a.stroke(),
      (a.strokeStyle = `rgba(244, 247, 246, ${0.6 * f * d})`),
      a.beginPath(),
      a.ellipse(h, b.y, e, e * b.squash, 0, 0, 2 * Math.PI),
      a.stroke());
  }
  d < 0.12 &&
    ((a.fillStyle = `rgba(250, 252, 251, ${0.6 * b.strength})`),
    a.beginPath(),
    a.arc(h, b.y - 1, 1.2, 0, 2 * Math.PI),
    a.fill());
}
function LotusPond({ className: b }: { className?: string }) {
  let c = (0, e.useRef)(null),
i = (0, e.useRef)(null),
j = (0, e.useRef)(0),
l = (0, e.useRef)(!1),
{ resolvedTheme: m } = (0, f.i)(),

q = (0, e.useSyncExternalStore)(
  B,
  () => window.matchMedia(A).matches,
  () => !1,
),
r = (0, e.useRef)(null),
s = "dark" === m ? v : "blueprint" === m ? w : u,
{ rain: t, fog: C, wind: H, storm: I, heat: L } = y;
  return (
    (0, e.useEffect)(() => {
  let a = c.current,
    b = i.current;
  if (!a || !b) return;
  let d = b.getContext("2d");
  if (!d || !m) return;
  ((G.night = s === v), (G.still = q), (G.wind = H), (G.stir = 0));
  let e =
      window.matchMedia("(hover: none) and (pointer: coarse)")
        .matches && 0 === t
        ? 28
        : 12,
    f = [t, C, H, I, L].join(" "),
    g = r.current,
    n =
      g && g.night === G.night && g.weather !== f && !q && g.frame
        ? { frame: g.frame, at: g.at }
        : null,
    p = $(42),
    u = document.createElement("canvas"),
    w = u.getContext("2d"),
    y = document.createElement("canvas"),
    z = y.getContext("2d"),
    A = document.createElement("canvas"),
    B = A.getContext("2d");
  aa.add(B);
  let S = document.createElement("canvas"),
    T = S.getContext("2d"),
    ab = document.createElement("canvas"),
    ah = ab.getContext("2d"),
    ai = document.createElement("canvas"),
    aj = ai.getContext("2d"),
    ak = document.createElement("canvas"),
    al = ak.getContext("2d"),
    am = document.createElement("canvas"),
    an = am.getContext("2d"),
    ao = 0,
    ap = 0,
    at = 1,
    aA = 1,
    aB = 1,
    aC = 0,
    aD = 0,
    aP = { x: 0, y: 0 },
    aQ = { x: 0, y: 0 },
    aR = { x: 0, y: 0 },
    a1 = j.current,
    a3 = 0,
    a4 = -1.6,
    a5 = a1 + 4 + 8 * p(),
    a6 = 0.06 + 0.4 * H,
    a7 = [],
    a8 = [],
    a9 = { x: -1e4, y: -1e4, t: 0, gust: 0 },
    ba = 0,
    bb = [],
    bc = [],
    bd = new Set(),
    be = [],
    bf = 0,
    bg = 0,
    bh = G.night
      ? Array.from({ length: Math.round(22 * (1 - t)) }, () => ({
          x: p(),
          y: 0.15 + 0.7 * p(),
          phase: p() * Math.PI * 2,
          speed: 0.08 + 0.12 * p(),
          blink: p(),
          rate: 0.18 + 0.16 * p(),
        }))
      : [],
    bi = () => ap * (0.24 + 0.76 * Math.sqrt(p())),
    bj = (a, b, c, d = a1) => {
      let e = ad((b - 0.2 * ap) / (0.8 * ap));
      a7.push({
        x: a,
        y: b,
        born: d,
        size: (5 + 24 * e) * at * (0.7 + 0.6 * p()) * c,
        squash: 0.2 + 0.22 * e,
        life: 1.1 + 0.8 * e * Math.min(c, 1.6),
        strength: Math.min(1, c),
      });
    },
    bk = (a) => ({
      x: p() * ao,
      y: a ? p() * ap : -p() * ap * 0.3,
      land: bi(),
      v: (700 + 300 * p()) * at * (0.8 + 0.4 * t),
      len: (10 + 9 * p()) * at,
    }),
    bl = (a, b = 0, c = 1, d = x) => {
      let e;
      (B.setTransform(aA, 0, 0, aB, 0, 0),
        B.clearRect(0, 0, ao, ap),
        a(B),
        ah.setTransform(1, 0, 0, 1, 0, 0),
        ah.clearRect(0, 0, ab.width, ab.height),
        b ? a_(ah, A, b * at * aA) : ah.drawImage(A, 0, 0),
        ah.save(),
        ah.setTransform(1, 0, 0, 1, 0, 0),
        (ah.globalCompositeOperation = "source-atop"),
        (e = ah.createLinearGradient(
          0,
          0.4 * ah.canvas.height,
          0,
          0.95 * ah.canvas.height,
        )).addColorStop(0, `rgba(${s.mist}, ${d})`),
        e.addColorStop(1, `rgba(${s.mist}, 0)`),
        (ah.fillStyle = e),
        ah.fillRect(0, 0, ah.canvas.width, ah.canvas.height),
        ah.restore(),
        z.setTransform(1, 0, 0, 1, 0, 0),
        (z.globalAlpha = c),
        z.drawImage(ab, 0, 0),
        (z.globalAlpha = 1));
    },
    bm = function* () {
      let a, b, c, d, e, f;
      for (let { at: a, pads: b } of (z.setTransform(
        aA,
        0,
        0,
        aB,
        0,
        0,
      ),
      z.clearRect(0, 0, ao, ap),
      bb))
        !(function (a, b, c, d, e) {
          for (let f of e)
            a$(
              a,
              b + f.dx * d,
              c + (f.dy + 6) * d,
              (f.r + 16) * d,
              23 * d,
              0,
              "42, 70, 50",
              0.3,
            );
        })(
          z,
          a.x,
          a.y,
          1.18 * at,
          b.filter(
            (b) => !b.raised && !bd.has(b) && !bq(a, b.dx, b.dy, 0),
          ),
        );
      (bl(
        (a) => {
          for (let b of U) bu(b) && Z(a, b, ao, ap, at, a1);
        },
        2,
        0.85,
      ),
        yield,
        bl(
          (a) => {
            for (let b of Q) bu(b) && Z(a, b, ao, ap, at, a1);
          },
          2.4,
          0.85,
        ),
        yield,
        bl((a) => {
          for (let b of V) bu(b) && Z(a, b, ao, ap, at, a1);
          for (let b of W) bd.has(b) || Z(a, bs(b), ao, ap, at, a1);
        }),
        yield,
        bl(
          (a) => {
            var b, c, d;
            ((b = aR.x),
              (c = aR.y),
              (d = at),
              a.save(),
              a.translate(b, c),
              a.scale(d, d),
              a0(a, aq, 150, 200, s),
              a.translate(-190, 8),
              a0(a, ar, 70, 62, s),
              a.restore());
          },
          0,
          1,
          0.05,
        ));
      let g = 0.5 / aA,
        h = 0.5 / aB;
      (an.setTransform(1, 0, 0, 1, 0, 0),
        an.clearRect(0, 0, am.width, am.height),
        an.setTransform(
          g,
          0,
          0,
          -(0.52 * h),
          0,
          (aR.y + 6 * at) * 0.5 * 1.52,
        ),
        an.drawImage(ab, 0, 0),
        yield,
        bl((a) => {
          for (let b of R) bu(b) && Z(a, b, ao, ap, at, a1);
        }),
        yield,
        z.setTransform(aA, 0, 0, aB, 0, 0),
        (a = 0.48 * ap),
        (b = z.createLinearGradient(0, 0, 0, a)).addColorStop(
          0,
          `rgba(${s.mist}, 0.86)`,
        ),
        b.addColorStop(0.4, `rgba(${s.mist}, 0.38)`),
        b.addColorStop(1, `rgba(${s.mist}, 0)`),
        (z.fillStyle = b),
        (c = new Path2D()),
        (d = new DOMMatrix().translate(aR.x, aR.y).scale(at)),
        c.addPath(as(aq), d),
        c.addPath(as(ar), d.translate(-190, 8)),
        (e = new Path2D()).rect(0, 0, ao, a),
        e.addPath(c),
        z.save(),
        z.clip(e, "evenodd"),
        z.fillRect(0, 0, ao, a),
        z.restore(),
        z.save(),
        z.clip(c),
        (z.globalAlpha = 0.4),
        z.fillRect(0, 0, ao, a),
        z.restore(),
        (f = z.createRadialGradient(
          0.5 * ao,
          0.45 * ap,
          0.4 * Math.min(ao, ap),
          0.5 * ao,
          0.45 * ap,
          0.75 * Math.max(ao, ap),
        )).addColorStop(0, `rgba(${s.vignette}, 0)`),
        f.addColorStop(1, `rgba(${s.vignette}, 0.18)`),
        (z.fillStyle = f),
        z.fillRect(0, 0, ao, ap));
    },
    bn = (b) => {
      let c = a.getBoundingClientRect(),
        d = Math.max(1, c.width),
        e = Math.max(1, c.height),
        f = window.devicePixelRatio || 1,
        g = Math.min(2, f),
        h = f <= 2 ? b?.devicePixelContentBoxSize?.[0] : void 0,
        i = Math.max(1, h?.inlineSize ?? Math.round(d * g)),
        j = Math.max(1, h?.blockSize ?? Math.round(e * g));
      return (
        (d !== ao || e !== ap || i !== aC || j !== aD) &&
        ((ao = d), (ap = e), (aC = i), (aD = j), !0)
      );
    },
    bo = function* () {
      ((at = Math.min(
        1.4,
        Math.max(0.5, Math.min(ao / 1200, ap / 420)),
      )),
        (aP = {
          x: Math.max(0.55 * ao, ao - 360 * at),
          y: 0.76 * ap,
        }),
        (aQ = {
          x: Math.min(0.2 * ao, aP.x - 520 * at),
          y: 0.8 * ap,
        }),
        (aR = { x: ao - 135 * at, y: 0.8 * ap }));
      let a = aC,
        c = aD;
      for (let b of ((aA = a / ao), (aB = c / ap), [u, y, A, ab]))
        ((b.width = a), (b.height = c));
      for (let d of ((b.width !== a || b.height !== c) &&
        ((b.width = a), (b.height = c)),
      (S.width = Math.ceil(0.5 * ao)),
      (S.height = Math.ceil(0.5 * ap)),
      [ai, ak, am]))
        ((d.width = Math.ceil(0.5 * ao)),
          (d.height = Math.ceil(0.5 * ap)));
      ((bg = 0),
        w.setTransform(aA, 0, 0, aB, 0, 0),
        (function (a, b, c, d) {
          let e = $(7),
            f = a.createLinearGradient(0, 0, 0, c);
          (f.addColorStop(0, d.fog),
            f.addColorStop(0.25, d.water[0]),
            f.addColorStop(0.58, d.water[1]),
            f.addColorStop(1, d.water[2]),
            (a.fillStyle = f),
            a.fillRect(0, 0, b, c));
          let g = a.createRadialGradient(
            0.88 * b,
            0.95 * c,
            0,
            0.88 * b,
            0.95 * c,
            0.5 * b,
          );
          (g.addColorStop(0, `rgba(${d.deep}, 0.38)`),
            g.addColorStop(1, `rgba(${d.deep}, 0)`),
            (a.fillStyle = g),
            a.fillRect(0, 0, b, c));
          let h = a.createLinearGradient(0, 0.18 * c, 0, 0.46 * c);
          (h.addColorStop(0, `rgba(${d.bank}, 0)`),
            h.addColorStop(0.45, `rgba(${d.bank}, 0.32)`),
            h.addColorStop(1, `rgba(${d.bank}, 0)`),
            (a.fillStyle = h),
            a.fillRect(0, 0.18 * c, b, 0.28 * c));
          for (let f = 0; f < 7; f++) {
            let f = 0.2 + 0.2 * e();
            a$(
              a,
              e() * b,
              c * (0.05 + 0.3 * e()),
              180 + 220 * e(),
              90 + 40 * e(),
              0,
              d.bank,
              f,
            );
          }
          for (let d = 0; d < 150; d++) {
            let d = c * (0.25 + 0.75 * Math.sqrt(e())),
              f = (d - 0.2 * c) / (0.8 * c),
              g = (6 + 30 * f) * (0.6 + 0.8 * e());
            ((a.strokeStyle = `rgba(250, 252, 251, ${0.03 + 0.05 * e()})`),
              (a.lineWidth = 1),
              a.beginPath(),
              a.ellipse(
                e() * b,
                d,
                g,
                g * (0.2 + 0.22 * f),
                0,
                0,
                2 * Math.PI,
              ),
              a.stroke());
          }
          let i = $(11);
          for (let d = 0; d < 26; d++) {
            let d = c * (0.3 + 0.28 * i()),
              e = i() * b,
              f = (60 + 180 * i()) * (0.6 + (d / c) * 0.8),
              g = a.createLinearGradient(e - f, 0, e + f, 0),
              h = 0.05 + 0.07 * i();
            (g.addColorStop(0, "rgba(250, 252, 251, 0)"),
              g.addColorStop(0.5, `rgba(250, 252, 251, ${h})`),
              g.addColorStop(1, "rgba(250, 252, 251, 0)"),
              (a.strokeStyle = g),
              (a.lineWidth = 1),
              a.beginPath(),
              a.moveTo(e - f, d),
              a.lineTo(e + f, d),
              a.stroke());
          }
          let j = Math.floor((b * c) / 70);
          for (let d = 0; d < j; d++)
            ((a.fillStyle =
              e() > 0.5
                ? `rgba(30, 36, 34, ${0.05 * e()})`
                : `rgba(255, 255, 255, ${0.07 * e()})`),
              a.fillRect(e() * b, e() * c, 1, 1));
        })(w, ao, ap, s),
        yield);
      let d = document.createElement("canvas");
      ((d.width = u.width),
        (d.height = u.height),
        d.getContext("2d").drawImage(u, 0, 0));
      let e = document.createElement("canvas");
      ((e.width = u.width), (e.height = u.height));
      let f = e.getContext("2d");
      (f.drawImage(d, 0, 0),
        (f.globalCompositeOperation = "destination-in"));
      let g = f.createLinearGradient(
        0,
        0.45 * e.height,
        0,
        0.95 * e.height,
      );
      for (let [a, b] of (g.addColorStop(0, "rgba(0, 0, 0, 0)"),
      g.addColorStop(1, "rgba(0, 0, 0, 1)"),
      (f.fillStyle = g),
      f.fillRect(0, 0, e.width, e.height),
      w.setTransform(1, 0, 0, 1, 0, 0),
      a_(w, d, 5 * aA),
      w.drawImage(e, 0, 0),
      _.clear(),
      bv(),
      yield* bm(),
      ah.setTransform(aA, 0, 0, aB, 0, 0),
      be.entries()))
        (b.paint(ah), a % 4 == 3 && (yield));
      if (!a8.length) {
        a8 = Array.from({ length: Math.round(170 * t) }, () =>
          bk(!0),
        );
        for (let a = 0; a < Math.round(100 * t); a++)
          bj(p() * ao, bi(), 0.6 + 0.5 * p(), a1 - 1.4 * p());
      }
      by();
    },
    bp = (a) => {
      if (!bn(a)) return;
      let b = bo();
      for (; !b.next().done;);
    },
    bq = (a, b, c, d) => {
      let e = a.x + b * at * 1.18,
        f = a.y + c * at * 1.18,
        g = (10 + 1.18 * d) * at;
      return (
        (f < aR.y + 18 * at && Math.abs(e - aR.x) < 150 * at + g) ||
        (f < aR.y + 26 * at &&
          Math.abs(e - (aR.x - 190 * at)) < 70 * at + g)
      );
    },
    br = (a, b, c) => {
      ((F.x = (a9.x - b.x) / (1.18 * at)),
        (F.y = (a9.y - b.y) / (1.18 * at)),
        a.save(),
        a.translate(b.x, b.y),
        a.scale(1.18 * at, 1.18 * at),
        c(),
        a.restore());
    },
    bs = (a) => ({
      ...a,
      x: (aR.x + a.x * at) / ao,
      y: (aR.y + a.y * at) / ap,
    }),
    bt = (a) => {
      let b = ao * a.x,
        c = ap * a.y,
        d = a.r * a.k * at * 0.9;
      return bc.some(
        (a) =>
          c > a.top &&
          c < a.base &&
          Math.abs(b - a.x) < d + a.spread,
      );
    },
    bu = (a) => !bd.has(a) && !bt(a),
    bv = () => {
      aI.clear();
      let a = (bb = [
        { at: aP, pads: J, flowers: K },
        ...(aQ.x > 70 * at
          ? [{ at: aQ, pads: O, flowers: P }]
          : []),
      ]).flatMap(({ at: a, pads: b }) =>
        b
          .filter((b) => !bq(a, b.dx, b.dy, 0))
          .map((b) => ({ pad: b, at: a })),
      );
      ((bc = [
        ...a
          .filter(({ pad: a }) => a.raised)
          .map(({ pad: a, at: b }) => ({
            x: b.x + a.dx * at * 1.18,
            top: b.y + (a.dy - a.raised) * at * 1.18,
            base: b.y + a.dy * at * 1.18,
            spread: 0,
          })),
        ...bb.flatMap(({ at: a, flowers: b }) =>
          b
            .filter((b) => !bq(a, b.dx, b.base, 24))
            .map((b) => ({
              x: a.x + b.dx * at * 1.18,
              top: a.y + (b.base - b.h) * at * 1.18,
              base: a.y + (b.base + 45) * at * 1.18,
              spread: 28 * at * 1.18,
            })),
        ),
      ]),
        (bd = ((a) => {
          let b = [];
          for (let { pad: c, at: d } of a) {
            let a = c.r * at * 1.18;
            b.push({
              key: c,
              x: d.x + c.dx * at * 1.18,
              y: d.y + (c.dy - c.raised) * at * 1.18,
              rx: a,
              ry: a * c.squash,
              rank: c.raised ? 4 : 3,
            });
          }
          let c = (a, c, d) => {
            if (bt(a)) return;
            let e = a.r * a.k * at;
            b.push({
              key: a,
              x: ao * c.x,
              y: ap * c.y,
              rx: e,
              ry: e * ae(c.y),
              rank: a.lily ? 2 : d,
            });
          };
          for (let a of U) c(a, a, 0);
          for (let a of Q) c(a, a, 0);
          for (let a of V) c(a, a, 1);
          for (let a of R) c(a, a, 1);
          for (let a of W) c(a, bs(a), 1);
          for (let a of X) c(a, bs(a), 1);
          b.sort((a, b) => b.rank - a.rank || b.rx - a.rx);
          let d = [],
            e = new Set();
          for (let a of b)
            a.rank < 4 &&
            d.some((b) => {
              let c = (a.x - b.x) / (a.rx + b.rx),
                d = (a.y - b.y) / (a.ry + b.ry);
              return c * c + d * d < 0.85;
            })
              ? e.add(a.key)
              : d.push(a);
          return e;
        })(a)));
      let b = 1.18 * at,
        c = bb.flatMap(({ at: a, flowers: c }) =>
          c
            .filter((b) => !b.cycle && !bq(a, b.dx, b.base, 24))
            .map((c) => ({
              x: a.x + c.dx * b,
              y: a.y + (c.base - c.h) * b,
              r: 32 * c.k * b,
            })),
        ),
        d = [],
        e = (a) => (b) =>
          Math.hypot(b.x - a.x, b.y - a.y) < (a.r + b.r) * 0.75;
      for (let [a, b] of Y) {
        if (!a.lily || bd.has(a)) continue;
        let f = b ? bs(a) : a;
        if (!b && bt(a)) continue;
        let g = { x: ao * f.x, y: ap * f.y, r: 32 * a.k * at };
        c.some(e(g)) || d.some(e(g)) ? bd.add(a) : d.push(g);
      }
      ((be = [
        ...a
          .filter(({ pad: a }) => !bd.has(a))
          .map(({ pad: a, at: c }) => {
            let d = c.x + a.dx * at * 1.18,
              e = c.y + a.dy * at * 1.18;
            return {
              y: e,
              water: a.raised ? c.y + (a.dy + 4) * b : void 0,
              paint: (b) =>
                br(b, c, () =>
                  aO(
                    b,
                    a,
                    a1,
                    a.raised
                      ? 0
                      : ((a, b) => {
                          let c = 0;
                          for (let d of a7) {
                            let e = a1 - d.born;
                            if (e < 0) continue;
                            let f = e / d.life,
                              g = Math.abs(
                                Math.hypot(
                                  a - d.x,
                                  (b - d.y) / d.squash,
                                ) -
                                  d.size * af(f),
                              );
                            c +=
                              Math.exp(-(g * g) / 400) *
                              d.strength *
                              (1 - f) *
                              Math.sin(14 * e);
                          }
                          return 1.4 * c;
                        })(d, e),
                  ),
                ),
            };
          }),
        ...bb.flatMap(({ at: a, pads: c, flowers: e }, f) => {
          let g = e.filter((a) => a.cycle),
            i = {
              pads: c.filter(
                (b) => !bd.has(b) && !bq(a, b.dx, b.dy, 0),
              ),
              flowers: e.filter((b) => !bq(a, b.dx, b.base, 24)),
              lilies: d.map((c) => ({
                x: (c.x - a.x) / b,
                y: (c.y - a.y) / b,
                r: c.r / b,
              })),
              blocked: (c, d) => {
                let e = a.x + c * b;
                return (
                  e < 60 * at || e > ao - 60 * at || bq(a, c, d, 24)
                );
              },
            };
          return e.flatMap((c, d) => {
            if (bq(a, c.dx, c.base, 24)) return [];
            let e = c.cycle
                ? (g.indexOf(c) + 0.5 * f) / g.length
                : 0,
              j = (a, b) =>
                c.cycle && !q
                  ? (function (a, b, c, d, e, f, g) {
                      var i, j, l;
                      let m = e / 60 + d + 0.013 * b.phase,
                        n = Math.floor(m),
                        p = m - n,
                        q = (a, b) => ad((p - a) / (b - a)),
                        r = b.lean >= 0 ? 1 : -1,
                        s = (function (
                          a,
                          b,
                          c,
                          {
                            pads: d,
                            flowers: e,
                            lilies: f,
                            blocked: g,
                          },
                        ) {
                          let h = aI.get(a);
                          if (h && h.c === c) return h.x;
                          let i = aH(a),
                            j = a.base + 6 - i.lift,
                            k = a.base - a.h,
                            l = 32 * a.k,
                            m = (a, b) => a > b && a - b < 70,
                            n = (b) => {
                              let c = b + i.dx;
                              if (g(b, a.base) || g(c, a.base))
                                return 1 / 0;
                              let h = 0;
                              for (let e of d) {
                                if (
                                  ((function (a, b, c) {
                                    let d = (b - a.dx) / (a.r + 6),
                                      e =
                                        (c - (a.dy - a.raised)) /
                                        (a.r * a.squash + 6);
                                    return d * d + e * e < 1;
                                  })(e, b, a.base) && (h += 2),
                                  !e.raised)
                                )
                                  continue;
                                let d = e.dy - e.raised;
                                ((14 > Math.abs(b - e.dx) ||
                                  14 > Math.abs(c - e.dx)) &&
                                  (h += 5),
                                  Math.abs(b - e.dx) < 0.4 * e.r &&
                                    d > k &&
                                    d < a.base &&
                                    (h += 5),
                                  Math.abs(c - e.dx) <
                                    (i.r + e.r) * 0.85 &&
                                    Math.abs(j - d) <
                                      (i.r + e.r) * 0.3 &&
                                    (h += 2),
                                  e.dy > a.base &&
                                    (0.8 >
                                      Math.hypot(
                                        (b - e.dx) / (l + e.r),
                                        (k - d) / (l + 0.5 * e.r),
                                      ) && (h += 2),
                                    Math.abs(c - e.dx) < e.r &&
                                      m(d, j) &&
                                      (h += 3),
                                    Math.abs(b - e.dx) < e.r &&
                                      m(d, k) &&
                                      (h += 3)));
                              }
                              for (let d of e) {
                                if (d === a) continue;
                                let e = aI.get(d)?.x ?? d.dx,
                                  f = d.base - d.h,
                                  g = 32 * d.k;
                                (Math.hypot(b - e, k - f) <
                                  (l + g) * 0.75 && (h += 5),
                                  0.8 >
                                    Math.hypot(
                                      (c - e) / (i.r + g),
                                      (j - f) / (0.5 * i.r + g),
                                    ) && (h += 3),
                                  d.base > a.base
                                    ? (Math.abs(b - e) < 0.8 * g &&
                                        f > k &&
                                        f < a.base &&
                                        (h += 5),
                                      Math.abs(c - e) < g &&
                                        f > j &&
                                        f < a.base &&
                                        (h += 3))
                                    : d.h >= az &&
                                      Math.abs(b - e) < 0.8 * l &&
                                      k > f &&
                                      k < d.base &&
                                      (h += 5),
                                  !(d.h < az) &&
                                    ((14 > Math.abs(b - e) ||
                                      14 > Math.abs(c - e)) &&
                                      (h += 5),
                                    Math.abs(c - e) < i.r &&
                                      f < j &&
                                      (h += 1)));
                              }
                              for (let d of f)
                                (Math.hypot(b - d.x, k - d.y) <
                                  (l + d.r) * 0.75 && (h += 5),
                                  d.y < k ||
                                    d.y > a.base + 30 ||
                                    (Math.abs(b - d.x) <
                                      0.9 * d.r && (h += 5),
                                    Math.abs(c - d.x) < 0.9 * d.r &&
                                      (h += 5)));
                              return h;
                            },
                            o = [],
                            p = 1 / 0;
                          for (
                            let b = a.dx - 150;
                            b <= a.dx + 150;
                            b += 4
                          ) {
                            let a = n(b);
                            (a < p && ((p = a), (o.length = 0)),
                              a === p && o.push(b));
                          }
                          let q =
                              43758.5453 *
                              Math.sin(12.9898 * c + 78.233 * b),
                            r =
                              1 / 0 === p
                                ? a.dx
                                : o[
                                    Math.floor(
                                      (q - Math.floor(q)) *
                                        o.length,
                                    )
                                  ];
                          return (aI.set(a, { c, x: r }), r);
                        })(b, c, n, g),
                        t = af(q(0.04, 0.1)),
                        u = ag(q(0.7, 0.8)),
                        v = ag(q(0.88, 1)),
                        w = 1 - q(0.92, 0.99);
                      if (w <= 0) return;
                      let x = Math.min(1, b.h / 110),
                        y = {
                          ...b,
                          dx: s,
                          h: b.h * t * (1 - 1.2 * v),
                          lean:
                            b.lean + r * (0.3 * u + 0.3 * v) * x,
                        },
                        z = r * u * 1.1 * x,
                        A = ax(y, e, z, b.h),
                        B = q(0.19, 0.38),
                        C = q(0.5, 0.66),
                        F = af(q(0.54, 0.66)),
                        H = ag(q(0.64, 0.78)),
                        I = t < 1 || v > 0;
                      if (
                        (a.save(),
                        (a.globalAlpha *= w),
                        "stem" === f)
                      ) {
                        (aJ(
                          a,
                          s,
                          b.base,
                          (4 + 7 * af(q(0, 0.25))) * (1 - v),
                          -r,
                        ),
                          a.save(),
                          I && aL(a, b.base),
                          ay(a, y, A),
                          a.restore(),
                          aK(a, s, b.base + 1, q(0, 0.04), 15),
                          a.restore());
                        return;
                      }
                      let J = A.turn,
                        K = aH(b),
                        L = K.r,
                        O = {
                          dx: s + K.dx,
                          dy: b.base + 6,
                          r: L,
                          tilt: -(0.35 * r),
                          squash: 0.5,
                          notch: b.phase,
                          shade: c % 4,
                          raised: K.lift,
                          phase: b.phase,
                        },
                        P = af(q(0, 0.05)),
                        Q = q(0.05, 0.2),
                        R = ag(q(0.76, 0.9)),
                        S =
                          (1 - P) * (O.raised + 2 * L) +
                          1.2 * O.raised * v,
                        T = aM(O, e, S);
                      if (
                        (aK(a, O.dx, O.dy + 1, q(0, 0.04), 15),
                        a.save(),
                        (P < 1 || v > 0) && aL(a, O.dy),
                        Q < 1 || R > 0)
                      ) {
                        let b = Q < 1 ? ag(Q) : 1 - 0.28 * R,
                          c = Q < 1 ? ag(ad((Q - 0.15) / 0.85)) : 1,
                          d = aU(O, T.x, T.y, T.tilt),
                          e = aT(O);
                        (aN(a, O, T.x, T.y, T.tilt),
                          a.save(),
                          a.translate(d.x, d.y),
                          a.rotate(T.tilt * c + 0.5 * r * R),
                          a.scale(1 - 0.1 * R, 1 + 1.4 * (1 - c)),
                          a.translate(-e.x, -e.y),
                          (function (a, b, c, d) {
                            let e = a.getTransform(),
                              f =
                                Math.ceil(
                                  Math.max(
                                    Math.hypot(e.a, e.b),
                                    Math.hypot(e.c, e.d),
                                  ) *
                                    G.res *
                                    2,
                                ) / 2,
                              g = (function (a, b, c) {
                                let d = `${a.dx} ${a.dy} ${a.r} ${b} ${c} ${G.night}`,
                                  e = aV.get(d);
                                if (e) return e;
                                aV.size > 24 && aV.clear();
                                let { r: f } = a,
                                  g = -1.15 * f,
                                  h =
                                    Math.min(aS(f), -(0.3 * f)) -
                                    0.2 * f,
                                  i =
                                    Math.max(0.5 * f, 0.3 * f) +
                                    0.2 * f,
                                  j = aZ(a, aX(f, a.phase)),
                                  k = (a) => {
                                    let b =
                                      document.createElement(
                                        "canvas",
                                      );
                                    ((b.width = Math.ceil(
                                      -2 * g * c,
                                    )),
                                      (b.height = Math.ceil(
                                        (i - h) * c,
                                      )));
                                    let d = b.getContext("2d");
                                    return (
                                      d.scale(c, c),
                                      d.translate(-g, -h),
                                      a(d),
                                      b
                                    );
                                  },
                                  l = {
                                    top: k((c) => {
                                      (aY(c, a),
                                        b > 0 && aW(c, a, b));
                                    }),
                                    shade: k((a) => {
                                      ((a.fillStyle =
                                        "rgb(18, 34, 26)"),
                                        a.fill(j));
                                    }),
                                    under: k((c) => {
                                      ((c.fillStyle = aF(
                                        D[a.shade][0],
                                        "#c9dccf",
                                        0.45,
                                      )),
                                        c.fill(j),
                                        c.save(),
                                        c.clip(j),
                                        (c.strokeStyle =
                                          "rgba(255, 255, 255, 0.28)"),
                                        (c.lineWidth = 0.5));
                                      for (let b = 0; b < 22; b++) {
                                        let d =
                                          (b / 22) * Math.PI * 2 +
                                          a.phase;
                                        (c.beginPath(),
                                          c.moveTo(0, 0),
                                          c.lineTo(
                                            Math.cos(d) * f,
                                            Math.sin(d) * f * 0.3,
                                          ),
                                          c.stroke());
                                      }
                                      (c.restore(),
                                        b > 0 && aW(c, a, b),
                                        au(c, j));
                                    }),
                                    x0: g,
                                    y0: h,
                                  };
                                return (aV.set(d, l), l);
                              })(b, Math.round(16 * d) / 16, f),
                              { r: h } = b,
                              i = h * (0.06 + 0.94 * c),
                              j = 0.085 * h,
                              k = Math.max(1 / f, h / 140),
                              l = g.top.height / f,
                              m = g.top.height,
                              n = (a) => (a - g.x0) * f;
                            if (
                              ((a.imageSmoothingQuality = "high"),
                              i >= 1.15 * h)
                            )
                              return a.drawImage(
                                g.top,
                                g.x0,
                                g.y0,
                                -2 * g.x0,
                                l,
                              );
                            let o = b.raised > 115,
                              p = o ? aS(h) : -1.15 * h * 0.3,
                              q = o ? 1.1 * h * 0.3 : 0.5 * h,
                              r = i + j;
                            (a.save(),
                              a.beginPath(),
                              a.roundRect(
                                -r,
                                p,
                                2 * r,
                                q - p,
                                Math.min(r, (q - p) / 2) * (1 - c),
                              ),
                              a.clip(),
                              a.drawImage(
                                g.top,
                                n(-i),
                                0,
                                2 * i * f,
                                m,
                                -i,
                                g.y0,
                                2 * i,
                                l,
                              ));
                            let s = [];
                            for (let a of [-1, 1])
                              for (
                                let b = 0;
                                b < -g.x0 - i;
                                b += k
                              ) {
                                let c = b / j,
                                  d =
                                    j *
                                    (1 -
                                      0.1 *
                                        Math.min(
                                          1,
                                          c / (2 * Math.PI),
                                        ));
                                s.push({
                                  u: a * (i + b) + (a < 0 ? -k : 0),
                                  x: a * (i + d * Math.sin(c)),
                                  z:
                                    d * (1 - Math.cos(c)) +
                                    0.001 * c,
                                  c: Math.cos(c),
                                });
                              }
                            for (let b of (s.sort(
                              (a, b) => a.z - b.z,
                            ),
                            s)) {
                              let c =
                                  Math.max(Math.abs(b.c), 0.35) *
                                    k +
                                  0.3 / f,
                                d = n(b.u),
                                e = b.c >= 0;
                              ((a.globalAlpha = 1),
                                a.drawImage(
                                  e ? g.top : g.under,
                                  d,
                                  0,
                                  k * f,
                                  m,
                                  b.x - c / 2,
                                  g.y0,
                                  c,
                                  l,
                                ));
                              let h = e
                                ? 0.5 * (1 - b.c)
                                : 0.35 * (1 + b.c);
                              h > 0.02 &&
                                ((a.globalAlpha = h),
                                a.drawImage(
                                  g.shade,
                                  d,
                                  0,
                                  k * f,
                                  m,
                                  b.x - c / 2,
                                  g.y0,
                                  c,
                                  l,
                                ));
                            }
                            ((a.globalAlpha = 1), a.restore());
                          })(a, O, b, H),
                          a.restore());
                      } else
                        (aO(a, O, e, S),
                          H > 0 &&
                            (a.save(),
                            a.translate(T.x, T.y),
                            a.rotate(T.tilt),
                            aW(a, O, H),
                            a.restore()));
                      if (
                        (a.restore(),
                        a.save(),
                        I && aL(a, b.base),
                        a.translate(A.x, A.y),
                        a.rotate(J),
                        a.scale(b.k, b.k),
                        C <= 0)
                      )
                        if (p >= 0.19) (aw(a), aG(a, b, 1, B));
                        else {
                          let c, d;
                          p >= 0.09 &&
                            ((i = q(0.09, 0.13)),
                            (j = q(0.13, 0.19)),
                            (c = 0.25 + 0.75 * af(i)),
                            a.save(),
                            a.scale(c, c),
                            aw(a),
                            a.save(),
                            (d = 0.85 + 0.15 * ag(j)),
                            a.scale(d, d),
                            aG(a, b, 1, 0, !0),
                            a.restore(),
                            a.restore());
                        }
                      else {
                        let c, d, e, f, g, h, i;
                        ((l = b.k),
                          (c = 0.45 + 0.55 * af(ad(F))),
                          (d = 1.1 / l),
                          (e = 3.4 * c),
                          (f = -2 + 3 * c - 1),
                          (g = new Path2D()).moveTo(-d, 5),
                          g.bezierCurveTo(
                            -d,
                            3,
                            -e,
                            f + 2.5,
                            -e,
                            f,
                          ),
                          g.moveTo(e, f),
                          g.bezierCurveTo(e, f + 2.5, d, 3, d, 5),
                          (h = new Path2D()).moveTo(-d, 5),
                          h.bezierCurveTo(
                            -d,
                            3,
                            -e,
                            f + 2.5,
                            -e,
                            f,
                          ),
                          h.lineTo(e, f),
                          h.bezierCurveTo(e, f + 2.5, d, 3, d, 5),
                          h.closePath(),
                          (i = a.createLinearGradient(
                            0,
                            5,
                            0,
                            f,
                          )).addColorStop(0, E),
                          i.addColorStop(
                            1,
                            aF("#6f8a4c", "#6e5636", H),
                          ),
                          (a.fillStyle = i),
                          a.fill(h),
                          (a.strokeStyle = "rgba(36, 62, 42, 0.3)"),
                          (a.lineWidth = 0.4),
                          a.stroke(g),
                          a.save(),
                          (a.globalAlpha *= 1 - C),
                          av(a),
                          a.restore(),
                          (function (a, b, c, d = 0) {
                            if (b <= 0) return;
                            let e = 0.45 + 0.55 * af(b);
                            (a.save(),
                              (a.globalAlpha *= ad(2 * b)),
                              a.translate(0, -2),
                              a.scale(e, e));
                            let f = new Path2D();
                            (f.moveTo(-3.5, 3),
                              f.bezierCurveTo(
                                -7,
                                -2,
                                -12,
                                -8,
                                -12.5,
                                -13,
                              ),
                              f.lineTo(12.5, -13),
                              f.bezierCurveTo(
                                12,
                                -8,
                                7,
                                -2,
                                3.5,
                                3,
                              ),
                              f.closePath());
                            let g = a.createLinearGradient(
                              -12,
                              0,
                              12,
                              0,
                            );
                            (g.addColorStop(
                              0,
                              aF("#b9cc78", "#b49a68", c),
                            ),
                              g.addColorStop(
                                0.55,
                                aF("#8fa859", "#8a7048", c),
                              ),
                              g.addColorStop(
                                1,
                                aF("#5f7d43", "#5c4630", c),
                              ),
                              (a.fillStyle = g),
                              a.fill(f),
                              (a.strokeStyle = aF(
                                "#4c6a38",
                                "#4a3826",
                                c,
                              )),
                              (a.lineWidth = 0.5),
                              a.stroke(f),
                              (a.fillStyle = aF(
                                "#d3df98",
                                "#c9b07c",
                                c,
                              )),
                              a.beginPath(),
                              a.ellipse(
                                0,
                                -13,
                                12.5,
                                3.6,
                                0,
                                0,
                                2 * Math.PI,
                              ),
                              a.fill(),
                              a.stroke());
                            let h = aF("#6f8a3f", "#2a1e12", c),
                              i = aF("#a9b86a", "#8a7450", c);
                            (aE.forEach(([b, e], f) => {
                              ((a.fillStyle = f < d ? i : h),
                                a.beginPath(),
                                a.ellipse(
                                  b,
                                  e,
                                  0.95 + 0.15 * c,
                                  0.6 + 0.12 * c,
                                  0,
                                  0,
                                  2 * Math.PI,
                                ),
                                a.fill());
                            }),
                              a.restore());
                          })(
                            a,
                            F,
                            H,
                            Math.min(
                              3,
                              Math.max(
                                0,
                                Math.floor((p - 0.8) / 0.015) + 1,
                              ),
                            ),
                          ));
                      }
                      if (
                        (a.restore(),
                        C > 0 &&
                          h.forEach((c, d) => {
                            6 === d &&
                              C < 1 &&
                              (a.save(),
                              I && aL(a, b.base),
                              a.translate(A.x, A.y),
                              a.rotate(J),
                              a.scale(b.k, b.k),
                              (a.globalAlpha *= 1 - C),
                              ac(
                                a,
                                `lotus center ${G.night}`,
                                -12,
                                -20,
                                24,
                                28,
                                (a) => o(a, G.night),
                              ),
                              a.restore());
                            let f =
                              (p -
                                0.5 -
                                (((5 * d) % h.length) / h.length) *
                                  0.16) *
                              60;
                            if (f > 9) return;
                            let i =
                                f < 0.8
                                  ? A
                                  : ax(y, e - (f - 0.8), z, b.h),
                              j = (function (a, b, c, d, e) {
                                let f = b.dy * a.k,
                                  g = (b.dx ?? 0) * a.k,
                                  h =
                                    d.x +
                                    Math.cos(d.tilt) * g -
                                    Math.sin(d.tilt) * f,
                                  i =
                                    d.y +
                                    Math.sin(d.tilt) * g +
                                    Math.cos(d.tilt) * f,
                                  j = b.a < 0 ? -1 : 1,
                                  k = d.tilt + b.a;
                                if (e < 0.8)
                                  return {
                                    x: h,
                                    y: i,
                                    angle:
                                      k + 0.4 * j * ag(ad(e / 0.8)),
                                    flat: 0,
                                    turn: 1,
                                  };
                                let l = e - 0.8,
                                  m = ad(l / 3.2),
                                  n = m * m * (3 - 2 * m),
                                  o = ag(ad((m - 0.82) / 0.18)),
                                  p = Math.sin(Math.PI * m),
                                  q = c % 2 ? 1 : -1,
                                  r =
                                    2.2 *
                                    l *
                                    (1 + 0.12 * Math.sin(2.3 * c)),
                                  s = Math.sin(r) * p * q,
                                  t =
                                    30 *
                                    Math.sin(1.7 * c) *
                                    a.k *
                                    n,
                                  u =
                                    2.5 *
                                    Math.sin(0.4 * e + 1.3 * c) *
                                    o,
                                  v = Math.max(0, l - 3.2),
                                  w =
                                    4 *
                                    Math.sign(Math.sin(1.7 * c)) *
                                    v;
                                return {
                                  x: h + 11 * s * a.k + t + u + w,
                                  y:
                                    i +
                                    (a.h + 3) * n +
                                    4 * v * 0.3 * ((c % 3) - 1),
                                  angle:
                                    k +
                                    0.4 * j +
                                    Math.cos(r) * p * q * 0.5,
                                  flat: o,
                                  turn: Math.cos(
                                    2 * Math.PI * (c % 3 != 0) * n,
                                  ),
                                };
                              })(
                                b,
                                c,
                                d,
                                { x: i.x, y: i.y, tilt: i.turn },
                                f,
                              );
                            if (j.flat > 0)
                              for (let a of [
                                ...g.flowers
                                  .filter(N)
                                  .map((a) => ({
                                    x: a.dx,
                                    y: a.base - a.h,
                                    r: 32 * a.k,
                                  })),
                                ...g.lilies,
                              ]) {
                                let b = j.x - a.x,
                                  c = (j.y - a.y) / 0.3;
                                if (Math.hypot(b, c) >= a.r)
                                  continue;
                                let d =
                                  a.x +
                                  Math.sign(b || 1) *
                                    Math.sqrt(a.r * a.r - c * c);
                                j.x += (d - j.x) * j.flat;
                              }
                            let l = f - 0.8 - 3.2;
                            (aK(a, j.x, j.y, l / 2.4, 8), a.save());
                            let m = ad((l - 2) / 3);
                            ((a.globalAlpha *=
                              (1 - 0.12 * j.flat) * (1 - m)),
                              a.translate(j.x, j.y));
                            let n = Math.cos(j.angle) * b.k,
                              q = Math.sin(j.angle) * b.k,
                              r = 1 - 0.7 * j.flat;
                            (a.transform(n, q * r, -q, n * r, 0, 0),
                              a.scale(
                                0.08 > Math.abs(j.turn)
                                  ? 0.08 * Math.sign(j.turn || 1)
                                  : j.turn,
                                1,
                              ),
                              ac(
                                a,
                                `lotus petal ${M(b)} ${d} ${G.night}`,
                                -52,
                                -52,
                                104,
                                80,
                                (a) => {
                                  var c, e;
                                  let f;
                                  ((c = M(b)),
                                    (e = G.night),
                                    (f = h[d]) &&
                                      (a.save(),
                                      a.rotate(-f.a),
                                      a.translate(-f.dx, -f.dy),
                                      k(a, c, f, e, 1),
                                      a.restore()));
                                },
                              ),
                              a.restore());
                          }),
                        p >= 0.8)
                      ) {
                        let c = {
                            ...b,
                            dx: s,
                            lean: b.lean + 0.3 * r * x,
                          },
                          d = 1.1 * r * x;
                        for (let f = 0; f < 3; f++) {
                          let g = (p - 0.8 - 0.015 * f) * 60;
                          if (g < 0) break;
                          let h = ax(c, e - g, d);
                          !(function (a, b, c, d, e, f, g) {
                            let h,
                              i,
                              j,
                              k,
                              [l, m] = aE[c],
                              n = l * b.k,
                              o = (m - 2) * b.k,
                              p = Math.cos(e.turn),
                              q = Math.sin(e.turn),
                              r = e.x + n * p - o * q,
                              s = e.y + n * q + o * p,
                              t = 6 * q,
                              u = -(6 * p),
                              v = b.base + 4 + 1.6 * c,
                              w = (a, b, c) =>
                                (-c +
                                  Math.sqrt(
                                    c * c + 1040 * (b - a),
                                  )) /
                                520,
                              x = f.dx,
                              y = f.dy - f.raised,
                              z = y > s ? w(s, y, u) : -1,
                              A = r + t * z;
                            if (
                              z > 0 &&
                              Math.abs(A - x) < 0.85 * f.r
                            ) {
                              let a =
                                  Math.sign(A - x) ||
                                  (c % 2 ? 1 : -1),
                                b = x + a * f.r * 0.92,
                                e = y + 0.3 * f.r * 0.6,
                                l = Math.abs(b - A),
                                m = 0.3 * Math.abs(t),
                                n =
                                  (-m +
                                    Math.sqrt(m * m + 140 * l)) /
                                  70,
                                o = m + 70 * n,
                                p = Math.sqrt(
                                  (2 * Math.max(0, v - e)) / 520,
                                );
                              ((j = z + n + p),
                                (k = b + a * o * p));
                              let q = g.x - x,
                                w = g.y - y;
                              if (d < z)
                                ((h = r + t * d),
                                  (i = s + u * d + 260 * d * d));
                              else if (d < z + n) {
                                let a = d - z,
                                  c =
                                    (m * a + 35 * a * a) /
                                    Math.max(l, 0.001),
                                  f =
                                    a < 0.18
                                      ? 2.2 *
                                        Math.sin(
                                          (a / 0.18) * Math.PI,
                                        )
                                      : 0;
                                ((h = A + (b - A) * c + q),
                                  (i = y + (e - y) * c - f + w));
                              } else {
                                let c = d - z - n;
                                ((h = b + a * o * c + q),
                                  (i = e + 260 * c * c + w));
                              }
                            } else
                              ((k = r + t * (j = w(s, v, u))),
                                (h = r + t * d),
                                (i = s + u * d + 260 * d * d));
                            let B = d - j;
                            if (B > 1.4) return;
                            B > 0 &&
                              (aK(a, k, v, B / 1.4, 6),
                              (h = k),
                              (i = v + 3 * B));
                            let C = B > 0 ? 1 - B / 0.6 : 1;
                            C <= 0 ||
                              (a.save(),
                              (a.globalAlpha *= C),
                              a.translate(h, i),
                              a.rotate(6 * d + c),
                              (a.fillStyle = "#3e2e1e"),
                              a.beginPath(),
                              a.ellipse(
                                0,
                                0,
                                1.4 * b.k,
                                1.05 * b.k,
                                0,
                                0,
                                2 * Math.PI,
                              ),
                              a.fill(),
                              (a.fillStyle =
                                "rgba(220, 200, 160, 0.55)"),
                              a.beginPath(),
                              a.arc(
                                -0.4 * b.k,
                                -0.35 * b.k,
                                0.35 * b.k,
                                0,
                                2 * Math.PI,
                              ),
                              a.fill(),
                              a.restore());
                          })(a, b, f, g, h, O, T);
                        }
                      }
                      (aK(a, A.x, b.base + 1, q(0.95, 0.99), 12),
                        a.restore());
                    })(a, c, d, e, a1, b, i)
                  : (function (a, b, c, d) {
                      let e = ax(b, c, 0);
                      if ("stem" === d) {
                        (aJ(
                          a,
                          b.dx,
                          b.base,
                          11,
                          b.lean >= 0 ? -1 : 1,
                        ),
                          ay(a, b, e));
                        return;
                      }
                      (a.save(),
                        a.translate(e.x, e.y),
                        a.rotate(e.turn),
                        a.scale(b.k, b.k),
                        N(b) || aw(a),
                        aG(a, b, 1, 1),
                        a.restore());
                    })(a, c, a1, b);
            return {
              y: a.y + c.base * at * 1.18,
              water: c.h >= az ? a.y + (c.base + 6) * b : void 0,
              paint: (b) =>
                br(b, a, () => {
                  (j(b, "stem"), j(b, "head"));
                }),
            };
          });
        }),
        ...X.filter((a) => !bd.has(a)).map((a) => {
          let b = bs(a);
          return {
            y: ap * b.y,
            paint: (a) => Z(a, b, ao, ap, at, a1),
          };
        }),
      ].sort((a, b) => a.y - b.y)),
        (bf = Math.min(
          aR.y,
          ...be.flatMap(({ water: a }) =>
            void 0 === a ? [] : [a],
          ),
        )));
    },
    bw = (a) => {
      let b = a.createRadialGradient(0, 0, 0, 0, 0, 34);
      (b.addColorStop(0, "rgba(255, 252, 222, 1)"),
        b.addColorStop(0.05, "rgba(240, 248, 160, 0.9)"),
        b.addColorStop(0.1, "rgba(214, 236, 112, 0.25)"),
        b.addColorStop(0.16, "rgba(200, 228, 100, 0)"),
        (a.fillStyle = b),
        a.fillRect(-34, -34, 68, 68));
    },
    bx = (a) => {
      let b = ad((a / 0.5 - bf) / (ap - bf));
      return (
        (0.6 * Math.sin(1.3 * a1 + 0.35 * a) +
          0.4 * Math.sin(0.7 * a1 - 0.12 * a)) *
        (0.4 + 1.6 * b) *
        (1 + 2 * H + 3 * t)
      );
    },
    by = () => {
      let c = (() => {
          if (q) return 0;
          let b =
            1 -
            ad(
              (window.innerHeight - a.getBoundingClientRect().top) /
                Math.min(ap, window.innerHeight),
            );
          return b * b * (3 - 2 * b);
        })(),
        e = 30 * c * at,
        f = 34 * c * at,
        g = Math.round(-e * aB);
      (d.setTransform(1, 0, 0, 1, 0, 0),
        d.clearRect(0, 0, b.width, b.height),
        d.drawImage(u, 0, g),
        d.setTransform(aA, 0, 0, aB, 0, 0));
      bg++ % 2 == 0 &&
        ((a, b) => {
          for (let { water: c, paint: d } of (aj.setTransform(
            1,
            0,
            0,
            1,
            0,
            0,
          ),
          aj.clearRect(0, 0, ai.width, ai.height),
          aj.drawImage(am, 0, -(0.5 * b)),
          (G.res = aA / 0.5),
          be))
            void 0 !== c &&
              (aj.setTransform(
                0.5,
                0,
                0,
                -0.26,
                0,
                0.5 * (1.52 * c + a),
              ),
              d(aj));
          G.res = 1;
        })(f, e);
      let h = Math.floor(0.5 * bf);
      al.clearRect(0, 0, ak.width, ak.height);
      for (let a = h; a < ak.height; a += 2) {
        let b = Math.min(2, ak.height - a);
        ((al.globalAlpha =
          Math.sin(0.9 * a - 0.8 * a1 + 3 * Math.sin(0.13 * a)) >
          0.62
            ? 0.4
            : 1),
          al.drawImage(
            ai,
            0,
            a,
            ai.width,
            b,
            bx(a),
            a,
            ai.width,
            b,
          ));
      }
      ((al.globalAlpha = 1),
        0 === t &&
          ((a) => {
            for (let b of a7) {
              let c = a1 - b.born;
              if (c < 0) continue;
              let d = c / b.life,
                e = b.size * af(d) * 1.6 * 0.5,
                f = e * b.squash;
              if (f < 1) continue;
              let g = 0.5 * b.x,
                h = 0.5 * b.y,
                i = 4 * b.strength * (1 - d) * (1 - d),
                j =
                  a + Math.max(0, 2 * Math.floor((h - f - a) / 2));
              for (
                let a = j;
                a < Math.min(ak.height, h + f);
                a += 2
              ) {
                let b = (a - h) / f,
                  d = e * Math.sqrt(Math.max(0, 1 - b * b)),
                  j = Math.max(0, g - d),
                  k = Math.min(ak.width, g + d) - j;
                if (k <= 0) continue;
                let l = Math.min(2, ak.height - a);
                (al.clearRect(j, a, k, l),
                  al.drawImage(
                    ai,
                    j,
                    a,
                    k,
                    l,
                    j + bx(a) + Math.sin(5 * b - 9 * c) * i,
                    a,
                    k,
                    l,
                  ));
              }
            }
          })(h),
        (al.globalCompositeOperation = "source-atop"),
        (al.fillStyle = `rgba(${s.deep}, 0.2)`),
        al.fillRect(0, 0, ak.width, ak.height),
        (al.globalCompositeOperation = "destination-in"));
      let i = al.createLinearGradient(0, h, 0, ak.height);
      (i.addColorStop(0, "rgba(0, 0, 0, 1)"),
        i.addColorStop(0.5, "rgba(0, 0, 0, 0.9)"),
        i.addColorStop(1, "rgba(0, 0, 0, 0.55)"),
        (al.fillStyle = i),
        al.fillRect(0, 0, ak.width, ak.height),
        (al.globalCompositeOperation = "source-over"),
        (d.globalAlpha = s.mirror * (1 - 0.6 * t)),
        d.drawImage(ak, 0, 0, ao, ap),
        (d.globalAlpha = 1),
        (() => {
          let a = 1 / 0,
            b = 1 / 0,
            c = -1 / 0,
            e = -1 / 0;
          for (let f of a7) {
            if (f.y >= 0.6 * ap) {
              a2(d, f, a1);
              continue;
            }
            ((a = Math.min(a, f.x - f.size)),
              (c = Math.max(c, f.x + f.size)),
              (b = Math.min(b, f.y - f.size * f.squash)),
              (e = Math.max(e, f.y + f.size * f.squash)));
          }
          let f = Math.max(0, Math.floor((a - 6) * 0.5)),
            g = Math.max(0, Math.floor((b - 6) * 0.5)),
            h = Math.min(S.width, Math.ceil((c + 6) * 0.5)) - f,
            i = Math.min(S.height, Math.ceil((e + 6) * 0.5)) - g;
          if (h > 0 && i > 0) {
            for (let a of (T.setTransform(1, 0, 0, 1, 0, 0),
            T.clearRect(f, g, h, i),
            T.setTransform(0.5, 0, 0, 0.5, 0, 0),
            a7))
              a.y < 0.6 * ap && a2(T, a, a1);
            d.drawImage(
              S,
              f,
              g,
              h,
              i,
              f / 0.5,
              g / 0.5,
              h / 0.5,
              i / 0.5,
            );
          }
        })(),
        d.setTransform(1, 0, 0, 1, 0, 0),
        d.drawImage(y, 0, g),
        d.setTransform(aA, 0, 0, aB, 0, 0));
      for (let [a, b, e, f] of [
        [0.3, 0.22, 0.05, 0],
        [0.6, 0.3, 0.04, 2],
      ]) {
        let g =
            ao * (a + 0.12 * Math.sin(a1 * e * (1 + 2 * H) + f)),
          h = ap * b,
          i = 0.35 * ao,
          j = d.createRadialGradient(g, h, 0, g, h, i);
        (j.addColorStop(
          0,
          `rgba(${s.bank}, ${0.3 + 0.35 * C + 0.4 * c})`,
        ),
          j.addColorStop(1, `rgba(${s.bank}, 0)`),
          (d.fillStyle = j),
          d.fillRect(g - i, 0, 2 * i, Math.min(ap, h + i)));
      }
      for (let a of (L > 0 &&
        !q &&
        (() => {
          let a = Math.round(0.24 * ap * aB),
            c = Math.round(0.46 * ap * aB),
            e = Math.max(1, Math.round(3 * aB));
          d.setTransform(1, 0, 0, 1, 0, 0);
          for (let f = a; f < c; f += e) {
            let a =
              Math.sin(2.1 * a1 + 0.09 * f) *
              Math.sin(0.7 * a1 + 0.023 * f) *
              L *
              1.2 *
              aA;
            d.drawImage(
              b,
              0,
              f,
              b.width,
              e,
              Math.round(a),
              f,
              b.width,
              e,
            );
          }
          d.setTransform(aA, 0, 0, aB, 0, 0);
        })(),
      (d.strokeStyle = `rgba(238, 242, 240, ${0.12 + 0.2 * t})`),
      (d.lineWidth = 0.8),
      d.beginPath(),
      a8))
        a.y < 0 ||
          (d.moveTo(a.x, a.y),
          d.lineTo(a.x - a.len * a6, a.y - a.len));
      d.stroke();
      let j = Math.min(128, 0.25 * ap),
        k = d.createLinearGradient(0, 0, 0, j);
      for (let a = 0; a <= 6; a++) {
        let b = a / 6;
        k.addColorStop(
          b,
          `rgba(0, 0, 0, ${1 - b * b * (3 - 2 * b)})`,
        );
      }
      for (let a of ((d.globalCompositeOperation =
        "destination-out"),
      (d.fillStyle = k),
      d.fillRect(0, 0, ao, j),
      (d.globalCompositeOperation = "source-over"),
      be))
        (d.save(),
          d.translate(0, void 0 === a.water ? -e : f),
          a.paint(d),
          d.restore());
      if (
        ((d.globalCompositeOperation = "source-atop"),
        s.dusk > 0 &&
          ((d.fillStyle = `rgba(${s.vignette}, ${s.dusk})`),
          d.fillRect(0, 0, ao, ap)),
        (d.globalCompositeOperation = "source-over"),
        I > 0 &&
          (() => {
            let a = a1 - a4;
            if (a < 0 || a > 1.6) return;
            let b = (a) =>
                a < 0
                  ? 0
                  : a < 0.05
                    ? a / 0.05
                    : Math.exp(-(5 * (a - 0.05))),
              c = Math.max(b(a), 0.6 * b(a - 0.18)) * I * 0.22,
              e = d.createLinearGradient(0, 0, 0, ap);
            (e.addColorStop(0, `rgba(${s.lightning}, ${c})`),
              e.addColorStop(1, `rgba(${s.lightning}, ${0.3 * c})`),
              (d.globalCompositeOperation = "source-atop"),
              (d.fillStyle = e),
              d.fillRect(0, 0, ao, ap),
              (d.globalCompositeOperation = "source-over"));
          })(),
        (() => {
          for (let a of bh) {
            let b = (a1 * a.rate + a.blink) % 1,
              c =
                b < 0.05
                  ? b / 0.05
                  : Math.max(0, 1 - (b - 0.05) / 0.38) ** 2;
            if (c < 0.02) continue;
            let e = 0.45 + 0.55 * a.y,
              f = a1 * a.speed + a.phase,
              g =
                ao * a.x +
                (46 * Math.sin(f) + 12 * Math.sin(2.3 * f + 1)) *
                  at,
              h =
                ap * a.y +
                (20 * Math.cos(0.8 * f) +
                  6 * Math.sin(1.7 * f) -
                  10 * c) *
                  at;
            (d.save(),
              (d.globalAlpha = c * (0.5 + 0.5 * e)),
              d.translate(g, h),
              d.scale(e * at, e * at),
              ac(d, "firefly", -34, -34, 68, 68, bw),
              d.restore());
          }
        })(),
        n)
      ) {
        let a = 1 - (a1 - n.at) / 2;
        a <= 0
          ? (n = null)
          : (d.setTransform(1, 0, 0, 1, 0, 0),
            (d.globalAlpha = ag(a)),
            d.drawImage(n.frame, 0, 0, b.width, b.height),
            (d.globalAlpha = 1),
            d.setTransform(aA, 0, 0, aB, 0, 0));
      }
    },
    bz = 0,
    bA = 0,
    bB = !1,
    bC = (a) => {
      if (((bz = requestAnimationFrame(bC)), bA && a - bA < e))
        return;
      let b = bA ? Math.min((a - bA) / 1e3, 0.05) : 0;
      ((bA = a), (a1 += b));
      for (let a of a8)
        ((a.y += a.v * b),
          (a.x = (a.x + a.v * a6 * b) % ao),
          a.y >= a.land &&
            (0.6 > p() && bj(a.x, a.land, 0.9),
            Object.assign(a, bk(!1))));
      for (; t > 0 && a1 > a3;)
        (bj(p() * ao, bi(), 0.6 + 0.5 * p()),
          (a3 = a1 + 0.024 / t));
      (I > 0 && a1 > a5 && ((a4 = a1), (a5 = a1 + 9 + 16 * p())),
        (a7 = a7.filter((a) => a1 - a.born < a.life).slice(-130)),
        (F.vel += (a9.gust - F.push) * 30 * b),
        (F.vel *= Math.exp(-6 * b)),
        (F.push += F.vel * b),
        (a9.gust *= Math.exp(-(2.5 * b))));
      let c = window.scrollY,
        d =
          1.2 *
          Math.min(1, Math.abs(c - ba) / Math.max(b, 0.016) / 2600);
      ((ba = c),
        (G.stir +=
          (d - G.stir) *
          (1 - Math.exp(-b * (d > G.stir ? 4 : 1.2)))),
        by());
    },
    bD = () => {
      ((bB = !1), cancelAnimationFrame(bz));
    },
    bE = (b) => {
      let c = a.getBoundingClientRect(),
        d = ao / (c.width || 1);
      return {
        x: (b.clientX - c.left) * d,
        y: (b.clientY - c.top) * d,
      };
    },
    bF = null,
    bG = (a) => {
      if (q) return;
      let b = bE(a),
        c = Math.max(0.016, a1 - a9.t),
        d = (b.x - a9.x) / c;
      if (
        (a9.t &&
          (a9.gust = Math.max(-1, Math.min(1, a9.gust + d / 900))),
        (a9 = { x: b.x, y: b.y, t: a1, gust: a9.gust }),
        !bF || b.y < 0.24 * ap)
      ) {
        bF = b;
        return;
      }
      let e = Math.hypot(b.x - bF.x, b.y - bF.y);
      e < 16 * at ||
        (bj(
          b.x,
          b.y,
          0.5 + Math.min(0.35, (e / (16 * at) - 1) / 3),
        ),
        (bF = b));
    },
    bH = (a) => {
      if (q) return;
      let b = bE(a);
      bj(b.x, b.y, 1.2);
    },
    bI = null,
    bJ = !1;
  function bK() {
    (bI?.removeEventListener("change", bM), (bI = null));
  }
  function bL() {
    bJ ||
      bI ||
      (bI = window.matchMedia(
        `(resolution: ${window.devicePixelRatio}dppx)`,
      )).addEventListener("change", bM);
  }
  function bM() {
    (bK(), bL(), bp());
  }
  let bN = new ResizeObserver(([a]) => {
      (a.devicePixelContentBoxSize?.length
        ? ((bJ = !0), bK())
        : bL(),
        bp(a));
    }),
    bO = new IntersectionObserver(([a]) =>
      a.isIntersecting
        ? void (
            !bB &&
            !q &&
            ((bB = !0),
            (bA = 0),
            (ba = window.scrollY),
            (bz = requestAnimationFrame(bC)))
          )
        : bD(),
    ),
    bP = () => {
      ((l.current = !0), (b.dataset.ready = ""));
      try {
        bN.observe(a, { box: "device-pixel-content-box" });
      } catch {
        (bN.observe(a), bL());
      }
      bO.observe(a);
    },
    bQ = 0,
    bR = () => {
      bn();
      let a = bo(),
        b = () => {
          a.next().done ? bP() : (bQ = requestAnimationFrame(b));
        };
      b();
    },
    bS = new IntersectionObserver(
      ([a]) => {
        a.isIntersecting && (bS.disconnect(), bR());
      },
      { rootMargin: "600px 0px" },
    );
  l.current ? bR() : bS.observe(a);
  let bT = () => {
    ((a9.t = 0), (bF = null));
  };
  (a.addEventListener("pointermove", bG),
    a.addEventListener("pointerdown", bH),
    a.addEventListener("pointerleave", bT));
  let bU = 0,
    bV = () => {
      bU++;
    },
    bW = () => {
      !(--bU > 0) &&
        ao &&
        (cancelAnimationFrame(bQ), (ao = 0), bp(), bP());
    },
    bX = [b, u, y, A, S, ab, ai, ak, am];
  for (let a of bX)
    (a.addEventListener("contextlost", bV),
      a.addEventListener("contextrestored", bW));
  return () => {
    let c = null;
    for (let d of (bB &&
      (((c = document.createElement("canvas")).width = b.width),
      (c.height = b.height),
      c.getContext("2d").drawImage(b, 0, 0)),
    (r.current = { frame: c, at: a1, weather: f, night: G.night }),
    bD(),
    cancelAnimationFrame(bQ),
    (j.current = a1),
    bN.disconnect(),
    bK(),
    bO.disconnect(),
    bS.disconnect(),
    a.removeEventListener("pointermove", bG),
    a.removeEventListener("pointerdown", bH),
    a.removeEventListener("pointerleave", bT),
    bX))
      (d.removeEventListener("contextlost", bV),
        d.removeEventListener("contextrestored", bW));
  };
}, [t, C, H, I, L, s, m, q]),
(0, d.jsx)("div", {
  ref: c,
  className: (0, g.c)("relative w-full overflow-hidden", b),
  children: (0, d.jsx)("canvas", {
    ref: i,
    "aria-hidden": !0,
    className:
      "absolute inset-0 size-full opacity-0 transition-opacity duration-(--motion-dur-glide) ease-(--motion-ease-out) data-ready:opacity-100 motion-reduce:transition-none",
  }),
})
  );
}

function FlightSprite({ seed: a, patternSeed: e, shapeSeed: f, index: g, flock: h }) {
  let i = g % 2 == 1,
    j = (0, React.useRef)(null),
    k = (0, React.useRef)({
      t: 3.4 * g,
      travel: 0,
      heading: i ? -1.5 : 0.55,
      bank: 0,
      pitch: 0,
      wingPhase: 1.7 * g,
      pace: [0.2, 0.4, 0.29, 0.36, 0.34][g],
      route:
        4 === g
          ? [
              [0.32, 0.14, -18],
              [0.49, 0.48, 6],
              [0.64, 0.78, 20],
              [0.91, 0.52, -22],
            ]
          : 2 === g
            ? [
                [0.13, 0.25, -30],
                [0.2, 0.16, -22],
                [0.83, 0.62, 12],
                [0.7, 0.87, 26],
              ]
            : 3 === g
              ? [
                  [0.94, 0.83, 11],
                  [0.85, 0.89, -18],
                  [0.3, 0.52, -41],
                  [0.18, 0.24, 19],
                ]
              : i
                ? [
                    [0.96, 0.23, 18],
                    [0.91, 0.63, 30],
                    [0.24, 0.82, -42],
                    [0.05, 0.68, -23],
                  ]
                : [
                    [0.04, 0.4, -42],
                    [0.16, 0.3, -30],
                    [0.48, 0.2, 12],
                    [0.8, 0.32, 24],
                  ],
    });
  return (
    (0, React.useEffect)(() => {
      let a = k.current,
        b = j.current,
        c = b.getContext("2d");
      if (!c) return;
      c.resetTransform();
      let d = (function (a, b) {
          let c;
          if (!a)
            return "M2 -7 C18 -35 53 -65 83 -76 C106 -86 103 -57 99 -40 C96 -21 87 -5 75 0 Q63 6 47 5 C68 12 83 33 71 46 Q67 53 60 51 Q55 63 46 57 Q36 66 28 55 C12 50 6 27 2 12 Z";
          let d =
              ((c = (a ^ (b ? 6381226 : 1312989)) >>> 0),
              () => {
                let a = Math.imul(
                  (c = (c + 0x6d2b79f5) >>> 0) ^ (c >>> 15),
                  1 | c,
                );
                return (
                  (((a ^= a + Math.imul(a ^ (a >>> 7), 61 | a)) ^
                    (a >>> 14)) >>>
                    0) /
                  0x100000000
                );
              }),
            e = !!(1 & a) !== b,
            f = (e ? 89 : 70) + 10 * d(),
            g = (e ? -77 : -60) + 8 * d(),
            h = 36 + 16 * d(),
            i = 58 + 18 * d(),
            j = e
              ? `Q${i + 5} 38 ${i - 7} 39 Q${i - 11} 45 ${i - 16} ${56 + 8 * d()} Q${i - 20} 50 ${i - 22} 47`
              : `C${i + 4} 50 ${i - 6} 62 ${i - 18} 57 Q${i - 25} 64 ${i - 31} 54`;
          return `M2 -7 Q28 -51 ${f} ${g}
Q${e ? f + 3 : f + 26} ${e ? g + 2 : g - 8} ${e ? f - 2 : f + 19} -34
Q85 -2 ${h} 5 Q${i + 4} 13 ${i} 31
${j} Q12 55 2 12 Z`;
        })(f, i),
        e = document.createElementNS("http://www.w3.org/2000/svg", "path");
      e.setAttribute("d", d);
      let l = e.getTotalLength(),
        m = Math.ceil(l / 2),
        n = (a, b) =>
          1.45 * Math.min(1, Math.hypot(a, b) / 118) +
          (0.65 * (b + 80)) / 140,
        o = Array.from({ length: m }, (a, b) => {
          let { x: c, y: d } = e.getPointAtLength((b * l) / m);
          return { x: c, y: d, lag: n(c, d) };
        }),
        p = (a, b) => ({ x: a, y: b, lag: n(a, b) }),
        q = Array.from(
          { length: 13 },
          (a, b) => o[Math.floor(((b + 0.5) * o.length) / 13)],
        ),
        r = q.map((a) =>
          Array.from({ length: 9 }, (b, c) =>
            p(a.x * (0.08 + (0.9 * c) / 8), a.y * (0.08 + (0.9 * c) / 8)),
          ),
        ),
        s = (a) => a.y > 6,
        t = q.slice(0, -1).flatMap((a, b) => {
          let c = q[b + 1];
          if (s(a) !== s(c)) return [];
          let d = s(a) ? 0.7 : 0.76,
            e = (b, e) =>
              Array.from({ length: 5 }, (f, g) => {
                let h = 0.16 + ((d - 0.16) * g) / 4,
                  i = b + ((e - b) * g) / 4;
                return p(
                  (a.x + (c.x - a.x) * i) * h,
                  (a.y + (c.y - a.y) * i) * h,
                );
              });
          return [[...e(0.14, 0.07), ...e(0.86, 0.93).reverse()]];
        }),
        u = o.filter(s),
        v = [...u, ...u.map((a) => p(0.74 * a.x, 0.74 * a.y)).reverse()],
        w = Math.max(1, Math.floor(o.length / 30)),
        x = o
          .filter((a, b) => b % w == 0)
          .flatMap((a) => [
            { ...p(0.93 * a.x, 0.93 * a.y), r: 1.5 },
            ...(a.y < -45 && a.x > 50
              ? [{ ...p(0.85 * a.x, 0.85 * a.y), r: 1.2 }]
              : []),
          ]),
        y = matchMedia("(prefers-reduced-motion: reduce)"),
        z = !1,
        A = 0,
        B = 0,
        C = a.route,
        {
          t: D,
          pace: E,
          travel: F,
          heading: G,
          bank: H,
          pitch: I,
          wingPhase: J,
        } = a;
      function K() {
        (cancelAnimationFrame(A),
          (B = performance.now()),
          z &&
            !document.hidden &&
            (function a(d) {
              let e = y.matches
                ? 0
                : Math.max(0, Math.min(0.05, (d - B) / 1e3));
              ((D += e), (B = d));
              let f = b.clientWidth || 260,
                i = b.clientHeight || 180,
                j = Math.min(window.devicePixelRatio || 1, 2);
              ((b.width !== Math.round(f * j) ||
                b.height !== Math.round(i * j)) &&
                ((b.width = Math.round(f * j)),
                (b.height = Math.round(i * j))),
                c.setTransform(j, 0, 0, j, 0, 0),
                c.clearRect(0, 0, f, i));
              let k = Math.min(f / 260, i / 180),
                l = Math.min(0.4 * k, Math.min(0.5 * f, 0.45 * i) / 410),
                m = 145 * l + k,
                n = f - 2 * m,
                p = i - 2 * m,
                q = Math.min(
                  1,
                  Math.max(
                    0,
                    0.55 +
                      0.8 * Math.sin(0.85 * D + 0.55 * Math.sin(0.41 * D)),
                  ),
                );
              if (
                (F += e * (E + 0.045 * Math.sin(0.51 * D) - 0.035 * q)) >= 1
              ) {
                F -= 1;
                let a = C[2],
                  b = C[3],
                  c =
                    0 > Math.cos(Math.atan2(b[1] - a[1], b[0] - a[0]))
                      ? -1
                      : 1,
                  d =
                    ((b[0] + 0.3 * c > 0.92 || b[0] + 0.3 * c < 0.08
                      ? -c
                      : c) < 0
                      ? Math.PI
                      : 0) +
                    (Math.random() - 0.5) * Math.PI * 0.4,
                  e = 0.34 + 0.24 * Math.random(),
                  f = (a) => 1 - Math.abs(1 - Math.abs(a));
                (C.shift(),
                  C.push([
                    f(b[0] + e * Math.cos(d)),
                    0.12 +
                      0.4 * f((b[1] + 0.45 * e * Math.sin(d) - 0.12) / 0.4),
                    -30 + 50 * Math.random(),
                  ]),
                  (E = 0.16 + 0.1 * Math.random()));
              }
              let s = F,
                u = 1 - s,
                w = [
                  u ** 3,
                  3 * s ** 3 - 6 * s * s + 4,
                  -3 * s ** 3 + 3 * s * s + 3 * s + 1,
                  s ** 3,
                ],
                K = [
                  -3 * u * u,
                  9 * s * s - 12 * s,
                  -9 * s * s + 6 * s + 3,
                  3 * s * s,
                ],
                L = (a, b) =>
                  C.reduce((c, d, e) => c + (d[a] * b[e]) / 6, 0),
                M = h[g],
                N = M.x * f,
                O = M.y * i;
              M.radius = (146 * l * 285) / (285 - L(2, w));
              let P = m + L(0, w) * n - N + L(0, K) * n * 0.28,
                Q = Math.atan2(m + L(1, w) * p - O + L(1, K) * p * 0.28, P),
                R = G - Math.PI / 2,
                S = k * (20 + 42 * E - 3 * q),
                T = 1 / 0,
                U = R;
              for (let a = -12; a <= 12; a++) {
                let b = R + (a * Math.PI) / 12,
                  c = S * Math.cos(b),
                  d = S * Math.sin(b),
                  e = 1 - Math.cos(b - Q) + 0.55 * (1 - Math.cos(b - R));
                for (let a of ((e +=
                  8 *
                  Math.max(
                    0,
                    (m -
                      Math.min(
                        N + 1.7 * c,
                        f - N - 1.7 * c,
                        O + 1.7 * d,
                        i - O - 1.7 * d,
                      )) /
                      m,
                  ) **
                    2),
                h)) {
                  if (a === M) continue;
                  let b = a.x * f - N,
                    g = a.y * i - O,
                    h = c - a.vx,
                    j = d - a.vy,
                    l = (b * h + g * j) / (h * h + j * j + 1);
                  if (l <= 0) continue;
                  let m = Math.min(1.7, l);
                  e +=
                    20 *
                    Math.max(
                      0,
                      1 -
                        Math.hypot(b - h * m, g - j * m) /
                          (M.radius + (a.radius || M.radius) + 2 * k),
                    ) **
                      2;
                }
                e < T && ((T = e), (U = b));
              }
              let V = Math.atan2(Math.sin(U - R), Math.cos(U - R));
              for (let a of ((G += Math.max(
                -1.8 * e,
                Math.min(1.8 * e, V * (1 - Math.exp(-(4 * e)))),
              )),
              (H +=
                (Math.max(-0.45, Math.min(0.45, V)) - H) *
                (1 - Math.exp(-(4 * e)))),
              (M.vx = Math.sin(G) * S),
              (M.vy = -Math.cos(G) * S),
              h)) {
                if (a === M) continue;
                let b = a.x * f - N,
                  c = a.y * i - O,
                  d = Math.hypot(b, c),
                  e = d - M.radius - (a.radius || M.radius);
                if (0 === d || e > 0.6 * S) continue;
                let g = b / d,
                  h = c / d,
                  j = M.vx * g + M.vy * h - Math.max(0, e) / 0.6;
                if (j <= 0) continue;
                let k = -(M.vx * h) + M.vy * g >= 0 ? 1 : -1;
                ((M.vx -= j * (g + k * h)), (M.vy -= j * (h - k * g)));
              }
              ((M.x = Math.max(m, Math.min(f - m, N + M.vx * e)) / f),
                (M.y = Math.max(m, Math.min(i - m, O + M.vy * e)) / i),
                (J += e * (7 + 0.8 * Math.sin(1.3 * D)) * (1 - 0.8 * q)));
              let W = 285 - L(2, w),
                X = 285 / W,
                Y = Math.atan2(
                  L(2, K),
                  Math.hypot(210 * L(0, K), 110 * L(1, K)),
                ),
                Z = Math.cos(
                  (I +=
                    (Math.max(-0.95, Math.min(0.95, Y)) - I) *
                    (1 - Math.exp(-(5 * e)))),
                ),
                $ = Math.sin(I),
                _ = Math.cos(H),
                aa = Math.sin(H);
              function ab(a, b, c, d) {
                let e =
                    (0.47 - 0.68 * Math.cos(J - c + 0.1 * d)) * (1 - q) +
                    0.18 * q,
                  f = d * a * Math.cos(e),
                  g = a * Math.sin(e),
                  h = f * aa + g * _,
                  i = W / (W - 0.47 * (h * Z - b * $));
                return {
                  x: (f * _ - g * aa) * i,
                  y: (b * Z + h * $) * i,
                  DeviceProjection: i,
                };
              }
              (c.translate(
                M.x * f,
                M.y * i + 2.2 * k * Math.sin(J + 0.6) * (1 - q),
              ),
                c.rotate(G),
                c.scale(l * X, l * X));
              let ac = (a, b, c, d) => {
                  (b.forEach((b, d) => {
                    let { x: e, y: f } = ab(b.x, b.y, b.lag, c);
                    0 === d ? a.moveTo(e, f) : a.lineTo(e, f);
                  }),
                    d && a.closePath());
                },
                ad = new Path2D(),
                ae = new Path2D(),
                af = new Path2D(),
                ag = new Path2D();
              for (let a of [-1, 1]) {
                for (let b of (ac(ad, o, a, !0), ac(ae, v, a, !0), t))
                  ac(af, b, a, !0);
                for (let b of r) ac(ag, b, a, !1);
              }
              for (let a of ((c.fillStyle = "rgb(96,72,66)"),
              c.fill(ad),
              c.save(),
              c.clip(ad),
              (c.fillStyle = "rgb(201,128,104)"),
              c.fill(ae),
              (c.fillStyle = "rgb(240,243,241)"),
              c.fill(af),
              (c.fillStyle = "rgb(252,249,243)"),
              c.beginPath(),
              [-1, 1]))
                for (let b of x) {
                  let {
                    x: d,
                    y: e,
                    DeviceProjection: f,
                  } = ab(b.x, b.y, b.lag, a);
                  (c.moveTo(d + b.r * f, e),
                    c.arc(d, e, b.r * f, 0, 2 * Math.PI));
                }
              (c.fill(),
                (c.strokeStyle = "rgb(96,72,66)"),
                (c.lineWidth = 0.8),
                (c.lineCap = "round"),
                c.stroke(ag),
                c.restore(),
                (c.strokeStyle = "rgb(78,58,53)"),
                (c.lineWidth = 1.35),
                (c.lineJoin = "round"),
                c.stroke(ad),
                c.scale(_, Z),
                (c.strokeStyle = "rgb(78,58,53)"),
                (c.lineWidth = 0.8),
                c.beginPath(),
                c.moveTo(-1, -9),
                c.quadraticCurveTo(-7, -24, -16, -30),
                c.moveTo(1, -9),
                c.quadraticCurveTo(8, -25, 16, -30),
                c.stroke(),
                (c.fillStyle = "rgb(78,58,53)"));
              for (let a = 0; a < 8; a++)
                (c.beginPath(),
                  c.ellipse(
                    0,
                    -9 + 3 * a,
                    2.4 - 0.18 * a,
                    1.5,
                    0,
                    0,
                    2 * Math.PI,
                  ),
                  c.fill());
              !z ||
                document.hidden ||
                y.matches ||
                (A = requestAnimationFrame(a));
            })(B));
      }
      let L = new IntersectionObserver(([a]) => {
        ((z = a.isIntersecting), K());
      });
      return (
        L.observe(b),
        y.addEventListener("change", K),
        document.addEventListener("visibilitychange", K),
        () => {
          (Object.assign(a, {
            t: D,
            pace: E,
            travel: F,
            heading: G,
            bank: H,
            pitch: I,
            wingPhase: J,
          }),
            L.disconnect(),
            cancelAnimationFrame(A),
            y.removeEventListener("change", K),
            document.removeEventListener("visibilitychange", K));
        }
      );
    }, [a, e, f, i, g, h]),
    (0, d.jsx)("canvas", {
      ref: j,
      width: 780,
      height: 540,
      "aria-hidden": "true",
      style: {
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
      },
    })
  );
}
function HalftoneFlight({
  hue: a = 0,
  seed: e = 0,
  patternSeed: f = 0,
  shapeSeed: g = 0,
} = {}) {
  let h = (0, React.useMemo)(
() =>
  [[0.2, 0.34]].map(([a, b]) => ({
    x: a,
    y: b,
    vx: 0,
    vy: 0,
    radius: 0,
  })),
[],
  );
  return (0, d.jsx)("div", {
role: "img",
"aria-label": "A flying butterfly with halftone wings",
style: {
  position: "relative",
  width: "100%",
  height: "100%",
  filter: a ? `hue-rotate(${a}deg)` : void 0,
},
children: h.map((a, c) =>
  (0, d.jsx)(
    FlightSprite,
    { flock: h, index: c, shapeSeed: g, patternSeed: f, seed: e },
    c,
  ),
),
  });
}

export function FooterPond() {
  const wrapRef = React.useRef<HTMLDivElement>(null)
  const [show, setShow] = React.useState(false)
  const [revealed, setRevealed] = React.useState(false)
  // Overscroll at page bottom slides the pond up to reveal the copyright
  // line beneath it, same as the original.
  React.useEffect(() => {
    let acc = 0
    let atBottom = false
    let lastWheel = 0
    let lastAcc = 0
    let touchY = 0
    const keys = ['ArrowDown', 'PageDown', 'End', ' ']
    const isBottom = () =>
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 2
    const push = (delta: number, time: number) => {
      if (!isBottom() || delta <= 0) {
        acc = 0
        setRevealed(false)
        return
      }
      if (time - lastAcc > 1000) acc = 0
      lastAcc = time
      acc += delta
      if (acc >= 240) setRevealed(true)
    }
    const onWheel = (ev: WheelEvent) => {
      if (ev.timeStamp - lastWheel > 150) atBottom = isBottom()
      lastWheel = ev.timeStamp
      if (atBottom)
        push(ev.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 * ev.deltaY : ev.deltaY, ev.timeStamp)
    }
    const onTouchStart = (ev: TouchEvent) => {
      atBottom = isBottom()
      touchY = ev.touches[0].clientY
    }
    const onTouchMove = (ev: TouchEvent) => {
      const y = ev.touches[0].clientY
      if (atBottom) push(touchY - y, ev.timeStamp)
      touchY = y
    }
    const onKey = (ev: KeyboardEvent) => {
      if (!ev.repeat && keys.includes(ev.key)) push(120, ev.timeStamp)
    }
    const onScroll = () => {
      if (!isBottom()) {
        acc = 0
        setRevealed(false)
      }
    }
    window.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true })
    window.addEventListener('keydown', onKey)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])
  React.useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect()
          setShow(true)
        }
      },
      { rootMargin: '1200px 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return (
    <footer className="footer-pond w-full">
      <div className="relative w-full">
        <p className="absolute inset-x-0 bottom-0 flex h-8 items-center justify-center text-xs text-[var(--muted)]">
          <span>© 2026 crack. All rights reserved.</span>
        </p>
        <div className={`relative bg-[var(--page)] transition-transform duration-700 ease-out motion-reduce:transition-none ${revealed ? '-translate-y-8' : ''}`}>
          <div ref={wrapRef} className="relative h-64 md:h-[30rem]">
            {show && <LotusPond className="h-full" />}
            {show && (
              <div className="pond-butterfly pointer-events-none absolute inset-0">
                <HalftoneFlight />
              </div>
            )}
          </div>
          <div
            aria-hidden
            className={`pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[var(--page)] to-transparent transition-opacity duration-700 motion-reduce:transition-none ${revealed ? 'opacity-100' : 'opacity-0'}`}
          />
        </div>
      </div>
    </footer>
  )
}
