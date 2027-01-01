// Primitives shared by the static renderer and the transient motion layers.
export { svg, path, rect, circle, at, ink, ruby, ivory, cream, gold, brass, emblem, card, die };
const icons = {
  globe: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM3 12h18M12 3c-5 4-5 14 0 18 5-4 5-14 0-18Z",
  replay: "M4 11A8 8 0 1 1 6 18M4 4v7h7M11 9l5 3-5 3Z",
  pace: "M4 6l8 6-8 6M12 6l8 6-8 6",
  skip: "M4 5l10 7L4 19ZM18 5v14",
  still: "M4 6h16v12H4ZM3 21L21 3",
  double:
    "M3 3h6q2 0 2 2v6q0 2-2 2H3q-2 0-2-2V5q0-2 2-2ZM4 6h.1M8 10h.1M15 11h6q2 0 2 2v6q0 2-2 2h-6q-2 0-2-2v-6q0-2 2-2ZM16 14h.1M20 18h.1",
  search: "M17.5 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0Zm-2.2 5.3 6.2 6.2M16.5 18.5l2-2",
  star: "M12 2 15 8.5 22 9.3 16.9 14.1 18.3 21 12 17.5 5.7 21 7.1 14.1 2 9.3 9 8.5Z",
  mobile: "M7 2h10l2 2v16l-2 2H7l-2-2V4ZM10 18.5h4",
  grid: "M3 5l2-2h5v7H3ZM3 14h7v7H5l-2-2ZM14 14h7v5l-2 2h-5Z",
  cards:
    "M9 5.5h10l2 2V20l-2 2H9l-2-2V7.5ZM4 17 2 5l1.5-1.5L14 1.8M10 8.5h.2M17.8 19h.2",
  dice: "M6 2.5h12L21.5 6v12L18 21.5H6L2.5 18V6ZM7 7h.5M16.5 7h.5M7 17h.5M16.5 17h.5",
  wheel:
    "M12 2a10 10 0 1 1-.01 0M12 2v4m0 12v4M2 12h4m12 0h4M5 5l3 3m8 8 3 3M19 5l-3 3m-8 8-3 3",
  reels: "M4 5h16l2 2v10l-2 2H4l-2-2V7ZM8 5v14m8 0V5M5 11v2m14-2v2",
  person: "M12 2.5a4.5 4.5 0 1 1-.01 0ZM3 21q.4-5.6 5.5-7.3L12 17l3.5-3.3Q20.6 15.4 21 21",
  slots: "M2 7h16v13H2ZM5 7V5l2-2h6l2 2v2M2 16h16m0-2h3V8M6 10v3m8-3v3",
  live: "M5 4a11.4 11.4 0 0 0 0 16M19 4a11.4 11.4 0 0 1 0 16M8 7a7 7 0 0 0 0 10M16 7a7 7 0 0 1 0 10",
  table: "M2 6h20v4a10 10 0 0 1-20 0ZM5.5 10a6.5 6.5 0 0 0 13 0M9 3h6",
  instant: "M14 2 5 14h6l-1 8 10-13h-7ZM3 8h2m13 8h3",
  other: "M10 3q1.7 8 8 10-6.3 1.8-8 9-1.7-7.2-8-9 6.3-2 8-10ZM18 18v4m-2-2h4",
  pause: "M12 2a10 10 0 1 0 .01 0M10 9v6m4 0V9",
  history: "M3 4v6h6M3.3 10A9 9 0 1 1 4 17M12 7v6l4 2",
  coins: "M15 2a7 7 0 1 0 .01 0ZM5.5 8.5a7 7 0 1 0 10 10M5 14q.5 4.5 5 5",
  close: "M5 5l14 14M5 19 19 5",
  help: "M12 2a10 10 0 1 0 .01 0M9 9a3 3 0 1 1 4 2.8q-1 .2-1 2.2m0 3v.1",
};
// Inlaid details have an ink edge so the silhouette also works on brass controls.
const ornaments = {
  grid: "M17.5 1.5 22 6l-4.5 4.5L13 6Z",
  cards: "M14 9.3 17.5 13.7 14 18.1 10.5 13.7Z",
  dice: "M12 8.5 15.5 12 12 15.5 8.5 12Z",
  wheel: "M12 6.5 14 10 17.5 12 14 14 12 17.5 10 14 6.5 12 10 10Z",
  reels: "M12 8 14.6 12 12 16 9.4 12Z",
  coins: "M15 5 18 9 15 13 12 9Z",
  mobile: "M10.8 6h2.4v4.2H16L12 15l-4-4.8h2.8Z",
  person: "M12 16.7 14 19l-2 3-2-3Z",
  search: "M10 5.5Q11 9 14 10q-3 1-4 4.5Q9 11 6 10q3-1 4-4.5Z",
  star: "M12 7.5 14.8 12 12 15.5 9.2 12Z",
  slots: "M21 3.5a2 2 0 1 1-.01 0ZM10 8.8l2 2.7-2 2.7-2-2.7Z",
  live: "M10 8.2 15.5 12 10 15.8Z",
  table: "M12 8 14.5 10.7 12 13.5 9.5 10.7Z",
  instant: "M12.5 6.5 8 12.5h4.6l-.7 4.4 5-6.4H12Z",
  other: "M18 1.5 19.4 4.6 22.5 6 19.4 7.4 18 10.5 16.6 7.4 13.5 6 16.6 4.6Z",
};
const suits = {
  hearts: "M12 22 3 13C-4 5 6-2 12 6 18-2 28 5 21 13Z",
  diamonds: "M12 .5 21 12l-9 11.5L3 12Z",
  spades: "M12 1C8 6 1 9 2 14s7 6 9 1c0 4-2 6-4 7h10c-2-1-4-3-4-7 2 5 8 4 9-1S16 6 12 1Z",
  clubs:
    "M12 2a5 5 0 0 1 4 8c9-3 9 11 1 9q-3-.5-4-4 0 5 4 7H7q4-2 4-7-1 3.5-4 4c-8 2-8-12 1-9a5 5 0 0 1 4-8Z",
};
export function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
}
function svg(tag, attrs) {
  const n = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  return n;
}
export function icon(name) {
  const suit = Object.hasOwn(suits, name);
  const graphic = svg("svg", {
    viewBox: "0 0 24 24",
    class: suit ? `icon ${name}` : "icon",
    "aria-hidden": "true",
  });
  if (name === "star") graphic.setAttribute("fill", "none");
  graphic.append(
    svg("path", {
      d: suit ? suits[name] : icons[name],
      fill: suit ? "currentColor" : name === "star" ? "inherit" : "none",
      stroke: suit ? "none" : "currentColor",
      "stroke-width": 1.8,
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
    }),
  );
  if (Object.hasOwn(ornaments, name)) {
    graphic.append(
      svg("path", {
        d: ornaments[name],
        fill: "var(--ornament, #f6c477)",
        stroke: "currentColor",
        "stroke-width": 0.6,
        "stroke-linejoin": "round",
      }),
    );
  }
  return graphic;
}

