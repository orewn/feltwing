// Language names and values belong to the native control. Flags are decorative.
const countries = { ru: "RU", en: "GB", es: "ES", de: "DE", fr: "FR", zh: "CN", pt: "BR", it: "IT" };

function svgNode(name, attrs) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", name);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  return node;
}

function selectChevron() {
  const arrow = svgNode("svg", { class: "fw-select-chevron", viewBox: "0 0 24 24", "aria-hidden": "true" });
  arrow.append(svgNode("path", { d: "M6 9l6 6 6-6" }));
  return arrow;
}

function flag(language) {
  const country = countries[language];
  const [width, height] = { GB: [40, 20], DE: [35, 21], BR: [20, 14] }[country] ?? [30, 20];
  const svg = svgNode("svg", {
    class: "language-flag",
    viewBox: `0 0 ${width} ${height}`,
    "data-country": country,
    "aria-hidden": "true",
    focusable: "false",
  });
  const path = (fill, d) => svg.append(svgNode("path", { fill, d }));
  const field = (fill) => svg.append(svgNode("rect", { fill, width, height }));
  const circle = (fill, cx, cy, r) => svg.append(svgNode("circle", { fill, cx, cy, r }));
  const star = (fill, x, y, r, degrees = 0) =>
    svg.append(svgNode("path", {
      fill, transform: `translate(${x} ${y}) rotate(${degrees}) scale(${r})`,
      d: "M0-1 .225-.309 .951-.309 .363.118 .588.809 0 .382-.588.809-.363.118-.951-.309-.225-.309Z",
    }));

  switch (country) {
    case "RU":
      field("#fff");
      path("#0039a6", "M0 6.667H30V14H0Z");
      path("#d52b1e", "M0 13.333H30V20H0Z");
      break;
    case "GB":
      field("#012169");
      svg.append(svgNode("path", { d: "M0 0L40 20M0 20L40 0", stroke: "#fff", "stroke-width": 4 }));
      path("#c8102e", "M0 0L20 10H17L0 1.5ZM0 20L20 10V8.5L0 18.5ZM40 0L20 10H23L40 1.5ZM40 20L20 10H23L40 18.5Z");
      path("#fff", "M16.667 0H23.333V20H16.667ZM0 6.667H40V13.333H0Z");
      path("#c8102e", "M18 0H22V20H18ZM0 8H40V12H0Z");
      break;
    case "ES":
      field("#aa151b");
      path("#f1bf00", "M0 5H30V15H0Z");
      // Compact arms for a 24-pixel flag. The paired columns flank a quartered shield.
      path("#aa151b", "M7.4 9H11.6V11.8Q9.5 14.1 7.4 11.8ZM7.7 7.4L8.7 7.7L9.5 6.5L10.3 7.7L11.3 7.4L10.9 8.6H8.1Z");
      path("#fff", "M6 8.6H6.9V12.6H6ZM12.1 8.6H13V12.6H12.1ZM9.5 9H11.4V10.7H9.5ZM9.5 10.7H11.4V11.8L9.5 12.8Z");
      path("#ffc400", "M7.9 9.4H9V10.4H7.9ZM7.8 10.7H8.3V12H7.8ZM8.7 10.7H9.2V12.4H8.7Z");
      path("#a6192e", "M5.7 9.8H7.1V10.5H5.7ZM11.9 9.8H13.3V10.5H11.9ZM10 9.3H11V10.3H10Z");
      path("#19457e", "M5.8 12.4H7V13H5.8ZM12 12.4H13.2V13H12Z");
      circle("#19457e", 9.5, 10.7, 0.53);
      break;
    case "DE":
      field("#000");
      path("#d00", "M0 7H35V14H0Z");
      path("#ffce00", "M0 14H35V21H0Z");
      break;
    case "IT":
    case "FR":
      field("#fff");
      path(country === "IT" ? "#009246" : "#000091", "M0 0H10V20H0Z");
      path(country === "IT" ? "#ce2b37" : "#e1000f", "M20 0H30V20H20Z");
      break;
    case "CN":
      field("#de2910");
      star("#ffde00", 5, 5, 3);
      for (const [x, y] of [[10, 2], [12, 4], [12, 7], [10, 9]]) {
        const towardLarge = (Math.atan2(5 - y, 5 - x) * 180) / Math.PI + 90;
        star("#ffde00", x, y, 1, towardLarge);
      }
      break;
    case "BR":
      field("#009739");
      path("#ffdf00", "M1.7 7L10 1.7L18.3 7L10 12.3Z");
      circle("#012169", 10, 7, 3.5);
      path("#fff", "M6.65 5.98A8.5 8.5 0 0 1 13.41 7.77L13.25 8.3A8 8 0 0 0 6.54 6.5Z");
      for (const [x, y] of [
        [11.1, 5.1], [10.8, 6.3], [7, 6.9], [7.6, 7.5], [7.8, 8], [7.25, 8.3],
        [8.2, 8.6], [8.7, 8.1], [8.5, 7.2], [7.9, 9], [10, 7.2], [9.52, 7.75],
        [9.77, 7.96], [10.47, 7.75], [10, 8.52], [10, 9.95], [11, 8.2], [11.4, 8.48],
        [12, 8.5], [12.42, 8.4], [12.8, 8.2], [12.1, 8.93], [11.6, 9.45], [11.1, 9.14],
        [10.75, 9.27], [8.64, 9.38], [8.33, 9.06],
      ]) star("#fff", x, y, 0.13);
      break;
  }
  return svg;
}

