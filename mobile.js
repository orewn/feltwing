import { lang, locale, t } from "./labels.js?v=d74feca1485fc168";
import { el } from "./art.js?v=d74feca1485fc168";

export const standalone = true;
const copy = {
  ru: [
    "На телефон",
    "Скачать APK",
    "Игры на устройстве",
    "Сбросить фильтры",
    "В APK — 36 игр Feltwing без интернета. Демо сторонних студий в пакет не входят. Баланс и история хранятся в приложении. При удалении приложения или его данных они исчезнут.",
    "Android 8 или новее. Обновите Android System WebView и откройте скачанный файл. Устанавливайте только проверенную сборку.",
    "Откройте защищённую ссылку с компьютера и введите код.",
    "Оставьте сервер на компьютере включённым. Оба устройства должны быть в одной частной сети. Для нового кода нажмите Enter в окне сервера.",
    "В автономной версии доступен гостевой профиль без входа и синхронизации.",
  ],
  en: [
    "Get the app",
    "Download APK",
    "On this device",
    "Reset filters",
    "The APK includes 36 offline games by Feltwing. Other studios’ demos are available only on the web. Your balance and history stay in this app. Removing the app or clearing its data will erase them.",
    "Android 8 or later. Update Android System WebView and open the downloaded file. Install only verified builds.",
    "Open the secure link from your computer and enter the code.",
    "Keep the computer server running and both devices on the same private network. Press Enter in the server window for a new code.",
    "Offline play uses a guest profile without sign-in or sync.",
  ],
  es: [
    "Aplicación",
    "Descargar APK",
    "En este dispositivo",
    "Quitar filtros",
    "El APK incluye 36 juegos de Feltwing sin conexión. Las demos de otros estudios solo están en la web. El saldo y el historial se guardan en la aplicación. Se perderán al borrarla o eliminar sus datos.",
    "Android 8 o posterior. Actualiza Android System WebView y abre el archivo descargado. Instala solo versiones verificadas.",
    "Abre el enlace seguro del ordenador e introduce el código.",
    "Mantén el servidor encendido y los dos dispositivos en la misma red privada. Pulsa Intro en la ventana del servidor para obtener otro código.",
    "Sin conexión se usa un perfil de invitado sin inicio de sesión ni sincronización.",
  ],
  de: [
    "Mobile App",
    "APK laden",
    "Auf diesem Gerät",
    "Filter zurücksetzen",
    "Die APK enthält 36 Offline-Spiele von Feltwing. Demos anderer Studios gibt es nur im Web. Guthaben und Verlauf bleiben in der App. Wenn du die App oder ihre Daten löschst, gehen sie verloren.",
    "Ab Android 8. Aktualisiere Android System WebView und öffne die heruntergeladene Datei. Installiere nur geprüfte Versionen.",
    "Öffne den sicheren Link vom Computer und gib den Code ein.",
    "Lass den Server laufen. Beide Geräte müssen im selben privaten Netzwerk sein. Drücke im Serverfenster die Eingabetaste für einen neuen Code.",
    "Offline spielst du als Gast ohne Anmeldung oder Synchronisierung.",
  ],
  fr: [
    "Sur mobile",
    "Télécharger l’APK",
    "Sur cet appareil",
    "Effacer les filtres",
    "L’APK contient 36 jeux Feltwing hors ligne. Les démos des autres studios sont réservées à la version web. Le solde et l’historique restent dans l’app. Ils disparaissent si vous effacez l’app ou ses données.",
    "Android 8 ou plus récent. Mettez à jour Android System WebView et ouvrez le fichier téléchargé. Installez uniquement une version vérifiée.",
    "Ouvrez le lien sécurisé de l’ordinateur et saisissez le code.",
    "Gardez le serveur allumé et les deux appareils sur le même réseau privé. Appuyez sur Entrée dans la fenêtre du serveur pour un nouveau code.",
    "Hors ligne, vous jouez en tant qu’invité, sans connexion au compte ni synchronisation.",
  ],
  zh: [
    "手机应用",
    "下载 APK",
    "本机游戏",
    "重置筛选",
    "APK 包含 36 款 Feltwing 自研离线游戏。其他工作室的试玩版仅在网页版提供。积分余额和历史记录仅保存在应用中，卸载应用或清除数据后将丢失。",
    "需要 Android 8 或更高版本。请更新 Android System WebView 并打开下载的文件。仅安装经过验证的版本。",
    "打开电脑提供的安全链接并输入配对码。",
    "保持电脑服务器运行，两台设备需连接同一专用网络。在服务器窗口按回车键可获取新配对码。",
    "离线模式使用本机访客资料，无需登录，无法同步。",
  ],
  pt: [
    "No celular",
    "Baixar APK",
    "Neste dispositivo",
    "Limpar filtros",
    "O APK inclui 36 jogos offline da Feltwing. As demos de outros estúdios só estão disponíveis na versão web. O saldo e o histórico ficam no app. Ao remover o app ou limpar os dados, você perde os dois.",
    "Android 8 ou superior. Atualize o Android System WebView e abra o arquivo baixado. Instale apenas versões verificadas.",
    "Abra o link seguro do computador e digite o código.",
    "Mantenha o servidor ligado e os dois dispositivos na mesma rede privada. Pressione Enter na janela do servidor para obter um novo código.",
    "O modo offline usa um perfil de convidado sem login nem sincronização.",
  ],
  it: [
    "App mobile",
    "Scarica APK",
    "Su questo dispositivo",
    "Azzera filtri",
    "L’APK include 36 giochi offline di Feltwing. Le demo degli altri studi sono disponibili solo sul web. Saldo e cronologia restano nell’app. Se elimini l’app o cancelli i dati, li perderai.",
    "Android 8 o successivo. Aggiorna Android System WebView e apri il file scaricato. Installa solo versioni verificate.",
    "Apri il link sicuro del computer e inserisci il codice.",
    "Mantieni il server acceso ed entrambi i dispositivi sulla stessa rete privata. Premi Invio nella finestra del server per un nuovo codice.",
    "Offline usi un profilo ospite senza accesso né sincronizzazione.",
  ],
};
// The Pages build supplies its local guest labels and offline controls here.
const browserText = {"ru": ["Гостевой профиль без входа и синхронизации с ПК. Демо открываются на сайтах студий и используют отдельный баланс.", "Баланс Feltwing, лимиты, избранное и история хранятся в этом браузере. Очистка данных сайта удалит их."], "en": ["Guest profile without sign-in or PC sync. Demos open on studio websites and use a separate balance.", "Your Feltwing balance, limits, favorites and history stay in this browser. Clearing site data deletes them."], "es": ["Perfil de invitado sin inicio de sesión ni sincronización con el PC. Las demos se abren en las webs de los estudios y usan un saldo aparte.", "El saldo de Feltwing, los límites, los favoritos y el historial se guardan en este navegador. Si borras los datos del sitio, los perderás."], "de": ["Gastprofil ohne Anmeldung oder PC-Synchronisierung. Demos öffnen sich auf den Websites der Studios und nutzen ein eigenes Guthaben.", "Dein Feltwing-Guthaben, deine Limits, Favoriten und dein Verlauf bleiben in diesem Browser. Wenn du die Websitedaten löschst, gehen sie verloren."], "fr": ["Profil invité sans connexion à un compte ni synchronisation avec un PC. Les démos s’ouvrent sur les sites des studios avec un solde distinct.", "Le solde Feltwing, les limites, les favoris et l’historique restent dans ce navigateur. Effacer les données du site les supprime."], "pt": ["Perfil de visitante sem login nem sincronização com o PC. As demos abrem nos sites dos estúdios e usam um saldo separado.", "O saldo da Feltwing, os limites, os favoritos e o histórico ficam neste navegador. Limpar os dados do site apaga essas informações."], "it": ["Profilo ospite senza accesso né sincronizzazione con il PC. Le demo si aprono sui siti degli studi e usano un saldo separato.", "Il saldo Feltwing, i limiti, i preferiti e la cronologia restano in questo browser. Se cancelli i dati del sito, li perderai."], "zh": ["访客资料无需登录，无法与电脑同步。试玩版会在工作室网站上打开，使用单独的余额。", "Feltwing 积分余额、限额、收藏和历史记录保存在此浏览器中。清除网站数据会将其删除。"]}[lang];
import {cacheControls} from "./pages-cache.js?v=d74feca1485fc168";
const [installLabel, download, device, reset, apkSaved, requirements, pairing, network, apkGuest] = copy[lang];
export { download, device, reset };
export const [guest, saved] = browserText ?? [apkGuest, apkSaved];

