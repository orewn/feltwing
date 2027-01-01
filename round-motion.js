import { at, circle, cream, emblem, gold, ink, path, rect, svg } from "./art.js?v=81a89b627edf2f7f";
import { dealCards } from "./card-motion.js?v=81a89b627edf2f7f";
import { rollDice } from "./dice-motion.js?v=81a89b627edf2f7f";

const clamp = (n) => Math.max(0, Math.min(1, n));
const ease = (n) => n * n * (3 - 2 * n);
const coast = (n) => 1 - (1 - n) ** 3;
const phase = (time, offset, duration) => clamp((time - offset) / duration);
const opacity = (node, value) => node.setAttribute("opacity", clamp(value));
const turn = (node, deg) => node.setAttribute("transform", `rotate(${deg})`);

// For transformations in piece coordinates, keep the seat and its initial angle fixed.
function wrap(parent, ...nodes) {
  const layer = at();
  parent.append(layer);
  layer.append(...nodes);
  return layer;
}
function arc(parent, radius, color) {
  const hoop = circle(radius, "none", color, 2.6);
  hoop.setAttribute("pathLength", "1");
  hoop.setAttribute("stroke-linecap", "round");
  turn(hoop, -90);
  parent.append(hoop);
  return (fraction, strength) => {
    hoop.setAttribute("stroke-dasharray", `${fraction} 1`);
    opacity(hoop, strength);
  };
}

function spinWheel(board, disc, previous, motion) {
  const pointer = board.lastElementChild;
  // Sectors are already drawn at the winning orientation. Unwind *from* it.
  const start = previous?.[1] ?? 1;
  const distance = 720 + ((start - Number(disc.dataset.value) + 12) % 12) * 30;
  const glint = path("M-38.82-144.89A150 150 0 0 1 38.82-144.89", "none", cream, 5);
  board.append(glint);
  motion.frame(1180, (p) => {
    // Integrated speed curve, with acceleration and a long friction tail.
    const angle = (p < 0.18 ? (p * p) / 0.18 : 1 - (1 - p) ** 2 / 0.82) * distance - distance;
    turn(disc, angle);
    const tooth = ((angle + 1095) % 30) / 30;
    const click = Math.max(0, 1 - tooth * 3.8) * clamp((1 - p) * 9);
    pointer.setAttribute("transform", `rotate(${-10 * click} 0 -165)`);
    opacity(glint, Math.sin(Math.PI * phase(p, 0.86, 0.14)));
  });
}

function spinDials(game, groups, tokens, motion) {
  const total = { l_wind: 920, l_orbits: 980, l_zero: 1130, l_gates: 1030, l_month: 960 }[game];
  const faces = groups.map((group, i) => {
    const needle = group.querySelector("[data-angle]");
    const number = wrap(group, group.querySelector("text"));
    const final = Number(needle.dataset.angle);
    const track = arc(group, 52, "#ffe8a2");
    const start = game === "l_zero" && i ? Number(tokens[i - 1]) * 30 : 0;
    // Zero advances by the SAME step on all four dials, including a full revolution.
    const distance =
      game === "l_zero"
        ? (Number(tokens[0]) || 12) * 30
        : game === "l_orbits" && i === 1
          ? final - 720
          : 360 + final;
    const delay = game === "l_zero" ? i * 235 : i * (game === "l_gates" ? 154 : 96);
    const duration = game === "l_zero" ? 295 : total - (groups.length - 1) * (game === "l_gates" ? 154 : 96);
    const bars = [];
    if (game === "l_gates") {
      for (const side of [-1, 1]) {
        const gate = at();
        for (const x of [5, 14, 23]) {
          const h = Math.sqrt(32 ** 2 - x ** 2);
          gate.append(path(`M${side * x} ${-h}v${2 * h}`, "none", ink, 4));
        }
        group.append(gate);
        bars.push(gate);
      }
    }
    const moon = game === "l_month" ? circle(7, cream, ink, 1, 0, -45) : null;
    if (moon) group.insertBefore(moon, needle);
    return (time) => {
      const t = phase(time, delay, duration);
      const stop = ease(phase(t, 0.63, 0.37));
      const wind = game === "l_wind" ? Math.sin(t * 5 * Math.PI) * (1 - t) * 44 : 0;
      const angle = start + distance * (game === "l_zero" ? ease(t) : coast(t)) + wind;
      turn(needle, angle);
      opacity(needle, phase(time, delay, 65));
      track((Math.abs(angle - start) % 360) / 360, 1 - stop);
      if (bars.length) {
        const unlocked = Number(tokens[i]) === 1;
        for (const [j, bar] of bars.entries()) {
          bar.setAttribute("transform", `translate(${(j ? 1 : -1) * (unlocked ? 30 : 0) * stop} 0)`);
          opacity(bar, (1 - stop) * 0.83);
        }
      }
      if (moon) {
        turn(moon, angle);
        opacity(moon, 1 - stop);
      }
      opacity(number, stop);
      number.setAttribute("transform", `scale(${0.68 + 0.32 * stop})`);
    };
  });
  motion.frame(total, (progress) => {
    for (const face of faces) face(progress * total);
  });
}

