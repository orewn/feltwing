import { at, die, circle, cream, ink, ivory, path, pipLayout, ruby, svg } from "./art.js?v=2a03c4553a3a85d4";

// A die moves as a rigid cube. Orient the die from its confirmed top face;
// opposite faces sum to seven and the handedness never changes.
export function rollDice(board, game, groups, tokens, motion) {
  // Release offsets and flight in ms, forward and sideways turns, lateral drift.
  const [launch, flight, pitch, yaw, drift] = {
    dice: [[0, 64], 725, 1.08, 0.68, 15],
    a_gap: [[0, 0], 680, 0.73, 1.06, -8],
    a_product: [[0, 120], 705, 0.86, -0.85, 19],
    a_total: [[0, 108, 0], 720, 1.12, 0.44, 6],
    a_run: [[0, 110, 220], 665, 0.92, 0.53, 3],
    a_average: [[80, 0, 80], 770, 0.67, -0.91, 8],
    a_parity: [[0, 90, 0, 90], 735, 1.17, -0.49, 4],
    a_peaks: [[80, 0], 750, 1.23, 0.35, 10],
    a_relay: [[0, 0, 125, 125, 260], 655, 0.78, 0.88, 5],
  }[game];
  const duration = Math.max(...launch) + flight;
  const layer = svg("g", { class: "dice-roll", "aria-hidden": "true" });
  board.append(layer);
  const dice = groups.map((group, i) => {
    const number = game === "dice" ? tokens[i] : tokens[i].codePointAt(0) - 0x267f;
    const right = [0, 2, 6, 2, 2, 1, 5][number];
    const bottom = [0, 3, 3, 6, 1, 3, 3][number];
    const body = svg("g", { transform: group.getAttribute("transform") });
    const shadow = svg("ellipse", { rx: 52, ry: 18, cy: 42, fill: "#021718" });
    const cube = at();
    const back = at();
    die(back, game, undefined, i);
    const red = i % 2 === 0;
    body.append(shadow, cube, back);
    layer.append(body);
    const sides = [right, bottom, number, 7 - right, 7 - bottom, 7 - number].map((face) => {
      const panel = at();
      const edge = path("", "none", red ? "#84182e" : "#ba925a", 6);
      const bevel = path("", red ? ruby : ivory, red ? "#ef8876" : "#fff5d0", 1.8);
      const shade = path("", "#130f19");
      const marks = pipLayout[face].map(([x, y]) => {
        const pip = circle(9, red ? cream : ink, red ? "#832037" : "#c3a273", 1.5);
        panel.append(pip);
        return { pip, u: x / 50, v: y / 50 };
      });
      panel.prepend(edge, bevel);
      panel.append(shade);
      cube.append(panel);
      return { panel, edge, bevel, shade, marks };
    });
    return { group, shadow, cube, sides, back };
  });

  motion.frame(duration, (progress) => {
    for (const [i, { group, shadow, cube, sides, back }] of dice.entries()) {
      const elapsed = Math.min(1, Math.max(0, (progress * duration - launch[i]) / flight));
      // Stop the projected face before blending into the engraved artwork.
      // Keep one surface opaque during the transfer so the felt never shows through.
      const t = Math.min(1, elapsed / 0.93);
      const fade = Math.min(1, elapsed * 24, (1 - elapsed) / 0.07);
      back.setAttribute("opacity", Math.max(0, 1 - elapsed * 24));
      group.setAttribute("opacity", Math.max(0, Math.min(1, (elapsed - 0.9) / 0.03)));
      cube.setAttribute("opacity", fade);
      if (!fade) {
        shadow.setAttribute("opacity", 0);
        continue;
      }
      const remaining = (1 - t) ** 2;
      const direction = i % 2 === 0 ? -1 : 1;
      // Ballistic arcs between the throw, two low rebounds and rest.
      const bounce = t < 0.57 ? t * (0.57 - t) : t < 0.83 ? (t - 0.57) * (0.83 - t) : (t - 0.83) * (1 - t);
      const lift = bounce * (game === "a_run" ? 155 : 236);
      const dx = drift * direction * remaining;
      const dy = (game === "a_peaks" ? 13 * direction : 7) * remaining - lift;
      const spin = 2 * Math.PI * remaining;
      const ax = spin * pitch + bounce * 1.35;
      const ay = spin * yaw * direction;
      const az = spin * direction * 0.15;
      const cx = Math.cos(ax),
        sx = Math.sin(ax);
      const cy = Math.cos(ay),
        sy = Math.sin(ay);
      const cz = Math.cos(az),
        sz = Math.sin(az);
      const axes = [
        [cz * cy, sz * cy, -sy],
        [cz * sy * sx - sz * cx, sz * sy * sx + cz * cx, cy * sx],
        [cz * sy * cx + sz * sx, sz * sy * cx - cz * sx, cy * cx],
      ];
      const radius = 32 + 18 * t ** 4 * (5 - 4 * t);
      const lens = 490;
      cube.setAttribute("transform", `translate(${dx} ${dy})`);
      shadow.setAttribute("opacity", 0.46 * fade * (1 - lift / 27));
      shadow.setAttribute("rx", radius + lift / 2);
      for (const [k, { panel, edge, bevel, shade, marks }] of sides.entries()) {
        const axis = k % 3;
        const sign = k < 3 ? 1 : -1;
        const normal = axes[axis];
        const nz = sign * normal[2];
        if (nz <= radius / (lens + radius)) {
          panel.setAttribute("display", "none");
          continue;
        }
        panel.removeAttribute("display");
        const horizontal = axes[(axis + 1) % 3];
        const vertical = axes[(axis + 2) % 3];
        function project(u, v) {
          const z = nz + horizontal[2] * u + vertical[2] * v;
          const s = (lens * radius) / (lens + (1 - z) * radius);
          return [0, 1].map((a) => s * (sign * normal[a] + horizontal[a] * u + vertical[a] * v));
        }
        const corners = [project(-1, -1), project(1, -1), project(1, 1), project(-1, 1)];
        // Round the projected edges rather than rounding an axis-aligned box.
        const inset = (a, b) => [a[0] * 0.85 + b[0] * 0.15, a[1] * 0.85 + b[1] * 0.15];
        const outline = `${corners
          .map((a, j) => {
            const start = inset(a, corners[(j + 3) % 4]);
            const end = inset(a, corners[(j + 1) % 4]);
            return `${j ? "L" : "M"}${start}Q${a} ${end}`;
          })
          .join("")}Z`;
        edge.setAttribute("d", outline);
        bevel.setAttribute("d", outline);
        shade.setAttribute("d", outline);
        shade.setAttribute("opacity", 0.37 * (1 - nz) + 0.09 * (1 + sign * normal[1]));
        for (const { pip, u, v } of marks) {
          const [x, y] = project(u, v);
          const [ux, uy] = project(u + 0.02, v);
          const [vx, vy] = project(u, v + 0.02);
          pip.setAttribute("transform", `matrix(${ux - x} ${uy - y} ${vx - x} ${vy - y} ${x} ${y})`);
        }
      }
    }
  });
}
