import { languages, locale, lang, t, describe } from "./labels.js?v=d74feca1485fc168";
import { mountLanguageMenu } from "./language-menu.js?v=d74feca1485fc168";
import { promotions } from "./promotions.js?v=d74feca1485fc168";
import { mountShowcase } from "./showcase.js?v=d74feca1485fc168";
import { createBoard, draw, el, etch, icon, signs } from "./art.js?v=d74feca1485fc168";
import { animateRound } from "./round-motion.js?v=d74feca1485fc168";
import { instructions, outcomes } from "./outcomes.js?v=d74feca1485fc168";
import { watchViewport } from "./viewport.js?v=d74feca1485fc168";
import { watchSession } from "./session.js?v=d74feca1485fc168";
import { showInstall, device, guest, install, saved, reset } from "./mobile.js?v=d74feca1485fc168";

const $ = (selector) => document.querySelector(selector);
const modal = $("dialog"),
  content = $("#content");
const restoreKeyboard = watchViewport(modal);
const text = (id, value) => {
  $(`#${id}`).textContent = value;
};
const brandName = $(".brand").textContent.trim();
const number = (n) => n.toLocaleString(locale);
const russian = new Intl.PluralRules("ru");
const credits = (n) =>
  `${number(n)} ${lang === "ru" ? pluralRussian(n) : n === 1 ? t("кредит") : t("кредитов")}`;
const date = (ms) =>
  new Date(ms).toLocaleString(locale, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
const names = {
  cards: t("Карты"),
  dice: t("Кости"),
  wheel: t("Колесо"),
  reels: t("Символы"),
  hearts: t("Червы"),
  spades: t("Пики"),
  diamonds: t("Бубны"),
  clubs: t("Трефы"),
  odd: t("Нечёт"),
  even: t("Чёт"),
  seven: t("Семь"),
  double: t("Дубль"),
  ruby: t("Рубин"),
  blue: t("Сапфир"),
  gold: t("Золото"),
  spin: t("Три знака"),
};
const games = {
  cards: [
    t("Угадай масть"),
    t("Выберите масть"),
    t("Открыть карту"),
    t("Угадайте масть следующей карты"),
    t(
      "В колоде 52 карты без джокеров, по 13 каждой масти. Перед каждым раундом колода снова полная. При совпадении начисляется ставка ×4.",
    ),
  ],
  dice: [
    t("Две кости"),
    t("Выберите исход"),
    t("Бросить кости"),
    t("Выберите сумму или дубль"),
    t(
      "Две независимые кости дают 36 равновероятных пар. Чётная или нечётная сумма даёт ×2. Сумма 7 или два одинаковых числа дают ×6. Учитывается только выбранный вариант.",
    ),
  ],
  wheel: [
    t("Цвет сектора"),
    t("Выберите цвет"),
    t("Крутить колесо"),
    t("Цвет сектора под верхней стрелкой"),
    t(
      "У колеса 12 равных секторов. Шесть рубиновых дают ×2, четыре синих дают ×3, два золотых дают ×6. Выберите один цвет.",
    ),
  ],
  reels: [
    t("Три знака"),
    t("Таблица совпадений"),
    t("Открыть знаки"),
    t("Два одинаковых знака вернут ставку"),
    t(
      "Три независимых позиции и четыре знака дают 64 равновероятных исхода. Три одинаковых знака дают ×7 (4 исхода), два возвращают ставку (36), разные дают 0 (24).",
    ),
  ],
};
const messages = {
  invalid: t("Проверьте введённые данные."),
  bad_profile: t("Проверьте имя и длину пароля."),
  bad_credentials: t("Проверьте имя, пароль и новый код из приложения."),
  bad_code: t("Нужен свежий шестизначный код."),
  factor_password: t("Проверьте пароль и введите свежий код из текущего приложения."),
  factor_expired: t("Время вышло. Начните замену приложения заново."),
  factor_unknown: t(
    "Не удалось проверить замену. Обновите страницу и проверьте доступ перед новой попыткой.",
  ),
  signup_expired: t("Время вышло. Начните сохранение профиля заново."),
  name_taken: t("Имя уже занято."),
  limit: t("Достигнут лимит ставок. Понизить ставку можно в пределах остатка."),
  paused: t("Действует пауза."),
  balance: t("Недостаточно кредитов для этой ставки."),
  unauthorized: t("Сессия истекла. Обновите страницу и проверьте историю."),
  forbidden: t("Доступ закрыт или сессия изменилась. Обновите страницу."),
  conflict: t("Ход уже записан с другими параметрами."),
  slow: t("Много запросов. Подождите минуту."),
  storage: t("На диске сервера мало места. Освободите место и повторите запрос."),
  unavailable: t("Сервис временно недоступен."),
  offline: t("Нет ответа от сервера."),
};
let game = "cards",
  choice = "hearts",
  stake = 10,
  account,
  busy = false,
  pending = null,
  last = null,
  previousResult = null,
  offset = 0;
const now = () => Date.now() + offset;
const session = watchSession({ refresh: syncTab, end: endSession });
function endSession() {
  stopMotion();
  clearTimeout(factorTimer);
  content.replaceChildren();
  if (modal.open) modal.close();
  account = null;
  last = null;
  previousResult = null;
  pending = null;
  document.title = `${t("Сессия завершена")} · ${brandName}`;
  const page = el("main", "closed-session");
  page.id = "session-ended";
  const mark = el("img");
  mark.src = "./mark.svg";
  mark.alt = "";
  const resume = button(
    t("Вернуться в каталог"),
    () => {
      window.history.replaceState(null, "", "#lobby");
      location.reload();
    },
    "resume-lobby",
    "primary",
  );
  page.append(
    mark,
    el("h1", "", t("Сессия завершена")),
    el(
      "p",
      "",
      t("Срок сессии истёк или в другой вкладке сменился профиль. Откройте каталог, чтобы продолжить."),
    ),
    resume,
  );
  document.body.replaceChildren(page);
  resume.focus();
}
async function syncTab() {
  if (!account || session?.closed) return;
  if (busy) return session?.schedule();
  const previous = account;
  try {
    const state = await post(session ? "sync" : "state");
    if (busy || previous !== account || session?.closed) return;
    if (state.csrf !== account.csrf || state.started !== account.started) return session?.close();
    session?.observe(state);
    if (state.role === "auditor") return;
    offers.refresh();
    if (
      midnight(state.now) === midnight(account.now) &&
      state.spent === account.spent &&
      state.balance === account.balance &&
      state.paused === account.paused &&
      state.cap === account.cap &&
      state.recent[0]?.id === account.recent[0]?.id &&
      state.accepted === account.accepted
    )
      return;
    update(state);
    if ($("#wallet-summary") && modal.open) {
      const focus = document.activeElement.id;
      showWallet();
      document.getElementById(focus)?.focus({ preventScroll: true });
    }
  } catch (error) {
    if (["unauthorized", "forbidden"].includes(error.message)) session?.close();
  }
}
function pluralRussian(n) {
  return russian.select(n) === "one" ? "кредит" : russian.select(n) === "few" ? "кредита" : "кредитов";
}
function localizePage() {
  document.documentElement.lang = locale;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const source = node.data.trim();
    if (source) node.data = node.data.replace(source, t(source));
  }
  for (const node of document.querySelectorAll("[title],[aria-label],[placeholder]")) {
    for (const key of ["title", "aria-label", "placeholder"])
      if (node.hasAttribute(key)) node.setAttribute(key, t(node.getAttribute(key)));
  }
  const language = $("#language");
  for (const [id, label] of Object.entries(languages)) language.add(new Option(label, id));
  language.value = lang;
  text("lang-code", lang.toUpperCase());
  $(".brand").setAttribute("aria-label", `${brandName} · ${t("Вернуться в каталог")}`);
  language.onchange = () => {
    try {
      localStorage.setItem("feltwing.pages.lang", language.value);
    } catch {
      language.value = lang;
      return;
    }
    location.reload();
  };
  if (!location.hash) window.history.replaceState(null, "", "#lobby");
}
const studiosOnly = location.origin !== "https://appassets.androidplatform.net" &&
  document.documentElement.dataset.lobby === "studios";
