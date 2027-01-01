// Per-pack limits are enforced again by the selected demo engine.
import { el } from "./art.js?v=d74feca1485fc168";

const limits = { amber: 5, tide: 3 };
const words = {
  ru: ["Акции", "Золотой феникс", "Лунная жемчужина", "5 фриспинов", "3 фриспина",
    "Демо · 21+", "Условия", "Осталось", "Серия завершена", "Вращать", "Пропустить", "Звёзды", "История", "Мне есть 21 год", "Все акции",
    "Каждая серия доступна один раз в этом профиле. Без срока действия, покупок и списания кредитов. Звёзды — только счёт в демо Feltwing. Их нельзя обменять или перенести в игры студий.",
    "Пять равновероятных символов. Три одинаковых дают 10 звёзд, ровно два — 2, все разные — 0.",
    "Пока нет вращений", "Вращение", "Сверить историю", "Результат не подтверждён. Сверьте историю перед следующим вращением.", "Акции временно недоступны.", "Вращение недоступно из-за паузы или лимита.", "История обновлена в другой вкладке.", "Без списания кредитов", "Открыть", "Без совпадений", "Пара", "Три одинаковых", "Загрузка…",
    "Звезда,Кристалл,Сердце,Луна,Солнце"],
  en: ["Offers","Golden Phoenix","Moon Pearl","5 free spins","3 free spins","Demo · 21+","Terms","Remaining","Series complete","Spin","Skip","Stars","History","I’m 21 or older","All offers",
    "Each series is available once per profile. No expiry, purchases or credit deductions. Stars only track your Feltwing demo score. They cannot be exchanged or used at studios.",
    "Five equally likely symbols. Three alike earn 10 stars, exactly two earn 2 and three different symbols earn 0.",
    "No spins yet","Spin","Check history","Result unconfirmed. Check your history before spinning again.","Offers are temporarily unavailable.","A break or limit is active.","History updated in another tab.","No credits deducted","Open","No match","Pair","Three of a kind","Loading…","Star,Crystal,Heart,Moon,Sun"],
  de: ["Aktionen","Goldener Phönix","Mondperle","5 Freispiele","3 Freispiele","Demo · 21+","Bedingungen","Übrig","Serie beendet","Drehen","Überspringen","Sterne","Verlauf","Ich bin mindestens 21 Jahre alt","Alle Aktionen",
    "Jede Serie gilt einmal pro Profil. Kein Ablauf, keine Käufe, kein Guthabenabzug. Sterne zählen nur in der Feltwing-Demo und sind weder tauschbar noch bei Studios einsetzbar.",
    "Fünf gleich wahrscheinliche Symbole. Drei gleiche bringen 10 Sterne, genau zwei bringen 2, drei verschiedene 0.",
    "Noch keine Drehungen","Drehung","Verlauf prüfen","Ergebnis unbestätigt. Bitte zuerst den Verlauf prüfen.","Aktionen derzeit nicht verfügbar.","Pause oder Limit aktiv.","Verlauf in einem anderen Tab aktualisiert.","Ohne Guthabenabzug","Öffnen","Kein Treffer","Paar","Drilling","Laden…","Stern,Kristall,Herz,Mond,Sonne"],
  es: ["Promos","Fénix dorado","Perla lunar","5 giros gratis","3 giros gratis","Demo · 21+","Condiciones","Restantes","Serie completa","Girar","Omitir","Estrellas","Historial","Tengo 21 años o más","Promociones",
    "Una serie de cada tipo por perfil. Sin caducidad, compras ni coste en créditos. Las estrellas solo puntúan en la demo de Feltwing. No son canjeables ni se usan en los estudios.",
    "Cinco símbolos equiprobables. Tres iguales suman 10 estrellas, exactamente dos dan 2 y tres distintos dan 0.",
    "Sin giros aún","Giro","Ver historial","Resultado sin confirmar. Revisa el historial antes de volver a girar.","Promociones no disponibles.","Hay una pausa o un límite activo.","Historial actualizado en otra pestaña.","Sin gastar créditos","Abrir","Sin coincidencias","Pareja","Trío","Cargando…","Estrella,Cristal,Corazón,Luna,Sol"],
  fr: ["Offres","Phénix doré","Perle de lune","5 tours gratuits","3 tours gratuits","Démo · 21+","Conditions","Restants","Série terminée","Tourner","Passer","Étoiles","Historique","J’ai au moins 21 ans","Toutes les offres",
    "Chaque série est disponible une fois par profil. Sans expiration, achat ou débit de crédits. Les étoiles servent de score dans la démo Feltwing. Aucun échange ni transfert vers les studios.",
    "Cinq symboles équiprobables. Trois identiques rapportent 10 étoiles, deux exactement en rapportent 2 et trois différents 0.",
    "Aucun tour","Tour","Vérifier l’historique","Résultat non confirmé. Consultez l’historique avant de rejouer.","Offres indisponibles.","Pause ou limite active.","Historique actualisé dans un autre onglet.","Sans dépenser de crédits","Ouvrir","Aucun symbole identique","Paire","Brelan","Chargement…","Étoile,Cristal,Cœur,Lune,Soleil"],
  pt: ["Ofertas","Fênix dourada","Pérola lunar","5 giros grátis","3 giros grátis","Demo · 21+","Condições","Restantes","Série concluída","Girar","Pular","Estrelas","Histórico","Tenho 21 anos ou mais","Todas as ofertas",
    "Uma série de cada tipo por perfil. Sem prazo, compras ou débito de créditos. As estrelas só marcam pontos na demo Feltwing. Não podem ser trocadas nem usadas nos estúdios.",
    "Cinco símbolos com chances iguais. Três iguais dão 10 estrelas, exatamente dois dão 2 e três diferentes dão 0.",
    "Nenhum giro","Giro","Ver histórico","Resultado não confirmado. Confira o histórico antes de girar.","Ofertas temporariamente indisponíveis.","Pausa ou limite ativo.","Histórico atualizado em outra aba.","Sem gastar créditos","Abrir","Sem combinação","Par","Trinca","Carregando…","Estrela,Cristal,Coração,Lua,Sol"],
  it: ["Promo","Fenice dorata","Perla lunare","5 giri gratis","3 giri gratis","Demo · 21+","Condizioni","Rimasti","Serie conclusa","Gira","Salta","Stelle","Cronologia","Ho almeno 21 anni","Tutte le promo",
    "Ogni serie si può usare una volta per profilo. Senza scadenza, acquisti o addebiti di crediti. Le stelle contano solo nella demo Feltwing. Non sono convertibili né utilizzabili presso gli studi.",
    "Cinque simboli equiprobabili. Tre uguali danno 10 stelle, esattamente due ne danno 2 e tre diversi 0.",
    "Nessun giro","Giro","Verifica cronologia","Esito non confermato. Controlla la cronologia prima di girare.","Promo non disponibili.","Pausa o limite attivo.","Cronologia aggiornata in un’altra scheda.","Senza spendere crediti","Apri","Nessuna combinazione","Coppia","Tris","Caricamento…","Stella,Cristallo,Cuore,Luna,Sole"],
  zh: ["活动","金色凤凰","月光珍珠","5 次免费旋转","3 次免费旋转","演示 · 21+","活动规则","剩余","本组已完成","旋转","跳过动画","星星","历史记录","我已年满 21 岁","全部活动",
    "每个账号每组仅限一次。无有效期，无需购买或扣除积分。星星仅用于 Feltwing 演示计分，不能兑换或用于工作室游戏。",
    "五种符号出现的概率相同。三个相同得 10 颗星，两个相同得 2 颗星，全部不同则为 0。",
    "尚无旋转记录","旋转","查看历史","结果未确认，请先查看历史记录。","活动暂不可用。","暂停或限额生效中。","其他标签页已更新记录。","不扣除积分","打开","无匹配","一对","三个相同","加载中…","星星,水晶,爱心,月亮,太阳"],
};

