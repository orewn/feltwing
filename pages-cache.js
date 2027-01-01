import { el } from "./art.js?v=5f36cf7a5d082f17";

const labels = {
  en: [
    "Offline catalog", "Save catalog", "Check for updates", "Remove offline copy",
    "Save the catalog to browse it offline. Studio demos require internet access.",
    "Catalog saved. Studio demos open online. Removing this copy keeps your favorites and history.",
    "Checking catalog files…", "Check your connection and free space, then try again.",
    "Offline storage is unavailable in this browser.",
  ],
  ru: [
    "Каталог без интернета", "Сохранить каталог", "Проверить обновления", "Удалить офлайн-копию",
    "Сохраните каталог для просмотра без сети. Для демо студий нужен интернет.",
    "Каталог сохранён. Демо студий работают только онлайн. Если удалить копию, избранное и история останутся.",
    "Проверяем файлы каталога…", "Проверьте подключение и свободное место, затем повторите попытку.",
    "Браузер не разрешает сохранение для работы без сети.",
  ],
  es: [
    "Catálogo sin conexión", "Guardar catálogo", "Buscar actualizaciones", "Eliminar copia local",
    "Guarda el catálogo para consultarlo sin conexión. Las demos de los estudios requieren internet.",
    "Catálogo guardado. Las demos requieren internet. Al eliminar la copia conservarás tus favoritos y el historial.",
    "Comprobando archivos…", "Comprueba la conexión y el espacio libre y vuelve a intentarlo.",
    "Este navegador no permite guardar el catálogo sin conexión.",
  ],
  de: [
    "Offline-Katalog", "Katalog speichern", "Updates suchen", "Offlinekopie löschen",
    "Speichere den Katalog zum Offline-Stöbern. Für Demos der Studios brauchst du Internet.",
    "Katalog gespeichert. Demos laufen nur online. Wenn du die Kopie löschst, bleiben Favoriten und Verlauf erhalten.",
    "Katalogdateien werden geprüft…", "Prüfe Verbindung und Speicherplatz und versuche es erneut.",
    "Dieser Browser kann keine Offlinekopie speichern.",
  ],
  fr: [
    "Catalogue hors ligne", "Enregistrer le catalogue", "Rechercher des mises à jour", "Supprimer la copie",
    "Enregistrez le catalogue pour le consulter hors ligne. Les démos des studios nécessitent Internet.",
    "Catalogue enregistré. Les démos restent en ligne. Si vous supprimez la copie, vous gardez vos favoris et votre historique.",
    "Vérification des fichiers…", "Vérifiez la connexion et l’espace disponible, puis réessayez.",
    "Ce navigateur ne permet pas de conserver une copie hors ligne.",
  ],
  pt: [
    "Catálogo offline", "Salvar catálogo", "Buscar atualizações", "Remover cópia offline",
    "Salve o catálogo para consultar sem internet. As demos dos estúdios exigem conexão.",
    "Catálogo salvo. As demos só funcionam online. Se remover a cópia, você mantém os favoritos e o histórico.",
    "Verificando os arquivos…", "Confira a conexão e o espaço livre e tente novamente.",
    "Este navegador não permite salvar uma cópia offline.",
  ],
  it: [
    "Catalogo offline", "Salva catalogo", "Cerca aggiornamenti", "Elimina copia offline",
    "Salva il catalogo per consultarlo offline. Le demo degli studi richiedono una connessione a Internet.",
    "Catalogo salvato. Le demo funzionano solo online. Se elimini la copia, manterrai i preferiti e la cronologia.",
    "Verifica dei file…", "Controlla la connessione e lo spazio libero, poi riprova.",
    "Questo browser non consente di salvare una copia offline.",
  ],
  zh: [
    "离线目录", "保存目录", "检查更新", "删除离线副本",
    "保存游戏目录后可离线浏览。工作室的试玩版需要联网。",
    "目录已保存。试玩仍需联网。删除离线副本后，收藏和历史记录会保留。",
    "正在检查目录文件…", "请检查网络连接和可用空间后重试。",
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
