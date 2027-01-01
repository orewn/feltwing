import { el } from "./art.js";

const labels = {
  en: [
    "Play offline", "Save games", "Check for updates", "Remove offline copy",
    "Save the games in this browser. The Android download needs internet.",
    "You can open Feltwing offline. Removing this copy keeps your progress.",
    "Checking game files…", "Check your connection and free space, then try again.",
    "Offline storage is unavailable in this browser.",
  ],
  ru: [
    "Игра без интернета", "Сохранить игры", "Проверить обновления", "Удалить офлайн-копию",
    "Сохраните игры в этом браузере. Для скачивания APK нужен интернет.",
    "Feltwing доступен без сети. Удаление копии сохранит прогресс.",
    "Проверяем файлы игр…", "Проверьте подключение и свободное место, затем повторите попытку.",
    "Браузер не разрешает сохранение для работы без сети.",
  ],
  es: [
    "Jugar sin conexión", "Guardar juegos", "Buscar actualizaciones", "Eliminar copia local",
    "Guarda los juegos en este navegador. La descarga de Android requiere internet.",
    "Feltwing funciona sin conexión. Al eliminar esta copia conservarás el progreso.",
    "Comprobando archivos…", "Comprueba la conexión y el espacio libre y vuelve a intentarlo.",
    "Este navegador no permite guardar juegos sin conexión.",
  ],
  de: [
    "Offline spielen", "Spiele speichern", "Updates suchen", "Offlinekopie löschen",
    "Speichere die Spiele in diesem Browser. Für den Android-Download brauchst du Internet.",
    "Feltwing ist offline verfügbar. Beim Löschen der Kopie bleibt dein Spielstand erhalten.",
    "Spieldateien werden geprüft…", "Prüfe Verbindung und Speicherplatz und versuche es erneut.",
    "Dieser Browser kann keine Offlinekopie speichern.",
  ],
  fr: [
    "Jouer hors ligne", "Enregistrer les jeux", "Rechercher des mises à jour", "Supprimer la copie",
    "Enregistrez les jeux dans ce navigateur. Le téléchargement Android nécessite Internet.",
    "Feltwing fonctionne hors ligne. Supprimer la copie conserve votre progression.",
    "Vérification des fichiers…", "Vérifiez la connexion et l’espace disponible, puis réessayez.",
    "Ce navigateur ne permet pas de conserver une copie hors ligne.",
  ],
  pt: [
    "Jogar sem internet", "Salvar jogos", "Buscar atualizações", "Remover cópia offline",
    "Salve os jogos neste navegador. Para baixar o aplicativo Android, é preciso ter internet.",
    "O Feltwing já funciona offline. Remover a cópia mantém seu progresso.",
    "Verificando os arquivos…", "Confira a conexão e o espaço livre e tente novamente.",
    "Este navegador não permite salvar uma cópia offline.",
  ],
  it: [
    "Gioca offline", "Salva i giochi", "Cerca aggiornamenti", "Elimina copia offline",
    "Salva i giochi in questo browser. Per scaricare l’app Android serve internet.",
    "Feltwing è disponibile offline. Eliminando la copia manterrai i tuoi progressi.",
    "Verifica dei file…", "Controlla la connessione e lo spazio libero, poi riprova.",
    "Questo browser non consente di salvare una copia offline.",
  ],
  zh: [
    "离线游玩", "保存游戏", "检查更新", "删除离线副本",
    "将游戏保存在此浏览器中。下载安卓应用需要联网。",
    "现可离线打开 Feltwing。删除离线副本会保留游戏进度。",
    "正在检查游戏文件…", "请检查网络连接和可用空间后重试。",
    "此浏览器无法保存离线副本。",
  ],
};

const root = new URL("./", import.meta.url);
const script = new URL("pages-worker.js", root).href;
const ownCache = /^feltwing\.pages\.offline\.[0-9a-f]{64}$/;
let operation;

async function current() {
  const registration = await navigator.serviceWorker.getRegistration(root.href);
  if (!registration) return null;
  const workers = [registration.installing, registration.waiting, registration.active];
  if (registration.scope !== root.href || workers.some((w) => w && w.scriptURL !== script)) {
    throw new Error("Scope already in use");
  }
  return registration;
}