if (!studiosOnly) document.documentElement.dataset.lobby = "full";
localizePage();
mountLanguageMenu();
const compass = (value) =>
  ({ С: "↑", СВ: "↗", В: "→", ЮВ: "↘", Ю: "↓", ЮЗ: "↙", З: "←", СЗ: "↖" })[value] ?? value;
function localizeRound(round) {
  if (round?.game === "l_wind" && lang !== "ru") round.result = round.result.map(compass);
  return round;
}
for (const n of document.querySelectorAll("[data-icon]")) n.prepend(icon(n.dataset.icon));

$("#install").append(install);
$("#install").hidden = false;
$("#install").onclick = () => showInstall(show);
$("#profile").setAttribute("aria-label", device);

function button(label, handler, id, cls = "secondary") {
  const node = el("button", cls, label);
  node.type = "button";
  node.onclick = handler;
  if (id) node.id = id;
  return node;
}
function show(title, ...nodes) {
  stopMotion();
  if (session?.closed) return;
  text("dialog-title", title);
  modal.classList.toggle("wide", title === t("История раундов") || title === t("Отчёт за день"));
  text("problem", "");
  content.replaceChildren(...nodes.map((n) => (typeof n === "string" ? el("p", "", n) : n)));
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
  $("#close").focus();
}
$("#close").onclick = () => modal.close();
let factorTimer;
modal.addEventListener("cancel", (e) => {
  if ($("#close").disabled) e.preventDefault();
});
modal.addEventListener("close", () => {
  if (modal.open) return;
  if (presentation?.receipt) stopMotion();
  const cancel = Boolean($("#factor-code"));
  clearTimeout(factorTimer);
  content.replaceChildren();
  if (cancel) run(() => post("factor-cancel"));
});
window.addEventListener("pagehide", () => {
  if (modal.open && content.querySelector("code, input[type=password], input[name=code]")) {
    content.replaceChildren();
    modal.close();
  }
});
function rules(id, preview = false) {
  const spec = account.catalog[id];
  const grid = el("table", "chances");
  const header = grid.createTHead().insertRow();
  for (const title of [id === "reels" ? t("Исход") : t("Выбор"), t("Вероятность"), t("Начислено")]) {
    const th = el("th", "", title);
    th.scope = "col";
    header.append(th);
  }
  const labels = { triple: t("Тройка"), pair: t("Пара"), distinct: t("Все разные") };
  const body = grid.createTBody();
  for (const row of outcomes(id, spec)) {
    const line = body.insertRow();
    line.insertCell().textContent = id === "reels" ? labels[row.id] : optionLabel(id, row.id);
    line.insertCell().textContent = `${number(row.numerator)} / ${number(row.denominator)}`;
    line.insertCell().textContent = `×${number(row.mult)}`;
  }
  const action = preview
    ? button(
        t("Открыть стол"),
        () => {
          modal.close();
          location.hash = id;
        },
        "preview-open",
        "primary",
      )
    : button(t("Понятно"), () => modal.close(), null, "primary");
  show(
    games[id][0],
    el("p", "guide-meta", `${spec.category} · ${spec.provider} · v${spec.version}`),
    instructions(games[id][4], spec.options, lang),
    grid,
    t(
      "Стоимость хода списывается сразу. Начисление включает ставку. При промахе теряется вся ставка. Каждый новый раунд независим.",
    ),
    t(
      "В начале у гостя 1 000 виртуальных кредитов. При нулевом балансе игра останавливается. Покупать, передавать и обменивать кредиты нельзя. Денежных призов нет.",
    ),
    t(
      "Только локальное демо для взрослых 21+. Возраст, личность и местоположение не проверяются. Документы и платёжные данные не нужны.",
    ),
    action,
  );
}
$("#rules").onclick = () => rules(game);
function featureDeck() {
  const root = $(".feature");
  const strip = $("#feature-select");
  if (strip.children.length) return;
  const posters = { cards: "queen", dice: "rouge", wheel: "brass" };
  for (const [id, image] of Object.entries(posters)) {
    const tab = button(
      "",
      () => {
        root.dataset.theme = id;
        $(".feature h2").textContent = games[id][0];
        $(".feature .primary").href = `#${id}`;
        $(".feature source").srcset = `./${image}-small.webp`;
        $(".feature .showcase").src = `./${image}.webp`;
        for (const node of strip.children) node.setAttribute("aria-pressed", node === tab);
      },
      null,
      "deck-item",
    );
    tab.dataset.id = id;
    tab.setAttribute("aria-pressed", id === "cards");
    tab.setAttribute("aria-label", games[id][0]);
    tab.title = games[id][0];
    tab.append(icon(id));
    strip.append(tab);
  }
  $("#feature-guide").disabled = false;
  $("#feature-guide").onclick = () => rules(root.dataset.theme, true);
}
const motionText = {
  ru: [
    "Скорость показа",
    "Без анимации",
    "Сразу к результату",
    "Повторить показ без ставки",
    "Открываем результат…",
    "Повтор без ставки",
  ],
  en: [
    "Animation speed",
    "Motion off",
    "Show result now",
    "Replay without a bet",
    "Revealing result…",
    "Replay · no bet",
  ],
  es: [
    "Velocidad de animación",
    "Sin animación",
    "Ver resultado ahora",
    "Repetir sin apostar",
    "Mostrando resultado…",
    "Repetición sin apuesta",
  ],
  de: [
    "Animationstempo",
    "Ohne Animation",
    "Ergebnis sofort zeigen",
    "Ohne Einsatz wiederholen",
    "Ergebnis wird gezeigt…",
    "Wiederholung ohne Einsatz",
  ],
  fr: [
    "Vitesse d’animation",
    "Sans animation",
    "Voir le résultat",
    "Revoir sans miser",
    "Affichage du résultat…",
    "Rediffusion sans mise",
  ],
  it: [
    "Velocità animazione",
    "Senza animazione",
    "Mostra subito il risultato",
    "Rivedi senza puntare",
    "Risultato in arrivo…",
    "Replay senza puntata",
  ],
  pt: [
    "Velocidade da animação",
    "Sem animação",
    "Ver resultado agora",
    "Rever sem apostar",
    "Mostrando resultado…",
    "Repetição sem aposta",
  ],
  zh: ["动画速度", "关闭动画", "立即显示结果", "重播，不扣积分", "正在显示结果…", "重播 · 不扣积分"],
};
const [pace, still, skip, replay, revealing, repeating] = motionText[lang];
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const speedKey = "feltwing.motion.speed";
let speed = 1;
function readSpeed() {
  try {
    const saved = localStorage.getItem(speedKey);
    speed = saved === "0" || saved === "2" ? Number(saved) : 1;
  } catch {
    /* Keep the in-memory preference in private windows. */
  }
}
readSpeed();
const mode = $("#motion-mode");
const replayButton = $("#motion-replay");
let presentation = null;
function updateReplay(button, active, enabled, full = false) {
  button.hidden = !enabled;
  button.disabled = busy && !active;
  const label = active ? skip : replay;
  if (button.title === label) return;
  button.title = label;
  button.setAttribute("aria-label", label);
  button.replaceChildren(icon(active ? "skip" : "replay"));
  if (full) button.append(label);
}