const shapes = [
  "M32 4 40 22 60 24 45 38 49 59 32 48 15 59 19 38 4 24 24 22Z",
  "M4 23 17 8H47L60 23 32 58Z M4 23H60M17 8 22 23 32 58 42 23 47 8M22 23 32 8 42 23",
  "M32 56C26 50 5 37 5 22 5 5 23 3 32 17 41 3 59 5 59 22 59 37 38 50 32 56Z",
  "M44 6A27 27 0 1 0 58 44A24 24 0 0 1 44 6ZM47 17 50 24 57 27 50 30 47 37 44 30 37 27 44 24Z",
  "M32 2 39 15 53 11 49 25 62 32 49 39 53 53 39 49 32 62 25 49 11 53 15 39 2 32 15 25 11 11 25 15Z M46 32A14 14 0 1 1 18 32A14 14 0 1 1 46 32Z",
];
function gem(code) {
  const ns = "http://www.w3.org/2000/svg";
  const mark = document.createElementNS(ns, "svg");
  mark.setAttribute("viewBox", "0 0 64 64");
  mark.setAttribute("aria-hidden", "true");
  mark.setAttribute("class", `pack-gem gem-${code}`);
  const path = document.createElementNS(ns, "path");
  path.setAttribute("d", shapes[code]);
  mark.append(path);
  return mark;
}
function button(id, label, onClick) {
  const control = el("button", "", label);
  control.type = "button";
  if (id) control.id = id;
  control.onclick = onClick;
  return control;
}
function section(title, id) {
  const box = el("details");
  box.id = id;
  box.append(el("summary", "", title));
  return box;
}

