import { lang, locale, t } from "./labels.js";
import { el } from "./art.js";

export const standalone = true;
const copy = {
  ru: [
    "На телефон",
    "Скачать APK",
    "Игры на устройстве",
    "Сбросить фильтры",
    "36 игр без интернета. Баланс и история хранятся только в приложении. При удалении приложения или его данных они исчезнут.",
    "Android 8 или новее. Обновите Android System WebView и откройте скачанный файл. Устанавливайте только проверенную сборку.",
    "Откройте защищённую ссылку с компьютера в Safari и введите код. Выберите «Поделиться» → «На экран Домой», включите «Открывать как веб-приложение» и нажмите «Добавить».",
    "Оставьте сервер на компьютере включённым. Оба устройства должны быть в одной частной сети. Для нового кода нажмите Enter в окне сервера.",
    "В автономной версии доступен гостевой профиль без входа и синхронизации.",
  ],
  en: [
    "Get the app",
    "Download APK",
    "On this device",
    "Reset filters",
    "36 games offline. Your balance and history stay in this app. Removing the app or clearing its data will erase them.",
    "Android 8 or later. Update Android System WebView and open the downloaded file. Install only verified builds.",
    "Open the secure link from your computer in Safari and enter the code. Choose Share → Add to Home Screen, enable Open as Web App and tap Add.",
    "Keep the computer server running and both devices on the same private network. Press Enter in the server window for a new code.",
    "Offline play uses a guest profile without sign-in or sync.",
  ],
  es: [
    "Aplicación",
    "Descargar APK",
    "En este dispositivo",
    "Quitar filtros",
    "36 juegos sin conexión. El saldo y el historial solo se guardan en la aplicación. Se perderán al borrarla o eliminar sus datos.",
    "Android 8 o posterior. Actualiza Android System WebView y abre el archivo descargado. Instala solo versiones verificadas.",
    "Abre en Safari el enlace seguro del ordenador e introduce el código. Pulsa Compartir → Añadir a pantalla de inicio, activa Abrir como app web y pulsa Añadir.",
    "Mantén el servidor encendido y los dos dispositivos en la misma red privada. Pulsa Intro en la ventana del servidor para obtener otro código.",
    "Sin conexión se usa un perfil de invitado sin inicio de sesión ni sincronización.",
  ],
  de: [
    "Mobile App",
    "APK laden",
    "Auf diesem Gerät",
    "Filter zurücksetzen",
    "36 Spiele offline. Guthaben und Verlauf sind nur in der App gespeichert. Wenn du die App oder ihre Daten löschst, gehen sie verloren.",
    "Ab Android 8. Aktualisiere Android System WebView und öffne die heruntergeladene Datei. Installiere nur geprüfte Versionen.",
    "Öffne den sicheren Link vom Computer in Safari und gib den Code ein. Wähle Teilen → Zum Home-Bildschirm, aktiviere Als Web-App öffnen und tippe auf Hinzufügen.",
    "Lass den Server laufen. Beide Geräte müssen im selben privaten Netzwerk sein. Drücke im Serverfenster die Eingabetaste für einen neuen Code.",
    "Offline spielst du als Gast ohne Anmeldung oder Synchronisierung.",
  ],
  fr: [
    "Sur mobile",
    "Télécharger l’APK",
    "Sur cet appareil",
    "Effacer les filtres",
    "36 jeux hors ligne. Le solde et l’historique restent dans l’app. Ils disparaissent si vous effacez l’app ou ses données.",
    "Android 8 ou plus récent. Mettez à jour Android System WebView et ouvrez le fichier téléchargé. Installez uniquement une version vérifiée.",
    "Ouvrez le lien sécurisé de l’ordinateur dans Safari et saisissez le code. Touchez Partager → Sur l’écran d’accueil, activez Ouvrir comme app web puis touchez Ajouter.",
    "Gardez le serveur allumé et les deux appareils sur le même réseau privé. Appuyez sur Entrée dans la fenêtre du serveur pour un nouveau code.",
    "Hors ligne, vous jouez en tant qu’invité, sans connexion au compte ni synchronisation.",
  ],
  zh: [
    "手机应用",
    "下载 APK",
    "本机游戏",
    "重置筛选",
    "36 款离线游戏。积分余额和历史记录仅保存在应用中。卸载应用或清除数据后，记录将丢失。",
    "需要 Android 8 或更高版本。请更新 Android System WebView 并打开下载的文件。仅安装经过验证的版本。",
    "在 Safari 中打开电脑提供的安全链接并输入配对码。轻点“分享”→“添加到主屏幕”，开启“作为网页 App 打开”，然后轻点“添加”。",
    "保持电脑服务器运行，两台设备需连接同一专用网络。在服务器窗口按回车键可获取新配对码。",
    "离线模式使用本机访客资料，无需登录，无法同步。",
  ],
  pt: [
    "No celular",
    "Baixar APK",
    "Neste dispositivo",
    "Limpar filtros",
    "36 jogos offline. O saldo e o histórico ficam apenas no app. Ao remover o app ou limpar os dados, você perde os dois.",
    "Android 8 ou superior. Atualize o Android System WebView e abra o arquivo baixado. Instale apenas versões verificadas.",
    "Abra o link seguro do computador no Safari e digite o código. Toque em Compartilhar → Adicionar à Tela de Início, ative Abrir como App da Web e toque em Adicionar.",
    "Mantenha o servidor ligado e os dois dispositivos na mesma rede privada. Pressione Enter na janela do servidor para obter um novo código.",
    "O modo offline usa um perfil de convidado sem login nem sincronização.",
  ],
  it: [
    "App mobile",
    "Scarica APK",
    "Su questo dispositivo",
    "Azzera filtri",
    "36 giochi offline. Saldo e cronologia restano nell’app. Se elimini l’app o cancelli i dati, li perderai.",
    "Android 8 o successivo. Aggiorna Android System WebView e apri il file scaricato. Installa solo versioni verificate.",
    "Apri il link sicuro del computer in Safari e inserisci il codice. Scegli Condividi → Aggiungi alla schermata Home, attiva Apri come app web e tocca Aggiungi.",
    "Mantieni il server acceso ed entrambi i dispositivi sulla stessa rete privata. Premi Invio nella finestra del server per un nuovo codice.",
    "Offline usi un profilo ospite senza accesso né sincronizzazione.",
  ],
};