function canReplay() {
  return !!account && !session?.closed && !pending && !reduced.matches && !!speed && account.paused <= now();
}

function motionControls() {
  if (session?.closed) return;
  mode.hidden = reduced.matches;
  const label = speed ? `${pace} · ${speed}×` : `${pace} · ${still}`;
  if (mode.dataset.speed !== String(speed)) {
    mode.title = label;
    mode.setAttribute("aria-label", label);
    mode.dataset.speed = String(speed);
    mode.replaceChildren(...(speed ? [icon("pace"), `${speed}×`] : [icon("still")]));
  }
  updateReplay(replayButton, !!presentation && !presentation.receipt, canReplay() && last?.game === game);
  const recorded = $("#receipt-replay");
  if (recorded) updateReplay(recorded, !!presentation?.receipt, canReplay(), true);
}
function stopMotion() {
  presentation?.finish();
}
function frameTable() {
  // Keep a table in view on small screens, without stealing scroll after a delayed response.
  const bounds = $(".felt").getBoundingClientRect();
  const action = $("#play").getBoundingClientRect();
  const top = window.visualViewport?.offsetTop ?? 0;
  const bottom = top + (window.visualViewport?.height ?? innerHeight);
  if (bounds.top >= top && bounds.bottom <= bottom) return;
  if (action.bottom <= top || action.top >= bottom) return;
  $(".felt").scrollIntoView({ behavior: "instant", block: "center", inline: "nearest" });
}

