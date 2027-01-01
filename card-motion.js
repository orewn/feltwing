import { at, card, rect } from "./art.js?v=d74feca1485fc168";

// Time to spread, time to turn and reveal offsets by seat, in milliseconds.
const handCues = {
  cards: [145, 505, [0]],
  a_duel: [180, 420, [0, 65]],
  a_bridge: [210, 405, [0, 210, 0]],
  a_court: [230, 480, [0, 0]],
  a_mirror: [185, 420, [165, 0, 0, 165]],
  a_queen: [300, 350, [0, 34, 68, 102, 136]],
  a_aces: [155, 400, [0, 123, 246]],
  a_eleven: [195, 465, [0, 85]],
  a_cipher: [150, 360, [0, 135, 302]],
};

export function dealCards(game, groups, tokens, motion) {
  const [spread, duration, delays] = handCues[game];
  const end = spread + duration + Math.max(...delays);
  const total = end + (game === "a_queen" ? 160 : 56);
  const shortEdge = game === "a_cipher" || game === "a_eleven";
  const clamp = (v) => Math.min(1, Math.max(0, v));
  const hand = groups.map((group, i) => {
    const nodes = Array.from(group.childNodes);
    const [shadow, ...print] = nodes;
    const front = at(),
      back = at(),
      sheet = at(),
      cast = at();
    const shade = rect(118, 174, 8, "#231d18");
    const seat = group.transform.baseVal.getItem(0).matrix.e;
    const side = Math.sign(seat) || 1;
    const royal = game === "a_queen" && /^[QK]/.test(tokens[i]);
    card(back, game);
    // Cast a single shadow for both sides of the paper.
    back.firstElementChild.remove();
    front.append(...print);
    cast.append(shadow);
    sheet.append(back, shade);
    group.replaceChildren(cast, sheet);

    return (time) => {
      const local = time - delays[i];
      const deal = clamp(local / spread);
      const slide = (1 - deal) ** 3;
      const arc = Math.sin(Math.PI * deal);
      const turn = clamp((local - spread) / duration);
      const angle = Math.PI * turn * turn * (3 - 2 * turn);
      const lift = Math.sin(angle);
      const accent = royal ? Math.sin(Math.PI * clamp((time - end) / 160)) : 0;
      let x = 0,
        y = -6 * arc,
        yaw = 0;
      switch (game) {
        case "cards":
          x = -26 * slide;
          yaw = -9 * slide;
          break;
        case "a_duel":
          x = -side * 33 * slide;
          yaw = side * 9 * slide;
          break;
        case "a_bridge":
          x = -seat * slide;
          y -= (i === 1 ? 12 : 3) * arc;
          break;
        case "a_court":
          x = -seat * slide;
          yaw = side * 12 * arc;
          break;
        case "a_mirror":
          x = -side * 43 * slide;
          y += (i === 0 || i === 3 ? 10 : -10) * slide;
          break;
        case "a_queen":
          // Two packets cross before the five diamonds spread into place.
          x = -seat * slide + (i % 2 ? 1 : -1) * 48 * Math.sin(deal * 2 * Math.PI) * (1 - deal);
          yaw = (i % 2 ? 7 : -7) * arc;
          y -= 10 * accent;
          break;
        case "a_aces":
          x = -seat * slide;
          yaw = -10 * slide;
          break;
        case "a_eleven":
          x = -seat * slide * 0.6;
          y += side * 11 * slide;
          break;
        case "a_cipher":
          y -= 16 * slide;
          break;
      }

      // Orthographic rotation about the long or short edge. Switch printed
      // sides at 90 degrees. The minimum projection is the paper's edge.
      const wide = Math.max(0.018, Math.abs(Math.cos(angle)));
      const tilt = 0.115 * lift;
      // The shear must pass continuously through zero as the printed side changes.
      const skew = -Math.sin(tilt) * lift * side * Math.cos(angle);
      const axis = Math.cos(tilt);
      const project = shortEdge
        ? `matrix(${axis} 0 ${skew} ${wide} 0 0)`
        : `matrix(${wide} ${skew} 0 ${axis} 0 0)`;
      const height = 5 * arc + 9 * lift + 3 * accent;
      const rotate = `rotate(${yaw + side * 3 * lift})`;
      sheet.setAttribute("transform", `translate(${x} ${y - height}) ${rotate} ${project}`);
      cast.setAttribute("transform", `translate(${x + height} ${y + height}) ${rotate} ${project}`);
      cast.setAttribute("opacity", 1 - height * 0.05);
      const face = turn < 0.5 ? back : front;
      if (sheet.firstChild !== face) sheet.firstChild.replaceWith(face);
      shade.setAttribute("opacity", lift * 0.25);
    };
  });
  motion.frame(total, (progress) => {
    for (const pose of hand) pose(progress * total);
  });
}
