/**
 * Animated templates for the RGB controller (Önizleme → Kumanda). The parts wired to the R, G
 * and B outputs are the frames of a short animation: JUMP3 lights them one after the other
 * (R → G → B → R ...), FADE3 blends from one to the next. Parts without an output go straight to
 * the power supply and stay lit. Every frame is its own set of strips, so frames never touch:
 * a moving thing is drawn once per position, side by side.
 */
import type { Channel } from './model/types';
import { C, arc, box, circle, ellipse, poly, polar, rounded, smooth, type NeonTemplate, type Pt, type TemplatePart } from './templates';

const RAD = Math.PI / 180;
const part = (name: string, color: string, d: string, channel?: Channel): TemplatePart =>
  channel ? { name, color, d, channel } : { name, color, d };
const line = (a: Pt, b: Pt) => poly([a, b]);
const ray = (cx: number, cy: number, r0: number, r1: number, deg: number) => line(polar(cx, cy, r0, deg), polar(cx, cy, r1, deg));

/** Point at parameter angle t (deg) on an ellipse rotated by rot (deg). */
function onEllipse(cx: number, cy: number, rx: number, ry: number, rot: number, t: number): Pt {
  const c = Math.cos(rot * RAD);
  const s = Math.sin(rot * RAD);
  const x = rx * Math.cos(t * RAD);
  const y = ry * Math.sin(t * RAD);
  return [cx + x * c - y * s, cy + x * s + y * c];
}

/** Slightly sagging rope from a towards b, stopping `gap` mm short of b. */
function rope(a: Pt, b: Pt, sag: number, gap = 12): string {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const L = Math.hypot(dx, dy);
  const e: Pt = [b[0] - (dx / L) * gap, b[1] - (dy / L) * gap];
  const m: Pt = [(a[0] + e[0]) / 2 - (dy / L) * sag, (a[1] + e[1]) / 2 + (dx / L) * sag];
  return smooth([a, m, e]);
}

/** Heart outline (the gallery heart) scaled by s around its middle (cx, cy); 240 mm wide at s = 1. */
function heart(cx: number, cy: number, s: number): string {
  const P = (x: number, y: number) => `${Math.round((cx + (x - 140) * s) * 100) / 100} ${Math.round((cy + (y - 160) * s) * 100) / 100}`;
  const r = Math.round(60 * s * 100) / 100;
  return (
    `M${P(140, 250)}C${P(90, 210)} ${P(34.6, 158.2)} ${P(20, 100)}A${r} ${r} 0 0 1 ${P(140, 70)}` +
    `A${r} ${r} 0 0 1 ${P(260, 100)}C${P(245.4, 158.2)} ${P(190, 210)} ${P(140, 250)}Z`
  );
}

/** A wisp of steam rising from (x, y0), h tall, swaying `amp` to the sides. */
const wisp = (x: number, y0: number, h: number, amp: number) =>
  smooth([
    [x, y0],
    [x - amp, y0 - h / 3],
    [x + amp, y0 - (2 * h) / 3],
    [x, y0 - h],
  ]);

/**
 * Candle flame: a teardrop whose round bottom (diameter w) sits on (cx, bottom) and whose tip,
 * h above it, is rounded to `tipR` so the strip can follow it.
 */
function flame(cx: number, bottom: number, h: number, w: number, tipR: number): string {
  const r = w / 2;
  const oy = bottom - r;
  const d = h - r; // circle centre to tip
  const sinA = r / d; // half the tip angle
  const cosA = Math.sqrt(1 - sinA * sinA);
  const qx = r * cosA; // tangent points, relative to the circle centre
  const qy = -r * sinA;
  const t = tipR / (sinA / cosA); // fillet start, measured from the tip along each side
  const side = Math.hypot(qx, qy - -d);
  const fx = (qx / side) * t;
  const fy = -d + ((qy + d) / side) * t;
  const P = (x: number, y: number) => `${Math.round((cx + x) * 100) / 100} ${Math.round((oy + y) * 100) / 100}`;
  const R = Math.round(r * 100) / 100;
  return (
    `M${P(0, r)}A${R} ${R} 0 0 0 ${P(qx, qy)}L${P(fx, fy)}A${tipR} ${tipR} 0 0 0 ${P(-fx, fy)}` +
    `L${P(-qx, qy)}A${R} ${R} 0 0 0 ${P(0, r)}Z`
  );
}

const FRAMES: Channel[] = ['R', 'G', 'B'];