function present(isReplay, receipt = null) {
  if (session?.closed || document.hidden || presentation || modal.open !== !!receipt) return;
  if (!receipt && (last?.game !== game || $("#player").hidden)) return;
  if (!isReplay) frameTable();
  if (!canReplay()) return;
  const board = receipt?.board ?? $("#art .game-piece");
  const round = receipt?.round ?? last;
  if (!board?.isConnected) return;
  const current = { isReplay, receipt: !!receipt };
  presentation = current;
  current.finish = animateRound(
    board,
    round.game,
    round,
    speed,
    () => {
      presentation = null;
      if (!session?.closed) {
        status();
        if (!isReplay) restoreKeyboard($("#play"));
      }
    },
    receipt ? null : previousResult,
  );
  status();
}
replayButton.onclick = () => {
  if (presentation) stopMotion();
  else if (!pending && !busy) present(true);
};
mode.onclick = () => {
  speed = speed === 1 ? 2 : speed === 2 ? 0 : 1;
  try {
    localStorage.setItem(speedKey, String(speed));
  } catch {
    /* Per-tab setting. */
  }
  stopMotion();
  motionControls();
};
reduced.addEventListener("change", () => {
  stopMotion();
  motionControls();
});
window.addEventListener("storage", (event) => {
  if (event.key === speedKey || event.key === null) {
    readSpeed();
    stopMotion();
    motionControls();
  }
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) stopMotion();
});
window.addEventListener("pagehide", stopMotion);
function status() {
  if (!account || account.role === "auditor") return;
  if (pending && !busy && $("#alert").hidden) offerRetry();
  const { balance, paused, cap, spent } = account;
  const pauseNotice = $("#pause-banner");
  pauseNotice.hidden = paused <= now();
  if ($("#account-break")) $("#account-break").hidden = pauseNotice.hidden;
  if (!pauseNotice.hidden) {
    const message = t("Пауза до {0}", date(paused));
    if (pauseNotice.textContent !== message) pauseNotice.textContent = message;
  }
  const block =
    paused > now()
      ? t("Пауза до {0}", date(paused))
      : balance < stake
        ? t("Недостаточно кредитов")
        : spent + stake > cap
          ? t("Ставка превышает остаток дневного лимита")
          : "";
  const result = last?.game === game ? `${description(last)}  ·  ${delta(last)}` : games[game][3];
  const shown = presentation && !presentation.receipt ? (presentation.isReplay ? repeating : revealing) : result;
  const message = pending && !busy ? t("Результат не получен. Повторите запрос.") : shown;
  // Keep the settled result readable when the NEXT stake would cross a limit.
  const notice = $("#play-block");
  const pausedNow = !pauseNotice.hidden;
  const displayed = pausedNow ? block : message;
  notice.hidden = !block || pausedNow;
  if (notice.textContent !== block) notice.textContent = block;
  if ($("#status").textContent !== displayed) text("status", displayed);
  motionControls();
  $("#play").disabled = Boolean(block || busy || pending || presentation);
  text("play", busy ? t("Подождите…") : games[game][2]);
  for (const b of document.querySelectorAll(".choices button")) b.disabled = busy || !!pending || !!presentation;
}
let lobbyScroll = 0;
window.history.scrollRestoration = "manual";
window.addEventListener(
  "scroll",
  () => {
    if (!session?.closed && !$("#lobby").hidden && location.hash === "#lobby") lobbyScroll = window.scrollY;
  },
  { passive: true },
);
function navigate(event) {
  stopMotion();
  if (session?.closed) return;
  const id = location.hash.slice(1);
  const invalid = studiosOnly || account?.catalog && !Object.hasOwn(account.catalog, id);
  const previews = (id === "showcase" || id === "demos") && account?.role !== "auditor";
  const lobby = (id === "lobby" || previews || invalid) && account?.role !== "auditor";
  if (lobby && !previews && id !== "lobby") window.history.replaceState(null, "", "#lobby");
  if ((!lobby || previews) && !$("#lobby").hidden && showcase.hidden()) {
    lobbyScroll = window.scrollY;
    lobbyTrigger = $("#lobby").contains(document.activeElement) ? document.activeElement : null;
  }
  $("#lobby").hidden = !lobby;
  $("#player").hidden = lobby || account?.role === "auditor";
  showcase.display(previews);
  if (lobby && account?.catalog && !previews) showTiles();
  window.scrollTo(0, lobby && !previews ? lobbyScroll : 0);
  game = Object.hasOwn(games, id) ? id : "cards";
  document.title = `${previews ? showcase.title : lobby ? t("Все игры") : games[game][0]} · ${brandName}`;
  for (const a of document.querySelectorAll("nav a")) {
    if (a.hash === (previews ? location.hash : lobby ? "#lobby" : `#${game}`)) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  }
  if (account?.catalog) {
    choice = last?.game === game ? last.choice : account.catalog[game].choices[0];
    render();
    if (event && !modal.open) {
      const heading = previews ? $("#showcase-title") : lobby ? $(studiosOnly ? "#home-title" : "#lobby h1") : $("#title");
      heading.tabIndex = -1;
      const target = lobby && !previews && lobbyTrigger?.offsetWidth ? lobbyTrigger : heading;
      target.focus({ preventScroll: true });
    }
  }
}
window.addEventListener("hashchange", navigate);
function render() {
  stopMotion();
  const { role, balance, recent, catalog, stakes } = account;
  const auditor = role === "auditor";
  $("#auditor").hidden = !auditor;
  const inLobby = studiosOnly || ["#lobby", "#showcase", "#demos"].includes(location.hash);
  $("#player").hidden = auditor || inLobby;
  $("#lobby").hidden = auditor || !inLobby;
  $("nav").hidden = auditor;
  $(".wallet").hidden = auditor;
  $("#profile").disabled = false;
  if (auditor) return;
  $("#history").disabled = false;
  $("#rules").disabled = false;
  $("#limits").disabled = false;
  $("#wallet").disabled = false;
  $("#wallet").setAttribute("aria-label", `${t("Баланс")} · ${credits(balance)}`);
  text("balance", number(balance));
  text("unit", credits(balance).split(" ").at(-1));
  if ($("#daily-usage")) text("daily-usage",usage());
  if ($("#account-summary")) refreshAccount();
  if (!$("#lobby").hidden) return status();
  const pattern = $(".felt .etch");
  if (!pattern.firstChild) etch(pattern);
  text("title", games[game][0]);
  text("pick", games[game][1]);
  const spec = catalog[game];
  $("#choices").classList.toggle("extended", !!spec.options);
  draw(game, last?.game === game ? last : null, spec);
  const choices = $("#choices");
  choices.replaceChildren();
  if (game === "reels") {
    for (const [value, label] of [
      ["×1", t("Пара")],
      ["×7", t("Тройка")],
    ]) {
      const block = el("div", "pay");
      block.append(el("strong", "gold", value), el("span", "", label));
      choices.append(block);
    }
  } else
    for (const pick of spec.choices) {
      const b = button("", () => {
        choice = pick;
        last = null;
        draw(game, null, spec);
        amount();
      });
      b.className = "";
      b.dataset.choice = pick;
      const option = spec.options?.find((opt) => opt.id === pick);
      const sym = option
        ? el("strong", "", `×${option.mult}`)
        : game === "cards" || pick === "double"
          ? icon(pick)
          : el(
              "strong",
              pick,
              { odd: "1,3…", even: "2,4…", seven: "7", ruby: "●", blue: "●", gold: "●" }[pick],
            );
      b.append(sym, el("span", "", option?.label ?? names[pick]));
      choices.append(b);
    }
  $("#stakes").replaceChildren(
    ...stakes.map((s) => {
      const b = button(
        String(s),
        () => {
          stake = s;
          amount();
        },
        null,
        "",
      );
      b.dataset.stake = s;
      b.className = "chip";
      return b;
    }),
  );
  $("#recent").replaceChildren(table(recent.slice(0, 5)));
  amount();
}
function amount() {
  for (const b of document.querySelectorAll("[data-choice]"))
    b.setAttribute("aria-pressed", b.dataset.choice === choice);
  for (const b of document.querySelectorAll("[data-stake]"))
    b.setAttribute("aria-pressed", Number(b.dataset.stake) === stake);
  const spec = account.catalog[game],
    mult = spec.mult[spec.choices.indexOf(choice)];
  text("amount", credits(stake));
  const odds = outcomes(game, spec).find((row) => row.id === choice);
  text(
    "chance",
    game === "reels" ? t("Тройка · 1 из 16") : t("{0} из {1}", odds.numerator, odds.denominator),
  );
  text("return-label", game === "reels" ? t("За тройку") : t("При совпадении"));
  text("reward", `×${mult}  ·  ${credits(mult * stake)}`);
  text("net", `+${(mult - 1) * stake}${game === "reels" ? " / 0" : ""} / −${stake}`);
  status();
}
function description(r) {
  const [a, b] = r.result;
  if (account.catalog[r.game]?.options) return lang === "ru" ? a : r.result.slice(1).join(" ");
  if (r.game === "dice") return `${a} + ${b} = ${a + b}`;
  if (r.game === "reels") return r.result.map((i) => signs[i]).join(" ");
  if (r.game === "wheel") return `${names[a]} №${b}`;
  return `${b} · ${names[a].toLowerCase()}`;
}
function delta(r) {
  const n = r.payout - r.stake;
  return n === 0 ? t("Возврат") : (n > 0 ? "+" : "−") + number(Math.abs(n));
}
function table(rounds) {
  if (!rounds.length) {
    const empty = el("div", "empty", t("Здесь появятся результаты ваших раундов"));
    empty.prepend(icon("history"));
    return empty;
  }
  const result = el("table", "history-table");
  const header = result.createTHead().insertRow();
  for (const label of [t("Игра"), t("Выбор"), t("Исход"), t("Ставка"), t("Итог")])
    header.append(el("th", "", label));
  const body = result.createTBody();
  for (const r of rounds) {
    const tr = body.insertRow();
    const name = tr.insertCell();
    const link = button(account.catalog[r.game].title, () => receipt(r, link), null, "round-link");
    link.setAttribute("aria-label", `${t("Раунд")} №${r.id} · ${account.catalog[r.game].title}`);
    name.append(link, el("small", "", date(r.created)));
    tr.insertCell().textContent = optionLabel(r.game, r.choice);
    const outcome = tr.insertCell();
    outcome.textContent = description(r);
    outcome.append(el("small", "", `№ ${r.id} · v${r.version}`));
    tr.insertCell().textContent = r.stake;
    const net = tr.insertCell();
    net.textContent = delta(r);
    net.className = r.payout > r.stake ? "plus" : r.payout === 0 ? "minus" : "";
    for (const cell of tr.cells) cell.dataset.heading = header.cells[cell.cellIndex].textContent;
  }
  return result;
}
async function post(method, body = {}) {
  const { offlinePost } = await import("./offline.js?v=d74feca1485fc168");
  const result = await offlinePost(method === "sync" ? "state" : method, body);
  if (["play", "pause", "limit", "accept", "spin"].includes(method)) session.notify("changed");
  return result;
}
function update(a) {
  if (session?.closed) return;
  const first = !account;
  a.recent?.forEach(localizeRound);
  localizeRound(a.round);
  if (a.catalog) installCatalog(a.catalog);
  if (!a.catalog && a.role !== "auditor") {
    a.catalog = account.catalog;
    a.stakes = account.stakes;
  }
  account = a;
  offset = a.now - Date.now();
  offers.access(account.csrf ?? account.started, account.role === "player");

  guestLoaded();
  if (first && a.catalog) recover();
  if (a.round) {
    previousResult = last?.game === a.round.game ? last.result : null;
    last = a.round;
  }
  if (first) navigate();
  if (!first || a.role === "auditor") render();
}
function remember(body) {
  pending = body;
  try {
    if (body) sessionStorage.setItem("feltwing.pages.round", JSON.stringify({ started: account.started, body }));
    else sessionStorage.removeItem("feltwing.pages.round");
  } catch {
    /* The active tab still has the idempotency key. */
  }
}
function offerRetry() {
  $("#alert").hidden = false;
  const heading = t("Неподтверждённый ход");
  $("#alert span").textContent =
    `${heading} · ${names[pending.game]} · ${optionLabel(pending.game, pending.choice)} · ${credits(pending.stake)}`;
  $("#retry").textContent = t("Повторить");
  $("#retry").onclick = play;
}
function recover() {
  let saved;
  try {
    saved = JSON.parse(sessionStorage.getItem("feltwing.pages.round"));
  } catch {
    return;
  }
  if (!saved) return;
  const b = saved.body;
  if (
    saved.started !== account.started ||
    typeof b?.game !== "string" ||
    !Object.hasOwn(account.catalog, b.game) ||
    !account.catalog[b.game].choices.includes(b.choice) ||
    !account.stakes.includes(b.stake) ||
    typeof b.request !== "string"
  ) {
    remember(null);
    return;
  }
  last = account.recent.find((r) => r.request === b.request) ?? null;
  if (last) {
    stake = last.stake;
    remember(null);
    return;
  }
  pending = b;
  offerRetry();
}
async function run(work, retry) {
  if (busy || session?.closed) return;
  busy = true;
  $("#alert").hidden = true;
  text("problem", "");
  status();
  const locked = Array.from(
    document.querySelectorAll("dialog button:not(#close),#profile,#limits,#refresh,#rules"),
  ).filter((n) => !n.disabled);
  for (const n of locked) n.disabled = true;
  try {
    await work();
  } catch (e) {
    if (session?.closed) return;
    const code = Object.hasOwn(messages, e.message) ? e.message : "offline";
    if (modal.open) {
      text("problem", messages[code]);
      if ($("#factor-auth, #factor-code")) $("#problem").scrollIntoView({ block: "nearest" });
    } else {
      $("#alert span").textContent = messages[code];
      $("#alert").hidden = false;
      const again = pending ? play : retry;
      $("#retry").textContent = again ? t("Повторить") : t("Закрыть");
      $("#retry").onclick = () => {
        if (again) again();
        else $("#alert").hidden = true;
      };
    }
    if (["paused", "balance", "limit"].includes(code)) {
      try {
        update(await post("state"));
      } catch {
        /* Keep the original failure visible. */
      }
    }
  } finally {
    busy = false;
    for (const n of locked) n.disabled = false;
    status();
  }
}
function play() {
  if (busy || presentation) return;
  const body = pending ?? { game, choice, stake, request: crypto.randomUUID() };
  const submit = () =>
    run(async () => {
      if (!account.accepted) update(await post("accept", { adult: true }));
      remember(body);
      const result = await post("play", body).catch((error) => {
        if (
          Object.hasOwn(messages, error.message) &&
          !["offline", "unavailable", "slow"].includes(error.message)
        )
          remember(null);
        throw error;
      });
      remember(null);
      update(result);
      if (result.round && result.round.game === body.game && body.game === game) present(false);
    }).then(() => {
      if (!session?.closed) restoreKeyboard($("#play"));
    });
  if (account.accepted) submit();
  else
    show(
      t("Первый раунд"),
      t(
        "Только для взрослых 21+. Это локальная симуляция без денег, платежей и призов. Возраст не проверяется, документы не нужны.",
      ),
      t(
        "Будет списано {0}. Выбор — {1}. {2}",
        credits(body.stake),
        optionLabel(body.game, body.choice),
        games[body.game][4],
      ),
      button(
        t("Мне есть 21 год, сыграть"),
        () => {
          modal.close();
          submit();
        },
        "accept",
        "primary",
      ),
      button(t("Отмена"), () => modal.close()),
    );
}
$("#play").onclick = play;