export function etch(target) {
  const sky = svg("svg", {
    viewBox: "-390 -220 780 440",
    preserveAspectRatio: "xMidYMid slice",
    fill: "none",
    stroke: "#edd79f",
  });
  for (const radius of [191, 196, 304]) sky.append(svg("circle", { r: radius, opacity: 0.2 }));
  for (const tilt of [-20, 20])
    sky.append(svg("ellipse", { rx: 447, ry: 133, opacity: 0.22, transform: `rotate(${tilt})` }));
  const stars = [];
  for (let i = 1; i < 60; i++) {
    const x = ((i * 113) % 755) - 378,
      y = ((i * i * 87) % 410) - 205;
    stars.push(i % 7 ? `M${x} ${y}h1` : `M${x} ${y - 4}v8m-4 -4h8`);
  }
  sky.append(svg("path", { d: stars.join(""), opacity: 0.46, "stroke-linecap": "round" }));
  target.append(sky);
}

export const signs = ["☀", "☾", "✦", "♢"];
const ink = "#152f3a",
  ruby = "#ad263c",
  cream = "#fff1ce",
  gold = "#efbf68",
  brass = "url(#art-brass)",
  ivory = "url(#art-ivory)";
const path = (d, fill, stroke = "none", width = 1) =>
  svg("path", {
    d,
    fill,
    stroke,
    "stroke-width": width,
    "stroke-linejoin": "round",
    "stroke-linecap": "round",
  });
