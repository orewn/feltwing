import { calculate, catalog, draw, stakes } from "./offline-rules.js?v=67d11b7c0b80bb78";

const fields = {
  start: [],
  state: [],
  accept: ["adult"],
  packs: [],
  spin: ["pack", "request", "adult", "index"],
  play: ["request", "game", "choice", "stake"],
  pause: ["minutes"],
  limit: ["cap"],
  history: ["before"],
  day: ["day"],
};
const packSizes = { amber: 5, tide: 3 };
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

class Rejection extends Error {}

function validate(method, body) {
  if (typeof method !== "string" || !Object.hasOwn(fields, method)) throw new Rejection("missing");
  const keys = fields[method];
  if (
    !body ||
    Array.isArray(body) ||
    typeof body !== "object" ||
    Object.keys(body).length !== keys.length ||
    keys.some((key) => !Object.hasOwn(body, key))
  )
    throw new Rejection("invalid");
  const { request, game, choice, stake, adult, before, minutes, cap, pack, index } = body;
  if (
    ((method === "play" || method === "spin") && (typeof request !== "string" || !uuid.test(request))) ||
    (method === "spin" &&
      (typeof pack !== "string" ||
        !Object.hasOwn(packSizes, pack) ||
        !Number.isInteger(index) ||
        index < 1 ||
        index > packSizes[pack])) ||
    (method === "play" &&
      (typeof game !== "string" ||
        !Object.hasOwn(catalog, game) ||
        !catalog[game].choices.includes(choice) ||
        !stakes.includes(stake))) ||
    (method === "accept" && adult !== true) ||
    (method === "history" && (!Number.isSafeInteger(before) || before < 0)) ||
    (method === "pause" && ![15, 60, 1440].includes(minutes)) ||
    (method === "limit" && (!Number.isInteger(cap) || cap < 5 || cap > 5000 || cap % 5))
  )
    throw new Rejection("invalid");
  if (method === "spin" && adult !== true) throw new Rejection("adult");
  return { request, game, choice, stake, before, minutes, cap, day: body.day, pack, index };
}

function read(operation) {
  return new Promise((resolve, reject) => {
    operation.onsuccess = () => resolve(operation.result);
    operation.onerror = () => reject(operation.error);
  });
}

function open() {
  const operation = indexedDB.open("feltwing.pages.guest", 1);
  operation.onupgradeneeded = () => {
    const db = operation.result;
    db.createObjectStore("profile");
    const rounds = db.createObjectStore("rounds", { keyPath: "id", autoIncrement: true });
    rounds.createIndex("request", "request", { unique: true });
    rounds.createIndex("created", "created");
  };
  return read(operation);
}

function history(rounds, before = 0) {
  return new Promise((resolve, reject) => {
    const page = [];
    const query = rounds.openCursor(before ? IDBKeyRange.upperBound(before, true) : null, "prev");
    query.onerror = () => reject(query.error);
    query.onsuccess = () => {
      const cursor = query.result;
      if (cursor) page.push(cursor.value);
      if (cursor && page.length < 20) cursor.continue();
      else resolve(page);
    };
  });
}

async function spentToday(rounds, now) {
  const day = IDBKeyRange.lowerBound(now - (now % 86400000));
  const today = await read(rounds.index("created").getAll(day));
  return today.reduce((sum, row) => sum + row.stake, 0);
}

async function packHistory(profile, guest, ledger, method, data, now) {
  // Keep free spins out of both the guest state and the credit ledger.
  const key = ["packs", guest.started];
  const rounds = (await read(profile.get(key))) ?? [];
  if (method === "packs") return { rounds };
  const { pack, request, index } = data;
  const previous = rounds.find((row) => row.request === request);
  if (previous) {
    if (previous.pack !== pack || previous.index !== index) throw new Rejection("conflict");
    return { rounds };
  }
  if (index !== rounds.filter((row) => row.pack === pack).length + 1) throw new Rejection("conflict");
  if (guest.paused > now) throw new Rejection("paused");
  if ((await spentToday(ledger, now)) >= guest.cap) throw new Rejection("limit");
  const outcome = draw(125);
  const symbols = [Math.floor(outcome / 25), Math.floor(outcome / 5) % 5, outcome % 5];
  const distinct = new Set(symbols).size;
  const stars = distinct === 1 ? 10 : distinct === 2 ? 2 : 0;
  rounds.push({ pack, index, request, symbols, stars, at: now });
  await read(profile.put(rounds, key));
  return { rounds };
}