function details(id, pairs) {
  const list = el("dl", "facts");
  list.id = id;
  for (const [label, value, key] of pairs) {
    const item = el("dd", "", value);
    if (key) item.id = key;
    list.append(el("dt", "", label), item);
  }
  return list;
}
function receiptPreview(round) {
  const spec = account.catalog[round.game];
  if (round.version !== spec.version || !Array.isArray(round.result)) return [];
  const container = el("div", "receipt-preview");
  const art = el("div");
  art.id = "receipt-art";
  art.setAttribute("aria-hidden", "true");
  // Each board has its own gradient and clip-path IDs. A receipt can sit above any active table.
  const board = createBoard(round.game, round, spec);
  board.setAttribute("width", "100%");
  board.setAttribute("height", "100%");
  art.attachShadow({ mode: "open" }).append(board);
  const playAgain = button("", () => {
    if (presentation?.receipt) stopMotion();
    else if (!busy) present(true, { board, round });
  }, "receipt-replay", "quiet");
  updateReplay(playAgain, false, canReplay(), true);
  container.append(art, playAgain);
  return [container];
}

function receipt(round, trigger) {
  const previous = modal.open ? [...content.childNodes] : null;
  const previousTitle = $("#dialog-title").textContent;
  const position = modal.scrollTop;
  const back = () => {
    if (!previous) return history();
    show(previousTitle, ...previous);
    modal.scrollTop = position;
    trigger.focus({ preventScroll: true });
  };
  const stamp = new Date(round.created).toLocaleString(locale, { dateStyle: "short", timeStyle: "medium" });
  const record = details("receipt", [
    [t("Игра"), account.catalog[round.game].title],
    [t("Время раунда"), stamp],
    [t("Выбор"), optionLabel(round.game, round.choice)],
    [t("Исход"), description(round)],
    [t("Ставка"), credits(round.stake)],
    [t("Начислено"), credits(round.payout)],
    [t("Чистый итог"), delta(round), "round-net"],
  ]);
  show(
    `${t("Раунд")} №${number(round.id)} · v${round.version}`,
    ...receiptPreview(round),
    record,
    t("Итог учитывает стоимость хода. Все суммы в виртуальных кредитах."),
    button(previous ? t("Вернуться к истории") : t("Вся история"), back, "back-to-history"),
  );
}
function wallet() {
  run(async () => {
    update(await post("state"));
    showWallet();
  }, wallet);
}
function showWallet() {
  const summary = details("wallet-summary", [
    [t("Баланс"), credits(account.balance), "current-balance"],
    [t("Ставки сегодня"), credits(account.spent), "spent-today"],
    [t("Остаток дневного лимита"), credits(Math.max(0, account.cap - account.spent))],
  ]);
  const recent = el("section", "shortcuts");
  const lastPlayed = studiosOnly ? [] : [...new Set(account.recent.map((round) => round.game))].slice(0, 3);
  if (lastPlayed.length) {
    recent.append(el("h3", "", t("Недавние игры")));
    for (const id of lastPlayed) {
      const link = el("a", "", account.catalog[id].title);
      const image = el("img");
      image.src = `./cover-${id}.webp`;
      image.alt = "";
      link.prepend(image);
      link.href = `#${id}`;
      link.onclick = () => modal.close();
      recent.append(link);
    }
  }
  show(
    t("Виртуальные кредиты"),
    summary,
    t("Дневной лимит обновляется в 00:00 UTC."),
    ...(account.paused > now() ? [t("Пауза до {0}", date(account.paused))] : []),
    ...(lastPlayed.length ? [recent] : []),
    button(t("Лимиты и пауза"), limits, "summary-limits"),
    button(t("Отчёт за день"), () => dayReport(), "summary-day"),
    button(t("Вся история"), () => history(), "summary-history", "primary"),
  );
}
$("#wallet").onclick = wallet;
const DAY = 86400000;
const midnight = (ms) => ms - (ms % DAY);
const isoDay = (ms) => new Date(ms).toISOString().slice(0, 10);