const circle = (r, fill, stroke = "none", width = 1, cx = 0, cy = 0) =>
  svg("circle", { r, cx, cy, fill, stroke, "stroke-width": width });
const rect = (w, h, rx, fill, stroke = "none", width = 1, y = 0) =>
  svg("rect", { width: w, height: h, x: -w / 2, y: y - h / 2, rx, fill, stroke, "stroke-width": width });
function at(x = 0, y = 0, rotate = 0, size = 1) {
  return svg("g", { transform: `translate(${x} ${y}) rotate(${rotate}) scale(${size})` });
}
function type(value, size, fill, x = 0, y = 0) {
  const node = svg("text", {
    x,
    y: y + size * 0.33,
    fill,
    "font-size": size,
    "font-weight": "bold",
    "text-anchor": "middle",
    "font-family": "Georgia, 'Times New Roman', serif",
  });
  node.textContent = value;
  return node;
}
function paint(id, colors) {
  const gradient = svg("linearGradient", { id, x2: "24%", y2: "100%" });
  for (const [i, color] of colors.entries())
    gradient.append(svg("stop", { offset: i / (colors.length - 1), "stop-color": color }));
  return gradient;
}
function stage(width, height) {
  const board = svg("svg", {
    class: "game-piece",
    viewBox: `${-width / 2} ${-height / 2} ${width} ${height}`,
    preserveAspectRatio: "xMidYMid meet",
  });
  const defs = svg("defs", {});
  defs.append(
    paint("art-ivory", ["#fffceb", "#f9e4b7"]),
    paint("art-brass", ["#fff1b7", "#d79438", "#ffe6a0", "#bc7227"]),
  );
  board.append(defs);
  return board;
}