const guides = {
  ru: [
    "Установить веб-приложение", "Feltwing уже установлен", "Приложение",
    "В Safari нажмите «Поделиться». Кнопка может быть в меню страницы.",
    "Выберите «На экран „Домой“». Если пункта нет, откройте «Править действия».",
    "Включите «Открывать как веб-приложение», если есть такой переключатель, и нажмите «Добавить».",
    "Откройте сайт в Chrome. Нажмите ⋮ рядом с адресом.",
    "Выберите установку или добавление на главный экран и подтвердите.",
    "Откройте Feltwing с главного экрана и сохраните каталог в этом окне. Для демо на сайтах студий нужен интернет.",
    "Для загрузки APK нужно подключение к интернету.",
  ],
  en: [
    "Install web app", "Feltwing is installed", "App settings",
    "In Safari, tap Share. You may find it in the page menu.",
    "Choose Add to Home Screen. If it’s missing, check Edit Actions.",
    "Turn on Open as Web App if shown, then tap Add.",
    "Open the site in Chrome. Tap ⋮ next to the address.",
    "Choose Install or Add to Home screen and confirm.",
    "Open Feltwing from your Home Screen and save the catalog here. Demos on studio websites require internet access.",
    "Connect to the internet to download the APK.",
  ],
  es: [
    "Instalar aplicación web", "Feltwing está instalado", "Ajustes de la app",
    "En Safari, toca Compartir. Puede estar en el menú de la página.",
    "Elige Añadir a pantalla de inicio. Si no aparece, busca Editar acciones.",
    "Activa Abrir como app web si aparece y toca Añadir.",
    "Abre el sitio en Chrome. Toca ⋮ junto a la dirección.",
    "Elige Instalar o Añadir a pantalla de inicio y confirma.",
    "Abre Feltwing desde la pantalla de inicio y guarda el catálogo aquí. Las demos en los sitios de los estudios requieren internet.",
    "Conéctate a internet para descargar el APK.",
  ],
  de: [
    "Web-App installieren", "Feltwing ist installiert", "App-Einstellungen",
    "Tippe in Safari auf Teilen. Die Option findest du auch im Seitenmenü.",
    "Wähle Zum Home-Bildschirm. Fehlt der Eintrag, öffne Aktionen bearbeiten.",
    "Aktiviere Als Web-App öffnen, sofern verfügbar, und tippe auf Hinzufügen.",
    "Öffne die Seite in Chrome. Tippe neben der Adresse auf ⋮.",
    "Wähle Installieren oder Zum Startbildschirm hinzufügen und bestätige.",
    "Öffne Feltwing über den Home-Bildschirm und speichere hier den Katalog. Für Demos auf den Websites der Studios brauchst du Internet.",
    "Für den APK-Download brauchst du Internet.",
  ],
  fr: [
    "Installer l’app web", "Feltwing est installé", "Réglages de l’app",
    "Dans Safari, touchez Partager. Cette option peut se trouver dans le menu de la page.",
    "Choisissez Sur l’écran d’accueil. Si l’option manque, ouvrez Modifier les actions.",
    "Activez Ouvrir comme app web si possible, puis touchez Ajouter.",
    "Ouvrez le site dans Chrome. Touchez ⋮ près de l’adresse.",
    "Choisissez Installer ou Ajouter à l’écran d’accueil et confirmez.",
    "Ouvrez Feltwing depuis l’écran d’accueil et enregistrez le catalogue ici. Les démos sur les sites des studios nécessitent une connexion Internet.",
    "Une connexion Internet est nécessaire pour télécharger l’APK.",
  ],
  zh: [
    "安装网页应用", "已安装 Feltwing", "应用设置",
    "在 Safari 浏览器中轻点“分享”，此按钮可能在页面菜单中。",
    "选择“添加到主屏幕”。若没有此选项，请查看“编辑操作”。",
    "如果看到“作为网页 App 打开”，请将它开启，然后轻点“添加”。",
    "用 Chrome 打开网站，轻点地址栏旁的 ⋮。",
    "选择“安装”或“添加到主屏幕”并确认。",
    "从主屏幕打开 Feltwing，在这里保存游戏目录。试玩需联网访问工作室网站。",
    "下载 APK 需要连接互联网。",
  ],
  pt: [
    "Instalar app da Web", "Feltwing já está instalado", "Ajustes do app",
    "No Safari, toque em Compartilhar. A opção pode estar no menu da página.",
    "Selecione Adicionar à Tela de Início. Se não aparecer, toque em Editar Ações.",
    "Ative Abrir como App da Web se disponível e toque em Adicionar.",
    "Abra o site no Chrome. Toque em ⋮ ao lado do endereço.",
    "Escolha Instalar ou Adicionar à tela inicial e confirme.",
    "Abra o Feltwing pela tela de início e salve o catálogo aqui. As demos nos sites dos estúdios exigem conexão com a internet.",
    "Conecte-se à internet para baixar o APK.",
  ],
  it: [
    "Installa l’app web", "Feltwing è installato", "Impostazioni app",
    "In Safari tocca Condividi. Potresti trovarlo nel menu della pagina.",
    "Scegli Aggiungi alla schermata Home. Se manca, apri Modifica azioni.",
    "Attiva Apri come app web, se disponibile, e tocca Aggiungi.",
    "Apri il sito in Chrome. Tocca ⋮ accanto all’indirizzo.",
    "Seleziona Installa o Aggiungi a schermata Home e conferma.",
    "Apri Feltwing dalla schermata Home e salva qui il catalogo. Per le demo sui siti degli studi serve una connessione a Internet.",
    "Per scaricare l’APK serve una connessione a Internet.",
  ],
};
const [promptLabel, installedLabel, settings, share, add, open, menu, confirm, offlineTip, connect] = guides[lang];
const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
  (navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent));