function verified(reply) {
  const rounds = reply?.rounds;
  const count = { amber: 0, tide: 0 };
  const seen = new Set();
  if (!Array.isArray(rounds) || rounds.length > 8) throw new Error("invalid");
  for (const r of rounds) {
    if (!r || !Object.hasOwn(limits, r.pack) || r.index !== ++count[r.pack] || r.index > limits[r.pack] ||
        !Number.isSafeInteger(r.at) || r.at <= 0 || r.at > 8640000000000000 ||
        typeof r.request !== "string" || seen.has(r.request) ||
        !Array.isArray(r.symbols) || r.symbols.length !== 3 ||
        !r.symbols.every(v => Number.isInteger(v) && v >= 0 && v < shapes.length) ||
        r.stars !== [0, 10, 2, 0][new Set(r.symbols).size]) throw new Error("invalid");
    seen.add(r.request);
  }
  return rounds;
}

// The returned symbols are already committed. Skipping only ends the visual pass.
function animate(reels, symbols) {
  const tracks = reels.map((reel, i) => {
    const strip = el("span", "pack-strip");
    const size = 8 + i * 2;
    for (let j = size; j >= 0; j--) strip.append(gem((symbols[i] + j) % shapes.length));
    reel.replaceChildren(strip);
    return strip.animate([
      { transform: "translateY(0)" },
      { transform: `translateY(-${size * 100 + 7}%)`, offset: .9 },
      { transform: `translateY(-${size * 100}%)` },
    ], { duration: 960 + i * 215, easing: "cubic-bezier(.3,.04,.12,1)", fill: "forwards" });
  });
  // A browser can suspend the animation timeline before firing visibilitychange.
  const deadline = setTimeout(() => {
    for (const track of tracks) track.cancel();
  }, 2100);
  return {
    done: Promise.allSettled(tracks.map(track => track.finished)).finally(() => clearTimeout(deadline)),
    finish() {
      for (const track of tracks) track.finish();
    },
  };
}