function cowboy(): TemplatePart[] {
  const hand: Pt = [352, 322];
  const loops: [number, number, number, number][] = [
    // centre, half width, tilt; the hand side of each loop is where the rope ties on
    [228, 128, 62, -16],
    [345, 70, 66, 0],
    [462, 128, 62, 16],
  ];
  const tie = [50, 90, 130];
  const starts: Pt[] = [
    [hand[0] - 12, hand[1] - 16],
    [hand[0] + 1, hand[1] - 20],
    [hand[0] + 14, hand[1] - 15],
  ];
  const sags = [-10, 0, 10];
  const lasso = loops.map(([cx, cy, rx, rot], i) =>
    part(`Kement ${i + 1}`, C.lemon, ellipse(cx, cy, rx, 30, rot, 270) + rope(starts[i], onEllipse(cx, cy, rx, 30, rot, tie[i]), sags[i]), FRAMES[i]),
  );
  return [
    part(
      'Şapka',
      C.amber,
      smooth([
        [78, 252],
        [115, 268],
        [190, 273],
        [265, 268],
        [302, 252],
      ]) +
        rounded(
          [
            [138, 258],
            [132, 192],
            [190, 206],
            [248, 192],
            [242, 258],
          ],
          [0, 28, 40, 28, 0],
          false,
        ),
    ),
    part(
      'Kovboy',
      C.warm,
      circle(190, 330, 44, 90) +
        rounded(
          [
            [152, 500],
            [110, 458],
            [150, 412],
            [230, 412],
            [300, 392],
            hand,
          ],
          [0, 22, 22, 22, 25, 0],
          false,
        ) +
        line([190, 428], [190, 530]) +
        rounded(
          [
            [105, 640],
            [140, 640],
            [147, 575],
            [190, 528],
            [233, 575],
            [240, 640],
            [275, 640],
          ],
          [0, 14, 40, 40, 40, 14, 0],
          false,
        ),
    ),
    part(
      'Kaktüs',
      C.green,
      rounded(
        [
          [392, 648],
          [392, 600],
          [336, 600],
          [336, 530],
          [364, 530],
          [364, 572],
          [392, 572],
          [392, 478],
          [432, 478],
          [432, 552],
          [460, 552],
          [460, 505],
          [488, 505],
          [488, 580],
          [432, 580],
          [432, 648],
        ],
        [14, 14, 14, 14, 14, 14, 14, 20, 20, 14, 14, 14, 14, 14, 14, 14],
      ),
    ),
    part('Zemin', C.yellow, line([40, 662], [520, 662])),
    ...lasso,
  ];
}

function beer(): TemplatePart[] {
  return [
    part(
      'Bardak',
      C.white,
      rounded(
        [
          [60, 120],
          [74, 430],
          [286, 430],
          [300, 120],
        ],
        [0, 32, 32, 0],
        false,
      ) +
        rounded(
          [
            [314, 185],
            [372, 185],
            [372, 350],
            [314, 350],
          ],
          [0, 40, 40, 0],
          false,
        ),
    ),
    part(
      'Çeyrek',
      C.amber,
      smooth([
        [92, 352],
        [136, 346],
        [180, 352],
        [224, 346],
        [268, 352],
      ]) +
        circle(130, 392, 15, 0) +
        circle(228, 398, 15, 0),
      'R',
    ),
    part(
      'Yarım',
      C.amber,
      smooth([
        [88, 264],
        [133, 258],
        [180, 264],
        [227, 258],
        [272, 264],
      ]) +
        circle(150, 302, 15, 0) +
        circle(214, 314, 15, 0),
      'G',
    ),
    part(
      'Dolu',
      C.amber,
      smooth([
        [86, 160],
        [132, 154],
        [180, 160],
        [228, 154],
        [274, 160],
      ]),
      'B',
    ),
    part(
      'Köpük',
      C.warm,
      smooth([
        [38, 172],
        [42, 130],
        [66, 102],
        [100, 98],
        [126, 76],
        [164, 82],
        [192, 66],
        [228, 78],
        [258, 74],
        [292, 94],
        [318, 106],
        [328, 140],
        [324, 172],
      ]) +
        smooth([
          [40, 194],
          [36, 220],
          [42, 248],
        ]),
      'B',
    ),
  ];
}

function beatingHeart(): TemplatePart[] {
  return [
    part('Kalp', C.red, heart(200, 200, 0.5)),
    part('Dalga 1', C.red, heart(200, 200, 0.82), 'R'),
    part('Dalga 2', C.pink, heart(200, 200, 1.14), 'G'),
    part('Dalga 3', C.purple, heart(200, 200, 1.46), 'B'),
  ];
}