export function mountLanguageMenu() {
  const select = document.querySelector("#language");
  const picker = select?.closest(".language-picker");
  const code = picker?.querySelector("#lang-code");
  if (!code || picker.querySelector("#language-trigger") || select.selectedIndex < 0) return;
  if (!getComputedStyle(picker).getPropertyValue("--language-menu-ready")) return;

  const trigger = document.createElement("button");
  trigger.type = "button";
  trigger.id = "language-trigger";
  trigger.setAttribute("aria-haspopup", "menu");
  trigger.setAttribute("aria-expanded", "false");
  const menu = document.createElement("div");
  menu.id = "language-menu";
  menu.hidden = true;
  menu.setAttribute("role", "menu");
  const label = select.getAttribute("aria-label");
  menu.setAttribute("aria-label", label);
  trigger.setAttribute("aria-controls", menu.id);

  function close(restoreFocus = false) {
    if (menu.hidden) return;
    menu.hidden = true;
    trigger.setAttribute("aria-expanded", "false");
    if (restoreFocus) trigger.focus({ preventScroll: true });
  }

  const items = Array.from(select.options, (option) => {
    const item = document.createElement("button");
    item.type = "button";
    item.tabIndex = -1;
    item.dataset.language = option.value;
    item.lang = { pt: "pt-BR", zh: "zh-Hans" }[option.value] ?? option.value;
    item.setAttribute("role", "menuitemradio");
    item.append(flag(option.value), option.label);
    item.addEventListener("click", () => {
      close(true);
      if (select.value === option.value) return;
      select.value = option.value;
      select.dispatchEvent(new Event("change", { bubbles: true }));
    });
    return item;
  });

  function sync() {
    const active = select.selectedOptions[0];
    code.textContent = active.value.toUpperCase();
    trigger.setAttribute("aria-label", `${label} · ${active.label}`);
    trigger.replaceChildren(flag(active.value), code);
    for (const item of items) item.setAttribute("aria-checked", String(item.dataset.language === active.value));
  }

  function open(index) {
    menu.hidden = false;
    trigger.setAttribute("aria-expanded", "true");
    items[index].focus();
  }

  trigger.addEventListener("click", () => {
    if (menu.hidden) open(select.selectedIndex);
    else close(true);
  });
  trigger.addEventListener("keydown", (event) => {
    if (!["ArrowDown", "ArrowUp"].includes(event.key)) return;
    event.preventDefault();
    open(event.key === "ArrowDown" ? 0 : items.length - 1);
  });
  menu.addEventListener("keydown", (event) => {
    const { key } = event;
    if (key === "Tab" || key === "Escape") {
      if (key === "Escape") event.preventDefault();
      close(true);
      return;
    }
    const current = items.indexOf(event.target);
    const next = (current + 1) % items.length;
    const moves = {
      ArrowDown: next,
      ArrowUp: (current + items.length - 1) % items.length,
      Home: 0,
      End: items.length - 1,
    };
    if (Object.hasOwn(moves, key)) {
      event.preventDefault();
      items[moves[key]].focus();
    } else if (key.length === 1 && key !== " " && !event.ctrlKey && !event.altKey && !event.metaKey) {
      const ordered = items.slice(next).concat(items.slice(0, next));
      ordered.find((item) => item.textContent.toLowerCase().startsWith(key.toLowerCase()))?.focus();
    }
  });
  function dismissOutside(event) {
    if (!menu.hidden && !picker.contains(event.target)) close();
  }
  document.addEventListener("pointerdown", dismissOutside, true);
  document.addEventListener("focusin", dismissOutside);
  select.addEventListener("change", sync);
  sync();
  menu.append(...items);
  picker.append(trigger, selectChevron(), menu);
  picker.classList.add("has-language-menu");
  select.tabIndex = -1;
  select.setAttribute("aria-hidden", "true");
}