function activated(registration) {
  const worker = registration.installing || registration.waiting || registration.active;
  if (!worker) throw new Error("No active worker");
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => finish(false), 130000);
    function finish(ready) {
      clearTimeout(timer);
      worker.removeEventListener("statechange", check);
      if (ready) resolve(worker);
      else reject(new Error("Offline installation failed"));
    }
    function check() {
      if (worker.state === "activated") finish(true);
      if (worker.state === "redundant") finish(false);
    }
    worker.addEventListener("statechange", check);
    check();
  });
}

async function verify(registration, repair = false) {
  const worker = await activated(registration);
  return new Promise((resolve, reject) => {
    const { port1, port2 } = new MessageChannel();
    const timer = setTimeout(() => {
      port1.close();
      reject(new Error("Offline check timed out"));
    }, repair ? 130000 : 10000);
    port1.onmessage = ({ data }) => {
      clearTimeout(timer);
      port1.close();
      resolve(data === true);
    };
    worker.postMessage(repair ? "repair" : "status", [port2]);
  });
}

async function save() {
  let registration = await current();
  // A failed replacement can leave registration.active pointing at a healthy
  // older worker. Verify the revision requested by the explicit update too.
  let requested;
  if (registration) {
    const response = await fetch(script, { cache: "no-store", redirect: "error", credentials: "omit" });
    if (!response.ok) throw new Error("Worker unavailable");
    const version = (await response.text()).match(/^const version = "([0-9a-f]{64})";$/m)?.[1];
    if (!version) throw new Error("Unknown worker revision");
    requested = `feltwing.pages.offline.${version}`;
    await registration.update();
  } else registration = await navigator.serviceWorker.register(script, { scope: root.href, updateViaCache: "none" });
  if (!(await verify(registration, true)) || (requested && !(await caches.has(requested))))
    throw new Error("Incomplete cache");
}

async function clearCopy() {
  const registration = await current();
  if (registration) await registration.unregister();
  if (await current()) throw new Error("Registration is still active");
  const keys = (await caches.keys()).filter((key) => ownCache.test(key));
  await Promise.all(keys.map((key) => caches.delete(key)));
}

export function cacheControls(box, lang) {
  const [title, install, update, remove, info, saved, checking, error, blocked] = labels[lang] ?? labels.en;
  const status = el("p");
  status.id = "offline-status";
  status.setAttribute("role", "status");
  const action = el("button", "secondary", install);
  const clear = el("button", "quiet", remove);
  action.type = clear.type = "button";
  action.id = "offline-action";
  clear.id = "offline-remove";
  const buttons = el("div", "download");
  buttons.append(action, clear);
  box.append(el("h3", "", title), status, buttons);
  function show(state, message) {
    status.dataset.state = state;
    status.textContent = message;
  }
  async function refresh(task) {
    const focus = buttons.contains(document.activeElement);
    action.disabled = clear.disabled = true;
    show("busy", checking);
    let failed = false;
    try {
      if (!operation && task) operation = task().finally(() => { operation = null; });
      await operation;
    } catch {
      failed = true;
    }
    try {
      if (!window.isSecureContext || root.pathname !== "/feltwing/" || !navigator.serviceWorker || !window.caches)
        throw new Error("Unsupported");
      const registration = await current();
      const ready = registration && await verify(registration);
      action.textContent = ready ? update : install;
      clear.hidden = !registration && !(await caches.keys()).some((key) => ownCache.test(key));
      if (failed || (registration && !ready)) show("error", error);
      else if (ready) show("ready", saved);
      else show("off", info);
      action.disabled = clear.disabled = false;
      if (focus && document.activeElement === document.body) action.focus({ preventScroll: true });
    } catch {
      buttons.hidden = true;
      show("unavailable", blocked);
    }
  }
  // WebKit may scroll the modal between pointerdown and pointerup when
  // focus leaves the sticky close button. Keep the pressed target in place.
  for (const button of [action, clear]) {
    button.addEventListener("pointerdown", (event) => {
      if (!event.isPrimary || event.button !== 0 || button.disabled) return;
      event.preventDefault();
      button.focus({ preventScroll: true });
    });
  }
  action.onclick = () => refresh(save);
  clear.onclick = () => refresh(clearCopy);
  clear.hidden = true;
  refresh();
}