function speaker(): TemplatePart[] {
  const cx = 185;
  const cy = 220;
  return [
    part(
      'Hoparlör',
      C.white,
      rounded(
        [
          [50, 170],
          [105, 170],
          [cx, 100],
          [cx, 340],
          [105, 270],
          [50, 270],
        ],
        16,
      ),
    ),
    part('Dalga 1', C.ice, arc(cx, cy, 75, -42, 42), 'R'),
    part('Dalga 2', C.ice, arc(cx, cy, 125, -45, 45), 'G'),
    part('Dalga 3', C.ice, arc(cx, cy, 175, -47, 47), 'B'),
  ];
}

function turntable(): TemplatePart[] {
  const cx = 200;
  const cy = 200;
  const grooves = FRAMES.map((ch, i) => {
    let d = '';
    for (const a of [i * 60, i * 60 + 180]) d += arc(cx, cy, 132, a - 18, a + 18);
    for (const a of [30 + i * 60, 30 + i * 60 + 180]) d += arc(cx, cy, 92, a - 18, a + 18);
    return part(`Parıltı ${i + 1}`, C.ice, d, ch);
  });
  const tip = polar(cx, cy, 150, 36.5);
  return [
    part('Gövde', C.yellow, box(0, 0, 480, 400, 28)),
    part('Plak', C.purple, circle(cx, cy, 168, 90)),
    part('Etiket', C.pink, circle(cx, cy, 48, 90)),
    part(
      'Kol',
      C.white,
      circle(420, 64, 20, 90) +
        rounded(
          [
            [420, 98],
            [420, 230],
            tip,
          ],
          [0, 30, 0],
          false,
        ),
    ),
    ...grooves,
  ];
}

function fan(): TemplatePart[] {
  const cx = 200;
  const cy = 200;
  const blades = FRAMES.map((ch, i) => {
    let d = '';
    for (let k = 0; k < 3; k++) {
      const a = i * 40 + k * 120 - 90;
      d += smooth([polar(cx, cy, 44, a), polar(cx, cy, 88, a + 10), polar(cx, cy, 130, a + 26)]);
    }
    return part(`Pervane ${i + 1}`, C.white, d, ch);
  });
  return [
    part('Kafes', C.ice, circle(cx, cy, 150, 90) + circle(cx, cy, 26, 90)),
    part('Ayak', C.ice, line([cx, cy + 164], [cx, cy + 240]) + box(cx - 95, cy + 252, cx + 95, cy + 300, 22)),
    ...blades,
  ];
}

function basketball(): TemplatePart[] {
  // the seam turns from frame to frame: the ball spins in flight
  const ball = (cx: number, cy: number, turn: number) => {
    const c = Math.cos(turn * RAD);
    const s = Math.sin(turn * RAD);
    const seam = ([
      [-12, -30],
      [2, 0],
      [-12, 30],
    ] as Pt[]).map(([x, y]): Pt => [cx + x * c - y * s, cy + x * s + y * c]);
    return circle(cx, cy, 42, 270) + smooth(seam);
  };
  return [
    part('Zemin', C.amber, line([20, 470], [480, 470])),
    part('Pano', C.white, line([430, 60], [430, 240]) + line([446, 150], [446, 455])),
    part('Çember', C.red, line([310, 200], [414, 200])),
    part(
      'File',
      C.white,
      rounded(
        [
          [318, 214],
          [338, 290],
          [386, 290],
          [406, 214],
        ],
        [0, 16, 16, 0],
        false,
      ) + line([362, 218], [362, 274]),
    ),
    part('Atış', C.orange, ball(95, 400, -40), 'R'),
    part('Havada', C.orange, ball(215, 130, 0), 'G'),
    part('Sayı', C.orange, ball(362, 142, 40), 'B'),
  ];
}

function fireworks(): TemplatePart[] {
  const cx = 250;
  const cy = 220;
  let inner = '';
  let outer = '';
  for (let k = 0; k < 8; k++) {
    inner += ray(cx, cy, 30, 80, k * 45);
    outer += ray(cx, cy, 102, 176, 22.5 + k * 45);
  }
  return [
    part(
      'Şehir',
      C.blue,
      rounded(
        [
          [60, 630],
          [60, 575],
          [110, 575],
          [110, 540],
          [160, 540],
          [160, 590],
          [205, 590],
          [205, 630],
        ],
        [0, 14, 14, 14, 14, 14, 14, 0],
        false,
      ) +
        rounded(
          [
            [295, 630],
            [295, 560],
            [345, 560],
            [345, 595],
            [395, 595],
            [395, 530],
            [440, 530],
            [440, 630],
          ],
          [0, 14, 14, 14, 14, 14, 14, 0],
          false,
        ),
    ),
    part('Roket', C.orange, line([cx, 600], [cx, 552]) + line([cx, 534], [cx, 486]) + line([cx, 468], [cx, 420]), 'R'),
    part('Patlama', C.lemon, inner, 'G'),
    part('Yıldızlar', C.pink, outer, 'B'),
  ];
}