async function apply(tx, method, data) {
  const profile = tx.objectStore("profile");
  const rounds = tx.objectStore("rounds");
  let guest = await read(profile.get("guest"));
  // Read time after acquiring the transaction lock, including queued requests.
  const now = Date.now();
  if (!guest) {
    if (method !== "start") throw new Rejection("unauthorized");
    guest = { started: now, accepted: 0, cap: 5000, paused: 0, balance: 1000 };
    profile.add(guest, "guest");
  }
  if (method === "history") return { rounds: await history(rounds, data.before) };
  if (method === "day") {
    const start = data.day;
    if (!Number.isSafeInteger(start) || start < 0 || start % 86400000 || start > now)
      throw new Rejection("invalid");
    const range = IDBKeyRange.bound(start, start + 86400000, false, true);
    const rows = await read(rounds.index("created").getAll(range,1001));
    if (rows.length > 1000) throw new Rejection("unavailable");
    return {rounds:rows.reverse().map(({request,...row}) => row), now};
  }
  if (method === "accept") guest.accepted = 1;
  if (method === "pause") guest.paused = Math.max(guest.paused, now + data.minutes * 60000);
  if (method === "limit") {
    if (data.cap > guest.cap) throw new Rejection("limit");
    guest.cap = data.cap;
  }

  if (method === "packs" || method === "spin")
    return packHistory(profile, guest, rounds, method, data, now);
  let spent = await spentToday(rounds, now);
  let changed = ["accept", "limit", "pause"].includes(method);
  let round;
  if (method === "play") {
    const { request, game, choice, stake } = data;
    round = await read(rounds.index("request").get(request));
    if (round) {
      if (round.game !== game || round.choice !== choice || round.stake !== stake)
        throw new Rejection("conflict");
    } else {
      if (!guest.accepted) throw new Rejection("adult");
      if (guest.paused > now) throw new Rejection("paused");
      if (spent + stake > guest.cap) throw new Rejection("limit");
      if (guest.balance < stake) throw new Rejection("balance");
      const { size, version } = catalog[game];
      const outcome = draw(size);
      const { result, payout } = calculate(game, choice, stake, outcome);
      round = { request, game, version, choice, stake, outcome, result, payout, created: now };
      round.id = await read(rounds.add(round));
      guest.balance += payout - stake;
      spent += stake;
      changed = true;
    }
  }
  if (changed) profile.put(guest, "guest");
  const recent = await history(rounds);
  const state = { role: "guest", name: null, csrf: "", now, ...guest, spent, recent };
  return round ? { ...state, round } : { ...state, catalog: structuredClone(catalog), stakes: [...stakes] };
}

export async function offlinePost(method, body = {}) {
  let db;
  try {
    const data = validate(method, body);
    db = await open();
    const mode = ["history", "state", "day", "packs"].includes(method) ? "readonly" : "readwrite";
    const tx = db.transaction(["profile", "rounds"], mode);
    const committed = new Promise((resolve) => {
      tx.oncomplete = () => resolve(true);
      tx.onabort = () => resolve(false);
    });
    let response;
    try {
      response = await apply(tx, method, data);
    } catch (error) {
      // A request error may already have aborted this transaction.
      try {
        tx.abort();
      } catch {
        /* already inactive */
      }
      await committed;
      throw error;
    }
    if (!(await committed)) throw new Rejection("unavailable");
    return response;
  } catch (error) {
    throw new Error(error instanceof Rejection ? error.message : "unavailable");
  } finally {
    db?.close();
  }
}