function dayReport(day = midnight(now()), gameId = "", resultId = "") {
  const origin = content.firstChild;
  run(async () => {
    const { rounds, now: stamp } = await post("day", { day });
    if (!modal.open || content.firstChild !== origin) return;
    rounds.forEach(localizeRound);
    const form = el("form", "report-filters");
    const calendar = el("input");
    calendar.type = "date";
    calendar.required = true;
    calendar.placeholder = "YYYY-MM-DD";
    calendar.pattern = "[0-9]{4}-[0-9]{2}-[0-9]{2}";
    calendar.min = "1970-01-01";
    calendar.max = isoDay(stamp);
    calendar.value = isoDay(day);
    calendar.id = "report-day";
    const byGame = el("select");
    byGame.id = "report-game";
    byGame.add(new Option(t("Все игры"), ""));
    for (const [id, spec] of Object.entries(account.catalog)) byGame.add(new Option(spec.title, id));
    const outcome = el("select");
    outcome.id = "report-result";
    for (const [value, label] of [
      ["", t("Все итоги")],
      ["plus", t("В плюсе")],
      ["even", t("Возврат")],
      ["minus", t("В минусе")],
    ])
      outcome.add(new Option(label, value));
    byGame.value = gameId;
    outcome.value = resultId;
    const apply = el("button", "primary", t("Показать"));
    apply.type = "submit";
    apply.id = "report-apply";
    for (const [field, label] of [
      [calendar, t("Дата (UTC)")],
      [byGame, t("Игра")],
      [outcome, t("Итог")],
    ]) {
      const wrap = el("label", "", label);
      wrap.append(field);
      form.append(wrap);
    }
    form.append(apply);
    const totals = el("dl", "report-totals");
    totals.setAttribute("role", "status");
    const rows = el("div");
    rows.id = "report-rows";
    const caption = el("p", "report-stamp");
    const display = (count = 20) => {
      const filtered = rounds.filter((r) => {
        const result = r.payout === r.stake ? "even" : r.payout > r.stake ? "plus" : "minus";
        return (!byGame.value || byGame.value === r.game) && (!outcome.value || outcome.value === result);
      });
      const stake = filtered.reduce((sum, r) => sum + r.stake, 0);
      const paid = filtered.reduce((sum, r) => sum + r.payout, 0);
      const net = paid - stake;
      totals.replaceChildren();
      for (const [label, key, value] of [
        [t("Раунды"), "count", number(filtered.length)],
        [t("Поставлено"), "staked", number(stake)],
        [t("Начислено"), "paid", number(paid)],
        [t("Чистый итог"), "net", net === 0 ? "0" : (net > 0 ? "+" : "−") + number(Math.abs(net))],
      ]) {
        const cell = el("div");
        const amount = el("dd", "", value);
        amount.id = `report-${key}`;
        cell.append(el("dt", "", label), amount);
        totals.append(cell);
      }
      caption.textContent = t(
        "День {0} UTC. Время раундов местное. Суммы в виртуальных кредитах.",
        isoDay(day),
      );
      rows.replaceChildren(
        filtered.length
          ? table(filtered.slice(0, count))
          : el("p", "empty", t("Нет раундов по этим условиям.")),
      );
      if (count < filtered.length)
        rows.append(button(t("Показать ещё"), () => display(count + 20), "report-more"));
      if (count > 20) rows.querySelectorAll(".round-link")[count - 20]?.focus();
    };
    byGame.onchange = outcome.onchange = () => display();
    form.onsubmit = (event) => {
      event.preventDefault();
      // Some WebKit builds expose date inputs as plain text.
      const value = Date.parse(`${calendar.value}T00:00:00Z`);
      if (!Number.isSafeInteger(value) || isoDay(value) !== calendar.value || value < 0 || value > now()) {
        text("problem", messages.invalid);
        calendar.focus();
        return;
      }
      dayReport(value, byGame.value, outcome.value);
    };
    display();
    show(
      t("Отчёт за день"),
      form,
      caption,
      totals,
      rows,
      button(t("Вся история"), () => history(), "all-rounds"),
    );
  });
}

function history(before = 0, previous = []) {
  const oldHeight = modal.scrollHeight;
  run(
    async () => {
      const { rounds } = await post("history", { before });
      const all = previous.concat(rounds.map(localizeRound));
      const more =
        rounds.length === 20 ? [button(t("Показать ещё"), () => history(rounds.at(-1).id, all))] : [];
      show(
        t("История раундов"),
        t("Итог учитывает стоимость хода. Все суммы в виртуальных кредитах."),
        button(t("Отчёт за день"), () => dayReport(), "day-report"),
        table(all),
        ...more,
      );
      if (previous.length) {
        const added = content.querySelectorAll(".round-link")[previous.length];
        modal.scrollTop = oldHeight - modal.clientHeight;
        added?.focus();
      }
    },
    () => history(before, previous),
  );
}
$("#history").onclick = () => history();