function coffee(): TemplatePart[] {
  return [
    part(
      'Fincan',
      C.warm,
      'M58 210L58 282A58 58 0 0 0 116 340L174 340A58 58 0 0 0 232 282L232 210' +
        poly([
          [44, 210],
          [246, 210],
        ]) +
        'M232 232L246 232A26 26 0 0 1 272 258L272 270A26 26 0 0 1 246 296L229 296' +
        poly([
          [30, 360],
          [262, 360],
        ]),
    ),
    part('Buhar 1', C.white, wisp(112, 192, 72, 6) + wisp(178, 192, 72, 6), 'R'),
    part('Buhar 2', C.white, wisp(145, 172, 72, 6), 'G'),
    part('Buhar 3', C.white, wisp(112, 106, 72, 6) + wisp(178, 106, 72, 6), 'B'),
  ];
}

function fish(): TemplatePart[] {
  return [
    part(
      'Balık',
      C.orange,
      rounded(
        [
          [110, 182],
          [55, 135],
          [55, 265],
          [110, 218],
          [180, 268],
          [255, 258],
          [315, 200],
          [255, 142],
          [180, 132],
        ],
        [15, 14, 14, 15, 60, 60, 35, 60, 60],
      ) + arc(185, 200, 48, -50, 50),
    ),
    part('Göz', C.white, circle(262, 186, 15, 90)),
    part(
      'Yosun',
      C.green,
      smooth([
        [360, 330],
        [372, 300],
        [360, 270],
        [372, 240],
      ]) +
        smooth([
          [406, 330],
          [394, 298],
          [406, 266],
        ]),
    ),
    part('Kabarcık 1', C.ice, circle(338, 152, 15, 0), 'R'),
    part('Kabarcık 2', C.ice, circle(360, 100, 17, 0), 'G'),
    part('Kabarcık 3', C.ice, circle(386, 40, 22, 0), 'B'),
  ];
}

function spaceShooter(): TemplatePart[] {
  const cx = 250;
  let burst = '';
  for (const a of [20, 55, 90, 125, 160]) burst += ray(cx, 180, 24, 60, a);
  return [
    part(
      'Gemi',
      C.ice,
      rounded(
        [
          [cx, 478],
          [cx + 50, 575],
          [cx, 552],
          [cx - 50, 575],
        ],
        [14, 14, 22, 14],
      ),
    ),
    part('UFO', C.green, ellipse(cx, 130, 96, 38, 0, 90) + line([175, 130], [325, 130])),
    part('Kubbe', C.purple, arc(cx, 96, 44, 205, 335)),
    part('Lazer 1', C.red, line([cx, 455], [cx, 395]), 'R'),
    part('Lazer 2', C.red, line([cx, 330], [cx, 270]), 'G'),
    part('Vuruş', C.lemon, burst, 'B'),
  ];
}

function joystick(): TemplatePart[] {
  const sticks = [-30, 0, 30].map((deg, i) => {
    const dx = Math.sin(deg * RAD);
    const dy = -Math.cos(deg * RAD);
    const a: Pt = [180 + 12 * (i - 1), i === 1 ? 364 : 366];
    const b: Pt = [a[0] + dx * 160, a[1] + dy * 160];
    return { stick: line(a, b), ball: circle(b[0] + dx * 44, b[1] + dy * 44, 30, 90) };
  });
  return [
    part(
      'Kasa',
      C.purple,
      rounded(
        [
          [90, 380],
          [370, 380],
          [405, 490],
          [55, 490],
        ],
        22,
      ),
    ),
    part('A tuşu', C.lemon, circle(285, 435, 20, 90)),
    part('B tuşu', C.green, circle(342, 435, 20, 90)),
    ...sticks.flatMap((s, i) => [
      part(`Kol ${i + 1}`, C.white, s.stick, FRAMES[i]),
      part(`Top ${i + 1}`, C.red, s.ball, FRAMES[i]),
    ]),
  ];
}

