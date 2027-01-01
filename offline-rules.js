import { catalog, rows, stakes, tokens } from "./offline-data.js?v=faf96af5c7c752bc";

export { catalog, stakes };

export function draw(size) {
  // Accept whole groups of size values, discarding the short group at the end.
  const range = 2 ** 32;
  const cutoff = range - (range % size);
  const word = new Uint32Array(1);
  do {
    crypto.getRandomValues(word);
  } while (word[0] >= cutoff);
  return word[0] % size;
}

export function calculate(game, choice, stake, index) {
  const { choices } = catalog[game];
  const row = rows[game][index];
  return {
    result: row.slice(choices.length).map((token) => tokens[token]),
    payout: stake * row[choices.indexOf(choice)],
  };
}