// Numerals enter once. No cycling through other possible results.
function numbers(board, game, groups, tokens, motion) {
  const [duration, offsets] = {
    l_ticket: [520, [0, 155, 310]],
    l_sum: [535, [0, 95, 170, 265]],
    l_arch: [555, [0, 245, 95]],
    l_duel: [510, [0, 115, 230, 345]],
    l_numbers: [810, [0]],
    l_lock: [625, [0, 128, 256]],
  }[game];
  const total = duration + Math.max(...offsets);
  const faces = groups.map((group, i) => {
    const value = group.querySelector("text");
    const label = wrap(group, value);
    const plate = wrap(group, ...Array.from(group.children).filter((n) => n !== label));
    group.append(label);
    const side = i < 2 ? -1 : 1;
    const seat = group.transform.baseVal.getItem(0).matrix.e;
    const cap = at();
    cap.append(circle(36, ink, gold, 1.5), emblem(game === "l_numbers" ? "key" : "lock", 1.5));
    if (game === "l_lock" || game === "l_numbers") group.append(cap);
    return (time) => {
      const t = phase(time, offsets[i], duration);
      const show = ease(phase(t, 0.49, 0.39));
      const travel = 1 - coast(t);
      let x = 0,
        y = 0,
        degrees = 0;
      switch (game) {
        case "l_ticket": {
          const bounce =
            t < 0.62 ? (0.62 - t) * (0.62 + t) : t < 0.85 ? (t - 0.62) * (0.85 - t) : (t - 0.85) * (1 - t);
          x = -seat * travel;
          y = -bounce * (t < 0.62 ? 54 : 620);
          degrees = -150 * travel;
          break;
        }
        case "l_sum":
          x = side * 13 * travel;
          y = (i % 2 ? 1 : -1) * 21 * travel;
          degrees = side * 65 * travel;
          break;
        case "l_arch":
          y = 24 * travel;
          degrees = (i - 1) * 35 * travel;
          break;
        case "l_duel":
          y = (tokens[i].startsWith("−") ? -1 : 1) * 15 * Math.sin(t * 2 * Math.PI) * (1 - t);
          degrees = (tokens[i].startsWith("−") ? -1 : 1) * 140 * travel;
          break;
        case "l_lock":
        case "l_numbers": {
          degrees = (i % 2 ? -1 : 1) * 360 * travel;
          const open = ease(phase(t, 0.35, 0.48));
          cap.setAttribute("transform", `rotate(${-degrees * 0.8}) scale(${1 - open})`);
          opacity(cap, 1 - open);
          break;
        }
      }
      plate.setAttribute("transform", `translate(${x} ${y}) rotate(${degrees})`);
      const scale = game === "l_lock" ? `1 ${show}` : 0.75 + show * 0.25;
      label.setAttribute("transform", `translate(${x} ${y}) scale(${scale})`);
      opacity(label, show);
      if (game === "l_ticket" || game === "l_arch") opacity(plate, phase(t, 0, 0.18));
    };
  });
  const bridge = path("M-127 -56 Q-64 -105 0 -56 Q64 -105 127 -56", "none", gold, 3);
  if (game === "l_arch") {
    bridge.setAttribute("pathLength", "1");
    board.insertBefore(bridge, groups[0]);
  }
  motion.frame(total, (p) => {
    for (const face of faces) face(total * p);
    if (game === "l_arch") {
      bridge.setAttribute("stroke-dasharray", `${phase(p, 0.33, 0.5)} 1`);
      opacity(bridge, 1 - phase(p, 0.82, 0.18));
    }
  });
}

// A row of mechanical shutters travels over a static, clipped result.
// The passing bands are decorative foils, never additional game symbols.
function reels(board, groups, motion) {
  const wheels = groups.map((group, i) => {
    const mask = svg("clipPath", { id: `reel-window-${i}` });
    mask.append(rect(90, 107, 4, ink));
    board.querySelector("defs").append(mask);
    const window = at();
    window.setAttribute("clip-path", `url(#reel-window-${i})`);
    const mark = group.lastElementChild;
    const strip = at();
    for (let j = -4; j <= 4; j++) {
      strip.append(rect(90, 25, 1, j % 2 ? "#e9c88e" : cream, "none", 0, j * 28));
      strip.append(rect(41, 3, 1, j % 2 ? "#9c5244" : "#6b6057", "none", 0, j * 28));
    }
    const face = at();
    face.append(mark);
    window.append(strip, face);
    group.append(window);
    return (time) => {
      const t = phase(time, 0, 585 + i * 182);
      const land = ease(phase(t, 0.63, 0.37));
      const offset = (230 * coast(t)) % 56;
      strip.setAttribute("transform", `translate(0 ${offset + land * 58})`);
      opacity(strip, 1 - land);
      face.setAttribute("transform", `translate(0 ${-101 * (1 - land) + Math.sin(land * Math.PI) * 15})`);
    };
  });
  motion.frame(950, (t) => {
    for (const wheel of wheels) wheel(t * 950);
  });
}