function ghost(): TemplatePart[] {
  // right half of the body from the top of the head down to the tail; the left half mirrors
  // it except for the tail, which sweeps to the left
  const arm = (cx: number, side: 1 | -1): Pt[] =>
    [-110, -50, 10, 70].map((a) => polar(cx, 142, 20, side > 0 ? a : 180 - a));
  const body: Pt[] = [
    [200, 56],
    [250, 66],
    [284, 96],
    [302, 120],
    [324, 122],
    ...arm(348, 1),
    [332, 184],
    [312, 206],
    [310, 262],
    [298, 318],
    [276, 358],
    [250, 376],
    [222, 390],
    [194, 386],
    [164, 410],
    [134, 404],
    [116, 360],
    [100, 300],
    [90, 262],
    [88, 206],
    [68, 184],
    ...arm(52, -1).reverse(),
    [76, 122],
    [98, 120],
    [116, 96],
    [150, 66],
  ];
  const eyes = [160, 240];
  return [
    part('Hayalet', C.white, smooth(body, true) + eyes.map((x) => circle(x, 175, 30, 90)).join('')),
    part('Ağız', C.pink, circle(200, 252, 22, 90)),
    ...[-13, 0, 13].map((dx, i) =>
      part(`Bakış ${i + 1}`, C.blue, eyes.map((x) => line([x + dx, 160], [x + dx, 190])).join(''), FRAMES[i]),
    ),
  ];
}

function candle(): TemplatePart[] {
  return [
    part('Mum', C.warm, box(145, 284, 255, 500, 18)),
    part('Tabak', C.amber, line([95, 520], [305, 520])),
    part('Alev 1', C.lemon, flame(200, 240, 90, 46, 14), 'R'),
    part('Alev 2', C.amber, flame(200, 254, 140, 72, 15), 'G'),
    part('Alev 3', C.orange, flame(200, 268, 190, 100, 17), 'B'),
  ];
}

export const ANIMATED_TEMPLATES: NeonTemplate[] = [
  { id: 'cowboy', name: 'Kovboy', emoji: '🤠', parts: cowboy(), anim: { mode: 'jump3', speed: 6, tip: 'Kement başının üstünde döner' } },
  { id: 'beer-fill', name: 'Dolan bira', emoji: '🍺', parts: beer(), anim: { mode: 'jump3', speed: 4, tip: 'Bardak dolar, köpük taşar' } },
  { id: 'heartbeat', name: 'Atan kalp', emoji: '💓', parts: beatingHeart(), anim: { mode: 'jump3', speed: 6, tip: 'Kalp dalga dalga atar' } },
  { id: 'speaker', name: 'Hoparlör', emoji: '🔊', parts: speaker(), anim: { mode: 'jump3', speed: 6, tip: 'Ses dalgaları yayılır' } },
  { id: 'turntable', name: 'Pikap', emoji: '💿', parts: turntable(), anim: { mode: 'jump3', speed: 7, tip: 'Plak döner' } },
  { id: 'fan', name: 'Vantilatör', emoji: '🌀', parts: fan(), anim: { mode: 'jump3', speed: 8, tip: 'Pervane döner' } },
  { id: 'hoop', name: 'Basket atışı', emoji: '🏀', parts: basketball(), anim: { mode: 'jump3', speed: 4, tip: 'Top potaya gider' } },
  { id: 'fireworks', name: 'Havai fişek', emoji: '🎆', parts: fireworks(), anim: { mode: 'jump3', speed: 4, tip: 'Roket yükselir, gökte patlar' } },
  { id: 'steam', name: 'Tüten kahve', emoji: '☕', parts: coffee(), anim: { mode: 'fade3', speed: 6, tip: 'Buhar yükselir' } },
  { id: 'fish', name: 'Balık', emoji: '🐟', parts: fish(), anim: { mode: 'jump3', speed: 4, tip: 'Kabarcıklar yükselir' } },
  { id: 'shooter', name: 'Uzay atışı', emoji: '🚀', parts: spaceShooter(), anim: { mode: 'jump3', speed: 5, tip: "Lazer UFO'yu vurur" } },
  { id: 'joystick', name: 'Joystick', emoji: '🕹️', parts: joystick(), anim: { mode: 'jump3', speed: 6, tip: 'Kol sağa sola yatar' } },
  { id: 'ghost', name: 'Hayalet', emoji: '👻', parts: ghost(), anim: { mode: 'jump3', speed: 3, tip: 'Gözler sağa sola bakar' } },
  { id: 'candle', name: 'Mum', emoji: '🕯️', parts: candle(), anim: { mode: 'jump3', speed: 7, tip: 'Alev titrer' } },
];