const android = /Android/.test(navigator.userAgent);
let installed = navigator.standalone === true || matchMedia("(display-mode: standalone)").matches;
export const install = installed ? settings : installLabel;
let offer;

if (cacheControls && !ios) {
  window.addEventListener("beforeinstallprompt", (event) => {
    if (installed || typeof event.prompt !== "function") return;
    event.preventDefault();
    offer = event;
    const button = document.getElementById("web-install");
    if (button) button.hidden = false;
  });
  window.addEventListener("appinstalled", () => {
    installed = true;
    offer = null;
    const trigger = document.getElementById("install");
    if (trigger) {
      const glyph = trigger.querySelector(".icon");
      trigger.replaceChildren(...(glyph ? [glyph, settings] : [settings]));
    }
    document.querySelector(".app-info .web-guide")?.replaceChildren(installedMessage());
  });
}

function installedMessage() {
  const status = el("p", "installed", installedLabel);
  status.setAttribute("role", "status");
  return status;
}

function steps(label, ...lines) {
  const list = el("ol", "install-steps");
  for (const line of lines) list.append(el("li", "", line));
  return [el("h3", "", label), list];
}

function webGuide() {
  const guide = el("section", "web-guide");
  if (installed) {
    guide.append(installedMessage());
    return guide;
  }
  if (!ios && cacheControls) {
    const button = el("button", "primary", promptLabel);
    button.id = "web-install";
    button.type = "button";
    button.hidden = !offer;
    button.onclick = async () => {
      if (!offer) return;
      const event = offer;
      offer = null;
      button.hidden = true;
      try {
        await event.prompt();
        await event.userChoice;
      } catch {
        // An expired or rejected offer leaves the manual steps available.
        if (guide.isConnected) guide.querySelector("h3")?.scrollIntoView({ block: "center" });
      }
    };
    guide.append(button);
  }
  if (!cacheControls) guide.append(el("p", "", pairing));
  if (!android) guide.append(...steps("iPhone / iPad · Safari", share, add, open));
  if (!ios) guide.append(...steps("Android · Chrome", menu, confirm));
  guide.append(el("p", "install-tip", cacheControls ? offlineTip : network));
  return guide;
}

