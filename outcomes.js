// Counts are presentation data only. test/preview.test.mjs compares each row with settlement.
const baseHits = { cards: [13, 13, 13, 13], dice: [18, 18, 6, 6], wheel: [6, 4, 2] };

// Strip only an exact copy of the odds already rendered in the preview table.
// Keep the full text for the first-round confirmation and unfamiliar providers.
export function instructions(text, options, lang) {
  if (!options) return text;
  const endings =
    lang === "ru"
      ? [(o) => `${o.label} — 1/${o.mult}, ×${o.mult}.`, (o) => `${o.label} — 1 из ${o.mult}, ×${o.mult}.`]
      : [(o) => `${o.label} 1/${o.mult} (×${o.mult})`, (o) => `${o.label} — 1/${o.mult}, ×${o.mult}`];
  for (const format of endings) {
    const suffix = options.map(format).join(lang === "ru" ? " " : " · ");
    if (suffix && text.endsWith(suffix) && text.length > suffix.length)
      return text.slice(0, -suffix.length).trimEnd();
  }
  return text;
}
function row(id, hits, size, mult) {
  let d = hits,
    b = size;
  while (b) [d, b] = [b, d % b];
  return { id, numerator: hits / d, denominator: size / d, mult };
}
export function outcomes(game, spec) {
  if (game === "reels") return [row("triple", 4, 64, 7), row("pair", 36, 64, 1), row("distinct", 24, 64, 0)];
  return spec.choices.map((id, index) =>
    row(id, spec.options?.[index].wins ?? baseHits[game][index], spec.size, spec.mult[index]),
  );
}