const browserText = {"ru": ["Гость в этом браузере. Вход и синхронизация с ПК недоступны.", "Баланс, лимиты и история хранятся в браузере. Очистка данных сайта удалит их.", "Откройте эту страницу в Safari. Нажмите «Поделиться» → «На экран Домой» → «Добавить». Для запуска нужен интернет."], "en": ["You’re playing as a guest in this browser. There’s no sign-in or PC sync.", "Your balance, limits and history stay in this browser. Clearing site data deletes them.", "Open this page in Safari. Choose Share → Add to Home Screen → Add. An internet connection is required."], "es": ["Juegas como invitado en este navegador, sin inicio de sesión ni sincronización con el PC.", "El saldo, los límites y el historial se guardan en el navegador. Si borras los datos del sitio, los perderás.", "Abre esta página en Safari. Pulsa Compartir → Añadir a pantalla de inicio → Añadir. Necesitas conexión a internet."], "de": ["Du spielst als Gast in diesem Browser. Es gibt keine Anmeldung oder PC-Synchronisierung.", "Guthaben, Limits und Verlauf bleiben in diesem Browser. Wenn du die Websitedaten löschst, gehen sie verloren.", "Öffne diese Seite in Safari. Tippe auf Teilen → Zum Home-Bildschirm → Hinzufügen. Du brauchst eine Internetverbindung."], "fr": ["Vous jouez en tant qu’invité dans ce navigateur, sans compte ni synchronisation avec un PC.", "Le solde, les limites et l’historique restent dans ce navigateur. Effacer les données du site les supprime.", "Ouvrez cette page dans Safari. Touchez Partager → Sur l’écran d’accueil → Ajouter. Une connexion Internet est nécessaire."], "pt": ["Você joga como visitante neste navegador, sem login nem sincronização com o PC.", "Saldo, limites e histórico ficam neste navegador. Limpar os dados do site apaga essas informações.", "Abra esta página no Safari. Toque em Compartilhar → Adicionar à Tela de Início → Adicionar. É preciso ter acesso à internet."], "it": ["Giochi come ospite in questo browser, senza accesso o sincronizzazione con il PC.", "Saldo, limiti e cronologia restano in questo browser. Se cancelli i dati del sito, li perderai.", "Apri questa pagina in Safari. Tocca Condividi → Aggiungi alla schermata Home → Aggiungi. Serve una connessione Internet."], "zh": ["你正在此浏览器中以访客身份游玩。无法登录或与电脑同步。", "余额、限额和历史记录保存在此浏览器中。清除网站数据会将其删除。", "在 Safari 中打开此页面，依次轻点“分享”→“添加到主屏幕”→“添加”。打开游戏需要联网。"]};
export const [install,download,device,reset,apkSaved,requirements] = copy[lang];
export const [guest,saved,safari] = browserText[lang];
const network = saved;

export async function showInstall(show) {
  const box = el("section", "app-info");
  const action = el("div", "download", t("Подождите…"));
  action.setAttribute("role", "status");
  const android = [el("h3", "", "Android"), el("p", "", apkSaved), action, el("p", "", requirements)];
  const apple = [el("h3", "", "iPhone / iPad · Safari"), el("p", "", safari), el("p", "", network)];
  const touchMac = navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent);
  const ios = touchMac || /iPhone|iPad|iPod/.test(navigator.userAgent);
  box.append(...(ios ? [...apple, ...android] : [...android, ...apple]));
  show(install, box);
  try {
    const response = await fetch("./downloads/android.json", { signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error("unavailable");
    const { version, size, sha256 } = await response.json();
    if (
      !/^\d+\.\d+\.\d+$/.test(version) ||
      !Number.isSafeInteger(size) ||
      size <= 0 ||
      !/^[a-f0-9]{64}$/.test(sha256)
    )
      throw new Error("metadata");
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
    action.textContent = t("Сервис временно недоступен.");
    const retry = el("button", "secondary", t("Повторить"));
    retry.onclick = () => showInstall(show);
    action.append(retry);
  }
}