// Native controls stay in the form and remain the single source of truth. The
// floating list only exists while choosing, so resets and scripted changes work.
function mountSelectMenus() {
  if (!document.body || !getComputedStyle(document.body).getPropertyValue("--fw-select-ready")) return;
  const selector = "select:not(#language):not([multiple])";
  let opened;
  const prepare = (select) => {
    if (select.size > 1 || select.parentElement.classList.contains("fw-select")) return;
    const container = document.createElement("span");
    container.className = "fw-select";
    select.before(container);
    container.append(select, selectChevron());
    select.setAttribute("aria-expanded", "false");
  };
  document.querySelectorAll(selector).forEach(prepare);
  // The sort control moves between rows at the desktop breakpoint.
  new MutationObserver((records) => {
    for (const { target, addedNodes } of records) {
      if (target.tagName === "SELECT") {
        if (opened?.select === target) opened.close(true);
        continue;
      }
      if (target.classList?.contains("fw-select") && !target.querySelector("select")) target.remove();
      for (const node of addedNodes) {
        if (node.nodeType !== 1 || !node.isConnected || node.tagName === "OPTION") continue;
        if (node.matches(selector)) prepare(node);
        else if (node.childElementCount) node.querySelectorAll(selector).forEach(prepare);
      }
    }
    if (opened && (!opened.select.isConnected || opened.select.closest("[hidden]"))) opened.close();
  }).observe(document.body, { subtree: true, childList: true });

  function control(node) {
    return node.matches?.(".fw-select > select:enabled") && node.length && !matchMedia("(forced-colors: active)").matches;
  }
  document.addEventListener("mousedown", (event) => {
    if (event.button === 0 && control(event.target)) event.preventDefault();
  });
  document.addEventListener("click", (event) => {
    if (!control(event.target)) return;
    event.preventDefault();
    if (opened?.select === event.target) opened.close(true);
    else open(event.target, event.detail === 0);
  });
  document.addEventListener("keydown", (event) => {
    if (!control(event.target) || event.isComposing || event.metaKey || event.ctrlKey) return;
    if (!["Enter", " ", "ArrowDown", "ArrowUp"].includes(event.key)) return;
    event.preventDefault();
    if (!event.repeat) open(event.target, true);
  });

  function open(select, keyboard) {
    opened?.close();
    const lang = document.documentElement.lang.split("-")[0];
    const [find, none] = {
      ru: ["Поиск", "Ничего не найдено"], es: ["Buscar", "Sin resultados"],
      de: ["Suchen", "Keine Treffer"], fr: ["Rechercher", "Aucun résultat"],
      it: ["Cerca", "Nessun risultato"], pt: ["Pesquisar", "Nenhum resultado"],
      zh: ["搜索", "没有结果"],
    }[lang] ?? ["Search", "No results"];
    const label = select.getAttribute("aria-label") || select.labels?.[0]?.firstChild?.textContent || find;
    const popup = document.createElement("div");
    popup.className = "fw-select-popup";
    const list = document.createElement("div");
    list.id = "fw-select-list";
    list.setAttribute("role", "listbox");
    list.setAttribute("aria-label", label);
    list.tabIndex = -1;
    const status = document.createElement("div");
    status.setAttribute("role", "status");
    const search = document.createElement("input");
    search.type = "search";
    search.className = "fw-select-search";
    search.setAttribute("role", "combobox");
    search.setAttribute("aria-label", label);
    search.setAttribute("aria-autocomplete", "list");
    search.setAttribute("aria-expanded", "true");
    search.setAttribute("aria-controls", list.id);
    search.placeholder = find;
    search.autocomplete = "off";
    search.spellcheck = false;
    search.tabIndex = -1;
    const searchable = select.length > 9;
    if (searchable) popup.append(search);
    popup.append(list, status);
    const host = select.closest("dialog") || document.body;
    if (popup.showPopover) popup.popover = "manual";
    host.append(popup);
    popup.showPopover?.();
    select.setAttribute("aria-expanded", "true");
    select.setAttribute("aria-controls", list.id);
    const controller = new AbortController();
    const watch = (node, name, action, capture = false) =>
      node.addEventListener(name, action, { signal: controller.signal, capture });
    function close(restore = false) {
      controller.abort();
      opened = undefined;
      popup.remove();
      select.setAttribute("aria-expanded", "false");
      select.removeAttribute("aria-controls");
      if (restore && select.isConnected) select.focus({ preventScroll: true });
    }
    opened = { select, close };

    function position() {
      const view = window.visualViewport;
      const left = view?.offsetLeft || 0;
      const top = view?.offsetTop || 0;
      const width = view?.width || innerWidth;
      const height = view?.height || innerHeight;
      const box = select.getBoundingClientRect();
      if (!box.width || !box.height) return close();
      const below = top + height - box.bottom - 14;
      const above = box.top - top - 14;
      const up = below < 235 && above > below;
      const h = Math.min(358, height - 16, Math.max(180, up ? above : below));
      const w = Math.min(width - 16, Math.max(box.width, select.id === "showcase-page" ? 162 : 252));
      popup.style.width = `${w}px`;
      popup.style.maxHeight = `${h}px`;
      popup.style.left = `${Math.max(left + 8, Math.min(box.left, left + width - w - 8))}px`;
      const y = up ? box.top - popup.offsetHeight - 6 : box.bottom + 6;
      popup.style.top = `${Math.max(top + 8, Math.min(y, top + height - popup.offsetHeight - 8))}px`;
    }
    let matches = [];
    let active;
    function highlight(index) {
      active?.classList.remove("fw-select-active");
      active = list.children[index];
      for (const node of [search, list]) {
        if (active && document.activeElement === node) node.setAttribute("aria-activedescendant", active.id);
        else node.removeAttribute("aria-activedescendant");
      }
      if (!active) return;
      active.classList.add("fw-select-active");
      const top = active.offsetTop;
      const end = top + active.offsetHeight;
      if (top < list.scrollTop) list.scrollTop = top;
      else if (end > list.scrollTop + list.clientHeight) list.scrollTop = end - list.clientHeight;
    }
    function choose(index) {
      const option = matches[index];
      if (!option || !select.contains(option) || option.matches(":disabled") || select.disabled) return;
      close(true);
      if (option.selected) return;
      select.selectedIndex = option.index;
      for (const name of ["input", "change"]) select.dispatchEvent(new Event(name, { bubbles: true }));
    }
    function filter() {
      const term = search.value.trim().toLowerCase();
      matches = Array.from(select.options).filter((option) =>
        !option.hidden && !option.matches(":disabled") && option.label.toLowerCase().includes(term));
      list.replaceChildren(...matches.map((option, i) => {
        const row = document.createElement("div");
        row.id = `fw-select-option-${i}`;
        row.dataset.index = String(i);
        row.setAttribute("role", "option");
        row.setAttribute("aria-selected", String(option.selected));
        row.textContent = option.label;
        return row;
      }));
      status.textContent = matches.length ? "" : none;
      position();
      highlight(Math.max(0, matches.findIndex((option) => term ? option.label.toLowerCase() === term : option.selected)));
    }
    search.oninput = filter;
    search.onfocus = () => highlight(Number(active?.dataset.index || 0));
    list.onmousedown = (event) => event.preventDefault();
    list.onclick = (event) => {
      const option = event.target.closest("[role=option]");
      if (option) choose(Number(option.dataset.index));
    };
    popup.onkeydown = (event) => {
      if (event.isComposing || event.metaKey || event.ctrlKey || event.altKey) return;
      const { key } = event;
      const i = Number(active?.dataset.index || 0);
      if (key === "Tab") return close(true);
      const move = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: matches.length - 1 };
      if (key === "Escape") close(true);
      else if (key === "Enter" || (key === " " && event.target === list)) choose(i);
      else if (Object.hasOwn(move, key) && !(event.target === search && ["Home", "End"].includes(key))) {
        highlight(Math.max(0, Math.min(matches.length - 1, move[key])));
      } else if (key.length === 1 && event.target === list && !searchable) {
        const next = matches.slice(i + 1).concat(matches.slice(0, i + 1))
          .find((o) => o.label.toLowerCase().startsWith(key.toLowerCase()));
        if (next) highlight(matches.indexOf(next));
      } else return;
      event.stopPropagation();
      event.preventDefault();
    };
    function outside(event) {
      if (event.target !== select && !popup.contains(event.target)) close();
    }
    watch(document, "pointerdown", outside, true);
    watch(document, "focusin", outside);
    watch(select, "change", () => close());
    watch(window, "resize", position);
    watch(window, "hashchange", () => close());
    watch(document, "scroll", (event) => {
      if (!popup.contains(event.target)) position();
    }, true);
    if (host !== document.body) watch(host, "close", () => close());
    if (window.visualViewport) {
      watch(visualViewport, "resize", position);
      watch(visualViewport, "scroll", position);
    }
    (searchable && (keyboard || !matchMedia("(pointer: coarse)").matches) ? search : list)
      .focus({ preventScroll: true });
    filter();
  }
}
mountSelectMenus();