function field(name, label, type = "text", autocomplete = "off") {
  const wrap = el("label", "", label),
    input = el("input");
  input.name = name;
  input.type = type;
  input.required = true;
  input.autocomplete = autocomplete;
  if (name === "code") {
    input.autocapitalize = "off";
    input.spellcheck = false;
    input.inputMode = "numeric";
    input.pattern = "[0-9]{6}";
    input.maxLength = 6;
  }
  if (name === "cap") {
    input.min = 5;
    input.step = 5;
    input.max = account.cap;
    input.value = account.cap;
  }
  if (name === "password") {
    input.minLength = 15;
  }
  wrap.append(input);
  return wrap;
}
function form(fields, label, handler) {
  const f = el("form");
  const submit = el("button", "primary", label);
  submit.type = "submit";
  f.append(...fields, submit);
  f.onsubmit = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(f));
    run(() => handler(data));
  };
  return f;
}
function usage() {
  return t("Сегодня поставлено {0} из {1}. Оборот обнуляется в 00:00 UTC. Лимит можно только снизить, он сохранится и на следующие дни.", credits(account.spent),number(account.cap));
}
function limits() {
  const daily = el("p","",usage());
  daily.id = "daily-usage";
  daily.setAttribute("role","status");
  const pause = el("div", "row pause-options");
  for (const [minutes, label] of [
    [15, t("15 минут")],
    [60, t("1 час")],
    [1440, t("Сутки")],
  ]) {
    const b = button(label, () =>
      run(async () => {
        update(await post("pause", { minutes }));
        modal.close();
      }),
    );
    b.dataset.minutes = minutes;
    pause.append(b);
  }
  show(
    t("Лимиты и пауза"),
    daily,
    form([field("cap", t("Лимит кредитов в день"), "number")], t("Сохранить лимит"), async (data) => {
      update(await post("limit", { cap: Number(data.cap) }));
      modal.close();
    }),
    el("strong", "", t("Остановить игру на всех столах")),
    t("Пауза начнётся сразу. Завершить её досрочно нельзя. Ограничения привязаны к этому счёту."),
    pause,
  );
}
$("#limits").onclick = limits;
function refreshAccount() {
  const { balance, spent, cap, paused, recent, catalog } = account;
  text("account-balance", number(balance));
  text("account-spent", `${number(spent)} / ${number(cap)}`);
  text("account-left", credits(Math.max(0, cap - spent)));
  const meter = $("#account-meter");
  meter.max = cap;
  // A player can lower their limit below what was already spent today.
  meter.value = Math.min(spent, cap);
  const pause = $("#account-break");
  pause.hidden = paused <= now();
  pause.textContent = pause.hidden ? "" : t("Пауза до {0}", date(paused));
  const round = recent[0];
  const latest = $("#account-latest");
  latest.hidden = !round;
  latest.textContent = round ? `${catalog[round.game].title} · ${t("Раунд")} №${number(round.id)}` : "";
  const result = $("#account-net");
  result.hidden = !round;
  result.textContent = round ? delta(round) : "";
}
function accountOverview(offline = false) {
  const root = el("div", "account-overview");
  root.id = "account-summary";
  const balance = el("strong");
  balance.id = "account-balance";
  const amount = el("div", "account-amount");
  amount.append(icon("coins"), balance, el("span", "", t("Виртуальные кредиты")));
  const spending = details("account-usage", [
    [t("Ставки сегодня"), "", "account-spent"],
    [t("Остаток дневного лимита"), "", "account-left"],
  ]);
  spending.className = "account-usage";
  const meter = el("meter", "account-meter");
  meter.id = "account-meter";
  meter.setAttribute("aria-hidden", "true");
  const pause = el("strong", "account-break");
  pause.id = "account-break";
  pause.setAttribute("role", "status");
  const controls = el("div", "account-controls");
  function row(id, symbol, title, handler) {
    const action = button("", handler, id, "account-link");
    action.append(icon(symbol), el("span", "", title));
    controls.append(action);
    return action;
  }
  const past = row(offline ? "device-history" : "account-history", "history", t("Вся история"), () => history());
  const latest = el("small");
  latest.id = "account-latest";
  const result = el("strong");
  result.id = "account-net";
  past.lastChild.append(latest);
  past.append(result);
  if (allowOffers()) row("account-packs", "star", offers.offers, () => offers.launch());
  row("account-day", "grid", t("Отчёт за день"), () => dayReport());
  row(offline ? "device-limits" : "account-limits", "pause", t("Лимиты и пауза"), limits);
  root.append(amount, spending, meter, pause, controls);
  return root;
}
function deviceProfile() {
  show(device, accountOverview(true), el("p", "account-copy", guest), el("p", "account-copy", saved));
  refreshAccount();
}

$("#profile").onclick = deviceProfile;
function start() {
  run(async () => {
    const s = await post("start");
    update(s);

  }, start);
}
function optionLabel(id, pick) {
  return account.catalog[id]?.options?.find((opt) => opt.id === pick)?.label ?? names[pick];
}
function installCatalog(catalog) {
  for (const [id, spec] of Object.entries(catalog)) {
    if (id === "l_wind" && lang !== "ru") spec.motif = spec.motif.map(compass);
    // The built-in provider ID is part of the published catalog baseline.
    if (spec.provider === "Орбита") spec.provider = brandName;
    spec.visual = spec.category;
    spec.category = t(spec.category);
    spec.title = t(spec.title);
    const copy = describe(id);
    if (copy) {
      for (const key of ["title", "prompt", "rules", "action"]) spec[key] = copy[key];
      spec.options.forEach((opt, i) => {
        opt.label = copy.labels[i];
      });
    }
    if (spec.options) {
      names[id] = spec.title;
      games[id] = [
        spec.title,
        spec.options.length === 1 ? t("Условие") : t("Выберите исход"),
        spec.action,
        spec.prompt,
        spec.rules,
      ];
    }
  }
  for (const key of ["category", "provider"]) {
    const select = $(`#${key}`);
    if (select.length === 1)
      for (const value of new Set(Object.values(catalog).map((spec) => spec[key])))
        select.add(new Option(value, value));
  }
}
const favorites = new Set();
let lobbyTrigger;
const favoriteList = "feltwing.pages.favorites";
const favoritePrefix = `${favoriteList}.`;
const tiles = new Map();
function readFavorites() {
  // Older releases stored one list. Write one override per game so two tabs
  // editing different favorites can never replace each other's selection.
  let legacy;
  try {
    legacy = JSON.parse(localStorage.getItem(favoriteList));
  } catch {
    // A damaged legacy list must not prevent reading individual favorites.
  }
  try {
    for (const id of Object.keys(account.catalog)) {
      const state = localStorage.getItem(favoritePrefix + id);
      const selected = state === "1" || (state === null && Array.isArray(legacy) && legacy.includes(id));
      if (selected) favorites.add(id);
      else favorites.delete(id);
      tiles.get(id)?.querySelector(".star").setAttribute("aria-pressed", selected);
    }
  } catch {
    // When storage is unavailable the current tab can still use the in-memory set.
  }
}
window.addEventListener("storage", ({ key }) => {
  if (!account?.catalog || (key !== null && key !== favoriteList && !key.startsWith(favoritePrefix))) return;
  readFavorites();
  if ($("#lobby").hidden || $("#favorites").getAttribute("aria-pressed") !== "true") return;
  const focused = document.activeElement;
  showTiles();
  if ($("#tiles").contains(focused)) focused.focus({ preventScroll: true });
  else if (!focused.isConnected) $("#favorites").focus({ preventScroll: true });
});
const normalize = (str) => str.toLocaleLowerCase(locale).normalize("NFD").replace(/\p{M}/gu, "").trim();
const searchable = new Map();
// Fetch artwork one row ahead. Unvisited tables need no artwork on a slow link.
const useThumbs = window.matchMedia("(max-width:500px)");
const artObserver =
  "IntersectionObserver" in window
    ? new IntersectionObserver(
        (entries) => {
          for (const { isIntersecting, target } of entries) {
            if (!isIntersecting) continue;
            target.src = useThumbs.matches
              ? target.dataset.art.replace("./cover-", "./thumbs/")
              : target.dataset.art;
            artObserver.unobserve(target);
          }
        },
        { rootMargin: "96px 0px" },
      )
    : null;