export function promotions({ lang, post, show, date, now, blocked, enabled, messages }) {
  const [offers, phoenix, pearl, five, three, demo, rules, left, complete, spinText, skipText, score, history,
    adultText, all, terms, odds, empty, roundLabel, reconcile, unknown, unavailable, stopped, changed, free, open,
    none, pair, triple, loading, symbolText] = words[lang];
  const symbols = symbolText.split(",");
  const names = { amber: phoenix, tide: pearl };
  const sizes = { amber: five, tide: three };
  const modal = document.querySelector("dialog");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const home = document.querySelector("#home-studios");
  const rail = el("section", "pack-rail");
  rail.setAttribute("aria-label", offers);
  const entry = button("nav-offers", offers, () => launch());
  entry.prepend(gem(0));
  entry.setAttribute("aria-haspopup", "dialog");
  const nav = document.querySelector(".studio-nav");
  nav?.append(entry);
  home.prepend(rail);
  let active, owner, acknowledged = false, latest = [];
  const forPack = (data, pack) => data.filter(row => row.pack === pack);
  function card(pack, index, data) {
    const tile = button(index ? "" : `offer-${pack}`, "", () => launch(pack));
    tile.className = `pack-tile pack-${pack}`;
    tile.setAttribute("aria-haspopup", "dialog");
    const remaining = limits[pack] - forPack(data, pack).length;
    const action = el("span", "pack-link", remaining === 0 ? history : index ? open : rules);
    action.append(el("span", "pack-arrow", "↗"));
    action.lastChild.setAttribute("aria-hidden", "true");
    tile.append(el("span", "pack-stamp", demo), el("strong", "", names[pack]),
      el("span", "pack-size", remaining === 0 ? complete : remaining === limits[pack] ? sizes[pack] : `${left} · ${remaining}/${limits[pack]}`), action);
    tile.classList.toggle("is-complete", !remaining);
    return tile;
  }
  function paint(data) {
    // Receipts are append-only per profile. A delayed read can trail a newer spin.
    if (data.length < latest.length) return;
    latest = data;
    for (const pack of Object.keys(limits)) {
      const tile = document.getElementById(`offer-${pack}`);
      const updated = card(pack, false, data);
      if (tile) {
        tile.className = updated.className;
        tile.replaceChildren(...updated.childNodes);
      } else rail.append(updated);
    }
  }
  function stage(pack, data, panel, note) {
    clearTimeout(panel.timer);
    const list = forPack(data, pack);
    const previous = list.at(-1);
    const remaining = limits[pack] - list.length;
    const total = list.reduce((sum, r) => sum + r.stars, 0);
    const head = el("div", "pack-info");
    head.append(el("span", "", `${left} · ${remaining}/${limits[pack]}`), el("strong", "", `${score} · ${total}`));
    const machine = el("div", `pack-stage pack-${pack}`);
    const reels = [0, 1, 2].map(i => {
      const reel = el("span", "pack-reel");
      if (previous) {
        reel.dataset.symbol = String(previous.symbols[i]);
        reel.append(gem(previous.symbols[i]));
      } else reel.append(el("span", "pack-blank", "✦"));
      return reel;
    });
    machine.setAttribute("aria-hidden", "true");
    machine.append(...reels);
    const result = el("div", "pack-result");
    result.setAttribute("role", "status");
    result.tabIndex = -1;
    const win = previous?.stars;
    const outcome = win === 10 ? triple : win === 2 ? pair : none;
    const describe = r => r.symbols.map(code => symbols[code]).join(" · ");
    if (previous) {
      result.textContent = `${outcome} · +${win} ★`;
      result.append(el("span", "pack-sr", describe(previous)));
      if (win) result.classList.add("has-stars");
    } else result.textContent = free;
    const consent = el("label", "pack-consent");
    const adult = el("input");
    adult.id = "pack-adult";
    adult.type = "checkbox";
    adult.checked = acknowledged;
    consent.append(adult, el("span", "", adultText));
    const spin = button("pack-spin", remaining ? spinText : complete, submit);
    spin.className = "primary";
    const skip = button("pack-skip", skipText, () => panel.motion?.finish());
    skip.hidden = true;
    const actions = el("div", "pack-actions");
    actions.append(consent, spin, skip);
    const warning = el("p", "pack-warning", note);
    warning.setAttribute("role", "status");
    const conditions = section(rules, "pack-terms");
    conditions.append(el("p", "", terms));
    const log = section(`${history} · ${list.length}`, "pack-log");
    const records = el("ol");
    records.id = "pack-records";
    for (const row of list.slice().reverse()) {
      const record = el("li");
      const when = el("span", "", `${roundLabel} ${row.index}`);
      when.append(el("small", "", date(row.at)));
      const marks = el("span", "pack-trio");
      marks.append(...row.symbols.map(gem), el("span", "pack-sr", describe(row)));
      record.append(when, marks, el("strong", "", `+${row.stars} ★`));
      records.append(record);
    }
    log.append(records);
    if (!previous) log.append(el("p", "", empty));
    const back = button("pack-back", all, () => launch());
    const body = panel.body;
    body.replaceChildren(head, machine, result, warning, actions, el("p", "pack-fine", odds), conditions, log, back);
    // The server allows four actions in two seconds. A skipped or reduced
    // animation must not let a held key exhaust this quota.
    const wait = Math.min(720, (data.at(-1)?.at ?? 0) + 720 - now());
    const next = performance.now() + wait;
    panel.refresh = () => {
      const paused = blocked();
      warning.textContent = paused && remaining ? stopped : note;
      consent.hidden = !remaining || paused || acknowledged;
      spin.disabled = !remaining || paused || !adult.checked || panel.busy || performance.now() < next;
    };
    if (wait > 0) panel.timer = setTimeout(() => { if (live(panel)) panel.refresh?.(); }, Math.ceil(wait) + 12);
    adult.onchange = panel.refresh;
    panel.refresh();
    async function submit() {
      if (spin.disabled || !adult.checked || panel !== active || panel.busy || blocked() || !enabled()) return;
      panel.busy = true;
      acknowledged = true;
      spin.disabled = adult.disabled = back.disabled = true;
      spin.textContent = loading;
      warning.textContent = "";
      try {
        const request = { pack, request: crypto.randomUUID(), index: list.length + 1, adult: true };
        try { localStorage.setItem(playedKey, "1"); } catch { /* Storage is optional. */ }
        const fresh = verified(await post("spin", request));
        const actual = fresh.find(r => r.request === request.request && r.index === request.index && r.pack === pack);
        if (!actual) throw new Error("invalid");
        if (owner !== panel.owner) return;
        paint(fresh);
        try { localStorage.setItem(playedKey, String(Date.now())); } catch { /* Storage is optional. */ }
        if (!live(panel)) {
          if (active && active !== panel) refresh();
          return;
        }
        if (!reduce.matches && !document.hidden && reels[0].animate) {
          panel.motion = animate(reels, actual.symbols);
          result.textContent = `${roundLabel} ${actual.index}`;
          spin.hidden = true;
          skip.hidden = false;
          skip.focus({ preventScroll: true });
          await panel.motion.done;
          panel.motion = null;
        }
        if (!live(panel)) return;
        panel.busy = false;
        panel.last = fresh.length;
        stage(pack, fresh, panel, "");
        body.querySelector(".pack-result")?.focus({ preventScroll: true });
        if (panel.dirty) refresh();
      } catch (e) {
        if (!live(panel)) return;
        panel.busy = false;
        if (e.message === "conflict") return launch(pack, changed);
        failure(panel, pack, e, true);
      }
    }
  }
  function live(panel) {
    return active === panel && modal.open && panel.body.isConnected && enabled();
  }
  function failure(panel, pack, e, submitted) {
    const again = button("pack-retry", reconcile, () => launch(pack));
    again.className = "secondary";
    const detail = ["paused", "limit"].includes(e.message) ? stopped :
      Object.hasOwn(messages, e.message) ? messages[e.message] : unavailable;
    const error = el("p", "pack-warning", submitted ? `${unknown} ${detail}` : detail);
    error.setAttribute("role", "alert");
    panel.body.replaceChildren(error, again);
    panel.refresh = null;
    again.focus({ preventScroll: true });
  }
  async function launch(pack, note = "") {
    if (!enabled()) return;
    active?.motion?.finish();
    clearTimeout(active?.timer);
    const panel = { owner, body: el("section", "pack-panel"), pack, busy: false };
    active = panel;
    panel.body.id = pack ? "pack-play" : "pack-index";
    panel.body.append(el("p", "", loading));
    show(pack ? names[pack] : offers, panel.body);
    try {
      const data = verified(await post("packs"));
      if (!live(panel)) return;
      paint(data);
      panel.last = latest.length;
      if (pack) stage(pack, latest, panel, note);
      else panel.body.replaceChildren(...Object.keys(limits).map(key => card(key, true, latest)), el("p", "pack-fine", terms));
    } catch (e) {
      if (live(panel)) failure(panel, pack, e, false);
    }
  }
  async function refresh() {
    const panel = active;
    if (!panel || !live(panel)) return;
    if (panel.busy) {
      panel.dirty = true;
      return;
    }
    panel.dirty = false;
    panel.refresh?.();
    try {
      const data = verified(await post("packs"));
      if (live(panel) && !panel.busy && data.length > panel.last) {
        panel.last = data.length;
        paint(data);
        if (panel.pack) stage(panel.pack, data, panel, changed);
        else panel.body.replaceChildren(...Object.keys(limits).map(key => card(key, true, data)), el("p", "pack-fine", terms));
      }
    } catch {
      // The current receipt remains visible. The engine checks the expected index on every request.
    }
  }
  function interrupt() {
    active?.motion?.finish();
  }
  modal.addEventListener("close", () => {
    if (modal.open) return;
    interrupt();
    clearTimeout(active?.timer);
    active = null;
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) interrupt();
  });
  reduce.addEventListener("change", interrupt);
  const playedKey = "feltwing.offers.played";
  let checked = false;
  async function restore(profile = false) {
    if (!enabled() || active) return;
    const current = owner;
    try {
      if (!profile && !localStorage.getItem(playedKey)) return;
      const data = verified(await post("packs"));
      if (owner === current && enabled() && !active) paint(data);
    } catch { /* The next explicit open reconciles progress. */ }
  }
  let restoreTimer;
  window.addEventListener("storage", e => {
    if (e.key !== playedKey) return;
    clearTimeout(restoreTimer);
    restoreTimer = setTimeout(restore, 300);
  });
  function access(current, profile = false) {
    if (owner !== current) {
      owner = current;
      acknowledged = checked = false;
      clearTimeout(active?.timer);
      interrupt();
      active = null;
      latest = [];
      paint(latest);
    }
    entry.hidden = rail.hidden = !enabled();
    if (!checked && enabled()) {
      checked = true;
      restore(profile);
    }
    active?.refresh?.();
  }
  paint([]);
  access();
  return { offers, launch, access, refresh };
}