export async function showInstall(show) {
  const box = el("section", "app-info");
  const identity = el("div", "app-identity");
  const mark = el("img");
  mark.src = "./icon-180.png";
  mark.alt = "";
  mark.width = mark.height = 40;
  identity.append(mark, el("strong", "", `Feltwing · ${t("Демо 21+")}`));
  const guide = webGuide();
  const web = el("section", "web-installation");
  web.append(guide);
  if (cacheControls) cacheControls(web, lang);
  box.append(web);
  // Public iPhone and iPad visitors only need Safari. A paired PC session
  // also supports transferring the Android package over its private link.
  const hasApk = !ios || !cacheControls;
  const action = el("div", "download apk-download");
  action.setAttribute("role", "status");
  if (hasApk) {
    const apk = el("section", "apk-installation");
    apk.append(el("h3", "", "Android · APK"), el("p", "", apkSaved), action, el("p", "", requirements));
    if (ios || installed || (android && cacheControls)) box.append(apk);
    else box.prepend(apk);
  }
  box.prepend(identity);
  show(installed ? settings : installLabel, box);
  if (hasApk) await loadApk(action);
}

async function loadApk(action) {
  action.textContent = t("Подождите…");
  try {
    const response = await fetch("./downloads/android.json", {
      mode: "same-origin",
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error("unavailable");
    const { version, size, sha256 } = await response.json();
    if (
      typeof version !== "string" || !/^\d{1,6}\.\d{1,6}\.\d{1,6}$/.test(version) ||
      !Number.isSafeInteger(size) || size <= 0 ||
      typeof sha256 !== "string" || !/^[a-f0-9]{64}$/.test(sha256)
    ) throw new Error("metadata");
    const link = el(
      "a",
      "primary",
      `${download} · ${(size / 1000000).toLocaleString(locale, { maximumFractionDigits: 2 })} MB`,
    );
    link.download = "Feltwing.apk";
    link.href = "./downloads/Feltwing.apk";
    const details = el("details");
    details.append(el("summary", "", `v${version} · SHA-256`), el("code", "", sha256));
    action.replaceChildren(link, details);
  } catch {
    const retry = el("button", "secondary", t("Повторить"));
    retry.type = "button";
    retry.onclick = () => loadApk(action);
    action.replaceChildren(el("p", "", navigator.onLine ? t("Сервис временно недоступен.") : connect), retry);
  }
}