function symbols(board, game, groups, tokens, motion) {
  const [duration, offsets] = {
    l_mirror: [520, [0, 125, 252, 125, 0]],
    l_pulse: [380, [0, 105, 210, 315, 420]],
    l_stars: [525, [0, 146, 292]],
    l_shuffle: [810, [0, 0, 0, 0]],
    l_beacon: [370, [0, 136, 272, 408, 544]],
  }[game];
  const total = duration + Math.max(...offsets);
  const beam = path("M-94-57H0V57H-94L-58 0Z", "#ffdf93");
  if (game === "l_beacon") board.append(beam);
  const trail = at();
  const row = groups.map((group, i) => {
    const mark = group.lastElementChild;
    const plate = wrap(group, ...group.children);
    const face = wrap(plate, mark);
    const seat = group.transform.baseVal.getItem(0).matrix.e;
    const side = Math.sign(seat);
    const shape = "○△□◇".indexOf(tokens[i]);
    const points = path(
      "M0-38V-30M0 38V30M-38 0H-30M38 0H30M-27-27L-21-21M27 27L21 21M-27 27L-21 21M27-27L21-21",
      "none",
      gold,
      2,
    );
    if (game === "l_stars" || (game === "l_beacon" && tokens[i] === "✦")) plate.append(points);
    if (game === "l_pulse") {
      const y = tokens[i] === "+" ? -67 : 67;
      const line = path(`M${seat - 54} ${y}h108`, "none", gold, 3);
      trail.append(line);
    }
    return (time) => {
      const t = phase(time, offsets[i], duration);
      const arrival = ease(phase(t, 0.14, 0.78));
      const rise = Math.sin(Math.PI * t);
      opacity(face, arrival);
      switch (game) {
        case "l_mirror":
          plate.setAttribute("transform", `scale(${1 - 0.965 * rise} 1) rotate(${side * rise * 12})`);
          opacity(face, phase(t, 0.5, 0.15));
          break;
        case "l_pulse":
          face.setAttribute("transform", `translate(0 ${(tokens[i] === "+" ? -1 : 1) * 27 * (1 - arrival)})`);
          opacity(trail.children[i], rise);
          break;
        case "l_stars":
          face.setAttribute("transform", `rotate(${(1 - arrival) * 150}) scale(${0.34 + 0.66 * arrival})`);
          opacity(points, rise);
          break;
        case "l_shuffle": {
          // Fly from the symbol's original place to its position in this permutation.
          const from = shape - i;
          const height = (i % 2 ? 1 : -1) * rise * 33;
          plate.setAttribute(
            "transform",
            `translate(${from * 127 * (1 - arrival)} ${height}) scale(${1 - rise * 0.4})`,
          );
          opacity(face, phase(t, 0, 0.14));
          break;
        }
        case "l_beacon":
          opacity(points, Math.sin(Math.PI * arrival));
          face.setAttribute("transform", `scale(${0.5 + 0.5 * arrival})`);
          break;
      }
    };
  });
  if (game === "l_pulse") board.append(trail);
  motion.frame(total, (progress) => {
    if (game === "l_beacon") {
      beam.setAttribute("transform", `translate(${-320 + progress * 735} 0)`);
      opacity(beam, 0.22 * Math.sin(Math.PI * progress));
    }
    for (const pose of row) pose(progress * total);
  });
}

function scene(board, game, round, previous, motion) {
  const groups = Array.from(board.querySelectorAll("[data-value]"));
  const tokens = groups.map((node) => node.dataset.value);
  if (game === "wheel") spinWheel(board, groups[0], previous, motion);
  else if (game === "reels") reels(board, groups, motion);
  else if (board.dataset.kind === "cards") dealCards(game, groups, tokens, motion);
  else if (board.dataset.kind === "dice")
    rollDice(board, game, groups, game === "dice" ? round.result : tokens, motion);
  else if (board.querySelector("[data-angle]")) spinDials(game, groups, tokens, motion);
  else if (board.dataset.kind === "symbol") symbols(board, game, groups, tokens, motion);
  else numbers(board, game, groups, tokens, motion);
}

// The settled SVG is never mutated. Swapping back its original nodes gives the
// same final frame on natural completion, skip, visibility change or render error.
export function animateRound(board, game, round, speed, complete, previous) {
  let request,
    done = false;
  const original = Array.from(board.children);
  function finish() {
    if (done) return;
    done = true;
    cancelAnimationFrame(request);
    board.replaceChildren(...original);
    board.removeAttribute("data-motion");
    complete();
  }
  const motion = {
    frame(duration, render) {
      const start = performance.now();
      function update(now) {
        if (done) return;
        const t = clamp(((now - start) * speed) / duration);
        if (!board.isConnected || t === 1) return finish();
        try {
          render(t);
          request = requestAnimationFrame(update);
        } catch (error) {
          finish();
          console.error("Feltwing frame", error);
        }
      }
      update(start);
    },
  };
  try {
    board.dataset.motion = game;
    board.replaceChildren(...original.map((n) => n.cloneNode(true)));
    scene(board, game, round, previous, motion);
  } catch (error) {
    finish();
    console.error("Feltwing motion", error);
  }
  return finish;
}