// Engraved backs distinguish the tables. They never show ranks, pip counts or a sample outcome.
const seals = {
  star: "M0-14 3-4 14 0 3 4 0 14-3 4-14 0-3-4Z",
  orbit: "M0-9A9 9 0 1 1 0 9A9 9 0 1 1 0-9M-9 1Q-19 12 0 3T9-2",
  constellation: "M-11-10-5-5-1 7 11 11M-1 7 7-6M-11-12V-8M-13-10H-9M5-6H9M7-8V-4M-3 7H1M-1 5V9",
  crown: "M-13-8-6-3 0-12 6-3 13-8 10 6H-10ZM-10 10H10",
  duelist: "M0 12-11 1Q-17-10-7-11L0-7 7-11Q17-10 11 1Z",
  bridge: "M-14 9V-9M14 9V-9M-14-8Q0 4 14-8M-13 9Q0-9 13 9M-4 9V2M4 9V2",
  mirrors: "M-14 0-7-11 0 0-7 11ZM0 0 7-11 14 0 7 11Z",
  jewel: "M0-13 11 0 0 13-11 0ZM0-7 5 0 0 7-5 0Z",
  ace: "M-13 11-2-12H2L13 11H8L5 5H-5L-8 11ZM-3 1H3L0-6Z",
  eleven: "M-11-9-6-12V10M-10 10H-2M2-9 7-12V10M3 10H11",
  lock: "M-10-3H10V11H-10ZM-6-3V-7A6 6 0 1 1 6-7V-3M0 1V6",
  gap: "M-3-13 3-13-2-2H7L-4 13-1 3H-8Z",
  times: "M-9-9 9 9M-9 9 9-9",
  total: "M-12 0H12M0-12V12",
  steps: "M-13 10H-6V3H1V-4H8V-11H14",
  scales: "M0-12V10M-5 11H5M-11-7H11M-9-7-14 3H-4ZM9-7 4 3H14Z",
  parity: "M-12-6H12M-12 6H12M-5-12V12M5-12V12",
  peaks: "M-13 8-5-10 4 8ZM-1 0 5-10 13 8H4",
  relay: "M-13-10-3 0-13 10M1-10 11 0 1 10",
  sun: "M0-7A7 7 0 1 1 0 7A7 7 0 1 1 0-7M0-10V-14M0 10V14M10 0H14M-10 0H-14M7 7 10 10M7-7 10-10M-7-7-10-10M-7 7-10 10",
  moon: "M8-12A14 14 0 1 0 8 12A13 13 0 0 1 8-12Z",
  key: "M-3 3A7 7 0 1 1 4-4ZM2-2 13-12M8-8 12-4",
  wind: "M0-14 4-4 14 0 4 4 0 14-4 4-14 0-4-4ZM0-7V7",
  gate: "M-10 11V-2A10 10 0 0 1 10-2V11ZM0 11V-11M-5 11V-9M5 11V-9",
  loop: "M8-7A11 11 0 1 0 10 5M1-7H9V-14",
};
function emblem(name, size = 1, color = gold) {
  const group = at(0, 0, 0, size);
  const solid = ["star", "moon", "jewel", "duelist", "ace", "gap", "crown"].includes(name);
  const mark = path(seals[name], solid ? color : "none", color, solid ? 1 : 2.5);
  mark.setAttribute("fill-rule", "evenodd");
  group.append(mark);
  return group;
}
function ticks(count, r, length, color) {
  const lines = [];
  for (let i = 0; i < count; i++) {
    const angle = (i * 2 * Math.PI) / count;
    const pos = (d) => [Math.sin(angle) * d, -Math.cos(angle) * d].map((v) => +v.toFixed(2)).join(" ");
    lines.push(`M${pos(r)}L${pos(r - length)}`);
  }
  return path(lines.join(""), "none", color, 1.3);
}
const faces = { "♥": "hearts", "♦": "diamonds", "♣": "clubs", "♠": "spades" };
const decks = {
  cards: ["star", ink],
  a_duel: ["duelist", "#81263a"],
  a_bridge: ["bridge", "#253d68"],
  a_court: ["crown", "#482a55"],
  a_mirror: ["mirrors", "#134e48"],
  a_queen: ["jewel", "#a33328"],
  a_aces: ["ace", ink],
  a_eleven: ["eleven", "#303e47"],
  a_cipher: ["lock", "#5e2234"],
};
function suitAt(suit, x, y, size, color) {
  const mark = at(x, y, 0, size / 24);
  mark.append(path(suits[suit], color));
  mark.firstChild.setAttribute("transform", "translate(-12 -12)");
  return mark;
}
function card(group, game, token) {
  group.append(rect(118, 174, 8, "#051c2252", "none", 0, 6), rect(118, 174, 8, ivory, cream, 1.5));
  if (token === undefined) {
    const [seal, color] = decks[game];
    group.append(
      rect(108, 164, 5, color),
      rect(99, 155, 3, "none", gold),
      path("M0-73 43 0 0 73-43 0ZM-46-72 46 72M-46 72 46-72", "none", gold, 0.8),
      circle(39, color, gold),
      ticks(40, 36, 5, gold),
      circle(28, "none", gold),
      emblem(seal, 1.38),
    );
    for (const x of [-37, 37]) for (const y of [-65, 65]) group.append(circle(4, gold, color, 1, x, y));
    return;
  }
  const [suit, rank] = game === "cards" ? token.split(":") : [faces[token.at(-1)], token.slice(0, -1)];
  const color = ["diamonds", "hearts"].includes(suit) ? ruby : ink;
  group.append(rect(106, 162, 5, "none", "#cdb581", 1));
  for (const angle of [0, 180]) {
    const corner = at(0, 0, angle);
    const label = type(rank, rank === "10" ? 30 : 35, color, -33, -57);
    label.setAttribute("font-family", "Arial, sans-serif");
    corner.append(label, suitAt(suit, -35, -30, 19, color));
    group.append(corner);
  }
  if (["J", "Q", "K"].includes(rank)) {
    const crown = at(0, -50);
    crown.append(emblem("crown", 1.1, color));
    group.append(circle(33, ink, gold, 3), type(rank, 46, cream), crown, suitAt(suit, 0, 50, 26, color));
  } else group.append(suitAt(suit, 0, 0, 58, color));
}
const diceSeals = {
  dice: "star",
  a_gap: "gap",
  a_product: "times",
  a_total: "total",
  a_run: "steps",
  a_average: "scales",
  a_parity: "parity",
  a_peaks: "peaks",
  a_relay: "relay",
};
// The stationary and projected faces share positions in the same 100-unit square.
export const pipLayout = ["", "4", "08", "048", "0268", "02468", "023568"].map((digits) =>
  Array.from(digits, (n) => [27 * ((n % 3) - 1), 27 * (Math.floor(n / 3) - 1)]),
);
function die(group, game, token, i) {
  const red = i % 2 === 0;
  group.append(
    rect(100, 100, 17, "#061f2280", "none", 0, 13),
    rect(100, 100, 17, red ? "#65152b" : "#b99862", "none", 0, 9),
    rect(100, 100, 17, red ? ruby : ivory, red ? "#e77d6e" : cream, 2),
    rect(92, 92, 14, "none", red ? "#7d192c" : "#e0c69b"),
  );
  const color = red ? cream : ink;
  if (token === undefined) {
    group.append(circle(33, "none", color, 1.5), emblem(diceSeals[game], 1.55, color));
    return;
  }
  const pips = game === "dice" ? token : token.codePointAt(0) - 0x267f;
  for (const [x, y] of pipLayout[pips]) {
    const dot = circle(9, color, red ? "#832037" : "#c3a273", 1.5, x, y);
    dot.setAttribute("class", "dot");
    group.append(dot);
  }
}
const devices = {
  reels: "star",
  l_duel: "scales",
  l_ticket: "star",
  l_sum: "total",
  l_arch: "bridge",
  l_numbers: "key",
  l_lock: "lock",
  l_mirror: "mirrors",
  l_pulse: "gap",
  l_stars: "constellation",
  l_shuffle: "jewel",
  l_beacon: "sun",
  l_orbits: "orbit",
  l_wind: "wind",
  l_zero: "loop",
  l_gates: "gate",
  l_month: "moon",
};
const shapes = {
  "○": "M0-12A12 12 0 1 1 0 12A12 12 0 1 1 0-12",
  "△": "M0-13 13 11H-13Z",
  "□": "M-11-11H11V11H-11Z",
  "◇": "M0-14 12 0 0 14-12 0Z",
  "+": "M-11 0H11M0-11V11",
  "−": "M-11 0H11",
};
function symbol(group, game, token) {
  if (game === "reels") {
    group.append(
      rect(105, 139, 10, ink, brass, 4),
      rect(91, 108, 4, token === undefined ? "#263f4b" : ivory, gold),
    );
    if (token === undefined)
      group.append(circle(32, "none", gold), ticks(24, 29, 4, gold), emblem("orbit", 1.35));
    else
      group.append(
        emblem(["sun", "moon", "star", "jewel"][token], 2.15, [ruby, ink, "#7e521a", ruby][token]),
      );
    return;
  }
  const ready = token === undefined;
  const color = game === "l_pulse" || game === "l_beacon" ? "#7b2332" : ink;
  group.append(
    rect(102, 102, 13, brass, "#724b24", 2, 5),
    rect(102, 102, 13, color, brass, 4),
    rect(87, 87, 7, "none", gold),
  );
  if (ready) group.append(emblem(devices[game], 2));
  else if (token === "·") group.append(circle(8, cream));
  else if (token === "✦") group.append(emblem("star", 2.2, cream));
  else {
    const mark = at(0, 0, 0, 2.18);
    mark.append(path(shapes[token], "none", cream, 3));
    group.append(mark);
  }
}
const winds = ["С", "СВ", "В", "ЮВ", "Ю", "ЮЗ", "З", "СЗ"];
const arrows = ["↑", "↗", "→", "↘", "↓", "↙", "←", "↖"];
function dial(group, game, token, i) {
  const divisions = { l_orbits: 12, l_wind: 8, l_zero: 12, l_gates: i + 2, l_month: 28 }[game];
  const active = token !== undefined;
  const plate = game === "l_gates" || game === "l_lock" ? ruby : ink;
  group.append(
    circle(58, "#0921257a", "none", 0, 0, 7),
    circle(58, brass, "#563416", 2),
    circle(53, plate, cream, 1.3),
    ticks(divisions ?? 24, 50, divisions ? 9 : 4, gold),
    circle(37, active ? ivory : "none", gold, 1.7),
  );
  if (!active) {
    group.append(emblem(devices[game], 1.74));
    return;
  }
  if (divisions) {
    const index =
      game === "l_wind"
        ? Math.max(winds.indexOf(token), arrows.indexOf(token))
        : Number(token) - (game === "l_zero" ? 0 : 1);
    const angle = (index * 360) / divisions;
    const needle = at(0, 0, angle);
    needle.dataset.angle = String(angle);
    needle.append(path("M-6-53H6L0-38Z", cream, "#503311", 1));
    group.append(needle);
  }
  group.append(type(token, token.length > 1 ? 40 : 49, ink));
}
function wheel(spec, result) {
  const board = stage(360, 354);
  board.append(
    circle(165, "#0b2521a1", "none", 0, 0, 6),
    circle(165, brass, "#5e4124", 2),
    circle(157, ink, cream),
  );
  const disc = at();
  const stop = (result?.[1] ?? 1) - 1;
  if (result) disc.setAttribute("data-value", result[1]);
  for (const [i, sector] of spec.sectors.entries()) {
    const g = at(0, 0, (i - stop) * 30);
    const color = { ruby: "#a92b3b", blue: "#1f4b7e", gold: "#8b5a1b" }[sector];
    const mult = spec.mult[spec.choices.indexOf(sector)];
    g.append(
      path("M0 0 -38.82 -144.89 A150 150 0 0 1 38.82 -144.89Z", color, gold, 2),
      type(`×${mult}`, 25, cream, 0, -106),
      circle(3, gold, "none", 0, 0, -134),
    );
    disc.append(g);
  }
  board.append(
    disc,
    circle(58, ink, brass, 6),
    ticks(36, 51, 7, gold),
    circle(37, ink, gold, 2),
    emblem("wind", 2),
  );
  if (result) board.append(path("M-12-171H12L0-127Z", cream, "#603600", 3));
  return board;
}
function pieces(game, spec, result) {
  const cards = Object.hasOwn(decks, game),
    dice = Object.hasOwn(diceSeals, game);
  const reels = game === "reels";
  const render = cards ? card : dice ? die : reels || spec.visual === "Символы" ? symbol : dial;
  const count = spec.motif?.length ?? (game === "cards" ? 1 : reels ? 3 : 2);
  const tokens = !result
    ? Array(count).fill(undefined)
    : game === "cards"
      ? [result.join(":")]
      : spec.options
        ? result.slice(1)
        : result;
  const space = cards ? 129 : dice ? 123 : reels ? 110 : 127;
  const height = cards ? 230 : dice ? 205 : reels ? 200 : 184;
  const board = stage(Math.max(count * space + 20, game === "cards" ? 350 : count === 1 ? 205 : 307), height);
  board.dataset.kind = cards ? "cards" : dice ? "dice" : render === symbol ? "symbol" : "dial";
  if (game === "cards") {
    for (const side of [-1, 1]) {
      const back = at(side * 68, 8, side * 15);
      card(back, game);
      board.append(back);
    }
  }
  for (const [i, token] of tokens.entries()) {
    const step = i - (count - 1) / 2;
    const angle = dice ? (i % 2 ? 7 : -7) : cards && count < 4 ? step * 6 : 0;
    const y =
      game === "a_run"
        ? -step * 21
        : dice && count === 2
          ? step * 22
          : game === "cards"
            ? -8
            : cards && count < 4
              ? Math.abs(step) * 8
              : 0;
    const group = at(step * space, y, angle);
    if (token !== undefined) group.setAttribute("data-value", token);
    render(group, game, token, i);
    board.append(group);
  }
  return board;
}
export function createBoard(game, round, spec) {
  const board = game === "wheel" ? wheel(spec, round?.result) : pieces(game, spec, round?.result);
  if (round) board.classList.add("revealed");
  return board;
}
export function draw(game, round, spec) {
  const board = createBoard(game, round, spec);
  document.querySelector("#art").replaceChildren(board);
  return board;
}