function showTiles() {
  if (studiosOnly) return;
  if (!account?.catalog) return;
  featureDeck();
  const root = $("#tiles");
  const rail = $("#rail");
  if (!rail.firstChild) {
    readFavorites();
    for (const option of $("#category").options) {
      const item = button(
        option.text,
        () => {
          $("#category").value = option.value;
          showTiles();
        },
        null,
        "rail-item",
      );
      item.prepend(
        icon(
          { Карты: "cards", Кости: "dice", Числа: "coins", Символы: "reels", Колёса: "wheel" }[
            Object.values(account.catalog).find((g) => g.category === option.value)?.visual
          ] ?? "grid",
        ),
      );
      const count = Object.values(account.catalog).filter(
        (spec) => !option.value || spec.category === option.value,
      ).length;
      item.append(el("span", "count", number(count)));
      rail.append(item);
    }
  }
  for (const [i, node] of [...rail.children].entries())
    node.setAttribute("aria-pressed", $("#category").selectedIndex === i);
  const selected = $("#favorites").getAttribute("aria-pressed") === "true";
  const term = normalize($("#search").value);
  const category = $("#category").value;
  const provider = $("#provider").value;
  const visible = [];
  for (const [id, spec] of Object.entries(account.catalog)) {
    if (selected && !favorites.has(id)) continue;
    if (category && category !== spec.category) continue;
    if (provider && provider !== spec.provider) continue;
    if (!searchable.has(id))
      searchable.set(id, normalize([spec.title, spec.category, spec.provider].join(" ")));
    if (!term.split(/\s+/).every((word) => searchable.get(id).includes(word))) continue;
    if (tiles.has(id)) {
      visible.push(tiles.get(id));
      continue;
    }
    const tile = el("article", "tile"),
      link = el("a");
    const mark = el("img", "cover");
    mark.alt = "";
    mark.width = 320;
    mark.height = 210;
    mark.decoding = "async";
    mark.dataset.art = `./cover-${id}.webp`;
    if (artObserver) artObserver.observe(mark);
    else mark.src = mark.dataset.art;
    link.href = `#${id}`;
    link.append(mark, el("strong", "", spec.title), el("small", "", `${spec.category} · ${spec.provider}`));
    const fav = button(
      "",
      () => {
        if (favorites.has(id)) favorites.delete(id);
        else favorites.add(id);
        try {
          localStorage.setItem(favoritePrefix + id, favorites.has(id) ? "1" : "0");
        } catch {
          /* Private browsing may limit persistence. */
        }
        fav.setAttribute("aria-pressed", favorites.has(id));
        if ($("#favorites").getAttribute("aria-pressed") === "true") {
          showTiles();
          $("#favorites").focus({ preventScroll: true });
        }
      },
      `fav-${id}`,
      "star",
    );
    fav.setAttribute("aria-label", t("В избранное — {0}", spec.title));
    fav.setAttribute("aria-pressed", favorites.has(id));
    fav.append(icon("star"));
    const guide = button("i", () => rules(id, true), `preview-${id}`, "tile-info");
    guide.setAttribute("aria-haspopup", "dialog");
    guide.setAttribute("aria-label", `${t("Правила")} · ${spec.title}`);
    guide.title = t("Правила");
    tile.append(link, fav, guide);
    tiles.set(id, tile);
    visible.push(tile);
  }
  showcase.arrange(visible, account.catalog, selected || Boolean(term || category || provider));
  if (root.childElementCount !== visible.length || visible.some((tile, i) => root.children[i] !== tile))
    root.replaceChildren(...visible);
  text(
    "total",
    lang === "en"
      ? `${root.childElementCount} of ${Object.keys(account.catalog).length}`
      : t("{0} из {1}", root.childElementCount, Object.keys(account.catalog).length),
  );
  if (!root.childElementCount) {
    const empty = el("div", "empty");
    empty.append(
      el("p", "", selected ? t("В избранном нет подходящих игр") : t("По вашему запросу игр нет")),
      button(
        reset,
        () => {
          for (const item of document.querySelectorAll(".filters input,.filters select")) item.value = "";
          $("#favorites").setAttribute("aria-pressed", "false");
          $("#lobby-order").value = "";
          showTiles();
          $("#search").focus();
        },
        "reset",
      ),
    );
    root.append(empty);
  }
}
for (const node of document.querySelectorAll(".filters input,.filters select")) node.oninput = showTiles;
document.addEventListener("keydown", (event) => {
  if (session?.closed) return;
  // A held key can follow focus from confirmation back to a newly enabled play button.
  if (event.repeat && event.key === "Enter" &&
      event.target.matches?.("#play,#accept,#retry,#motion-mode,#motion-replay,#receipt-replay")) {
    event.preventDefault();
    return;
  }
  if (modal.open || $("#lobby").hidden || !showcase.hidden() || event.isComposing || event.ctrlKey || event.metaKey || event.altKey)
    return;
  const search = $("#search");
  if (event.target === search) {
    if (event.key === "Escape") {
      event.preventDefault();
      if (search.value) {
        search.value = "";
        showTiles();
      } else search.blur();
    }
    if (event.key === "Enter" && $("#tiles").childElementCount === 1) $("#tiles .tile a")?.click();
  } else if (event.key === "/" && !event.target.matches("input, textarea, select, [contenteditable]")) {
    event.preventDefault();
    if (studiosOnly) {
      showcase.search();
      return;
    }
    search.focus();
    search.select();
  }
});
$("#favorites").textContent = $("#favorites").textContent.replace("☆", "").trim();
$("#favorites").prepend(icon("star"));
$("#favorites").onclick = () => {
  const b = $("#favorites");
  b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true");
  showTiles();
};
// A deep link can finish loading the catalogue before session or device storage.
let guestLoaded;
const guestReady = new Promise(resolve => { guestLoaded = resolve; });
const showcase = mountShowcase({
  guestReady,
  studiosOnly,
  localTitle: (id) => studiosOnly ? undefined : account?.catalog?.[id]?.title,
  lang, locale, show, showTiles, retryText: t("Повторить"),
  mayVisit: () => account && account.role !== "auditor" && !session?.closed &&
    account.paused <= now() && account.spent < account.cap,
});
const allowOffers = () => !!account?.catalog && account.role !== "auditor" && account.studioOrigins == null && !session?.closed;
const offers = promotions({
  lang, post, show, date, messages, now, enabled: allowOffers,
  blocked: () => !allowOffers() || account.paused > now() || account.spent >= account.cap,
});
navigate();
start();
let retryDayAfter = 0;
function checkTime() {
  if (document.hidden || !account || account.role === "auditor" || session?.closed) return;
  if (account.paused && !$("#pause-banner").hidden && account.paused <= now()) {
    status();
    offers.access(account.csrf ?? account.started, account.role === "player");
  }
  // Refresh at a UTC boundary without extending a web session. Back off while offline.
  if (!busy && midnight(account.now) !== midnight(now()) && Date.now() >= retryDayAfter) {
    retryDayAfter = Date.now() + 30000;
    syncTab();
  }
}
setInterval(checkTime,1000);
if (!session) document.addEventListener("visibilitychange",checkTime);
