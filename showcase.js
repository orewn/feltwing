import { el, icon } from "./art.js?v=67d11b7c0b80bb78";

import { studioPage, coverSize } from "./studio-pages.js?v=67d11b7c0b80bb78";

// The catalogue distinguishes a studio page from an actual public demo URL.
const playLabels = {
  ru: ["Запустить демо", "Страницы студий", "Студия", "Игра откроется на сайте студии с отдельным тестовым балансом. Доступ зависит от региона.", "Играть в Feltwing", "Тестовый баланс", "Каталог", "У каждой студии свои условия. Кредиты Feltwing действуют только в наших играх."],
  en: ["Play demo", "Studio pages", "Studio", "Opens on the studio’s site with a separate test balance. Availability varies by region.", "Play on Feltwing", "Test balance", "Catalogue", "Studio terms apply. Feltwing credits work only in our games."],
  de: ["Demo spielen", "Studioseiten", "Studio", "Das Spiel öffnet sich je nach Region beim Studio mit eigenem Testguthaben.", "Auf Feltwing spielen", "Testguthaben", "Katalog", "Es gelten die Regeln der Studios. Feltwing-Guthaben gilt nur für unsere Spiele."],
  es: ["Jugar demo", "Páginas de estudios", "Estudio", "Se abre en la web del estudio con un saldo de prueba aparte, según la región.", "Jugar en Feltwing", "Saldo de prueba", "Catálogo", "Rigen las condiciones del estudio. Los créditos de Feltwing solo sirven en nuestros juegos."],
  fr: ["Jouer à la démo", "Sites des studios", "Studio", "Le jeu s’ouvre chez le studio avec un solde de démo distinct selon la région.", "Jouer sur Feltwing", "Solde de démo", "Catalogue", "Les conditions du studio s’appliquent. Les crédits Feltwing sont réservés à nos jeux."],
  pt: ["Jogar demo", "Sites dos estúdios", "Estúdio", "O jogo abre no site do estúdio com saldo de teste separado, conforme a região.", "Jogar no Feltwing", "Saldo de teste", "Catálogo", "Valem as regras do estúdio. Créditos Feltwing só funcionam nos nossos jogos."],
  it: ["Gioca alla demo", "Siti degli studi", "Studio", "Il gioco si apre sul sito dello studio con saldo di prova separato, ove disponibile.", "Gioca su Feltwing", "Saldo di prova", "Catalogo", "Si applicano le condizioni dello studio. I crediti Feltwing valgono solo nei nostri giochi."],
  zh: ["试玩游戏", "工作室网站", "工作室", "游戏在工作室网站打开，使用独立的试玩余额，具体取决于地区。", "在 Feltwing 上玩", "试玩余额", "目录", "适用各工作室的条款。Feltwing 积分仅用于本站游戏。"],
};

const studioInstructions = {
  ru: "На сайте студии нажмите «{button}». У игры свой тестовый баланс. Доступ зависит от региона.",
  en: "Choose “{button}” on the studio site. The game uses separate test credits and may be unavailable in your region.",
  de: "Auf der Studioseite „{button}“ wählen. Eigenes Testguthaben. Die Verfügbarkeit hängt von der Region ab.",
  es: "Pulsa «{button}» en la web del estudio. El saldo de prueba es independiente. La disponibilidad varía según la región.",
  fr: "Choisissez « {button} » sur le site du studio. Le solde de démo est distinct. La disponibilité dépend de votre région.",
  pt: "Selecione “{button}” no site do estúdio. O saldo de teste é separado. A disponibilidade depende da região.",
  it: "Seleziona “{button}” sul sito dello studio. Il saldo di prova è separato. La disponibilità varia in base alla zona.",
  zh: "在工作室网站上选择“{button}”。试玩余额单独计算，可用性取决于所在地区。",
};

const sessionLabels = {
  ru: ["Проверяем доступ…", "Открыть демо", "Ссылка действует один раз.", "Демо сейчас недоступно. Закройте окно и попробуйте позже.", "Срок ссылки истёк.", "Ссылка использована."],
  en: ["Checking access…", "Open demo", "This link works once.", "Demo unavailable. Close this window and try later.", "This link has expired.", "Link used."],
  es: ["Comprobando el acceso…", "Abrir demo", "El enlace es de un solo uso.", "Demo no disponible. Cierra la ventana e inténtalo más tarde.", "El enlace ha caducado.", "Enlace usado."],
  de: ["Zugriff wird geprüft…", "Demo öffnen", "Der Link gilt einmal.", "Demo nicht verfügbar. Schließe das Fenster und versuche es später.", "Der Link ist abgelaufen.", "Link verwendet."],
  fr: ["Vérification de l’accès…", "Ouvrir la démo", "Ce lien est à usage unique.", "Démo indisponible. Fermez cette fenêtre et réessayez plus tard.", "Ce lien a expiré.", "Lien utilisé."],
  zh: ["正在检查访问权限…", "打开试玩", "此链接仅可使用一次。", "暂时无法试玩。请关闭窗口，稍后重试。", "链接已过期。", "链接已使用。"],
  pt: ["Verificando acesso…", "Abrir demo", "Este link só funciona uma vez.", "Demo indisponível. Feche esta janela e tente mais tarde.", "O link expirou.", "Link usado."],
  it: ["Verifica dell’accesso…", "Apri demo", "Questo link funziona una sola volta.", "Demo non disponibile. Chiudi la finestra e riprova più tardi.", "Il link è scaduto.", "Link utilizzato."],
};

const studioLabels = {
  ru: [
    "Демо у студии",
    "Демо",
    "На сайте студии можно попробовать игру. Доступ зависит от региона. В Feltwing игра не подключена.",
    "Вы перейдёте на сайт студии в новой вкладке. Действуют её правила и ограничения. Баланс и история Feltwing останутся здесь.",
    "Мне есть 21 год · Перейти",
    "Переход недоступен. Проверьте подключение, паузу и дневной лимит.",
  ],
  en: [
    "Studio demos",
    "Demo",
    "Try the game on the studio’s website where available. It isn’t connected to Feltwing.",
    "The studio’s website will open in a new tab. Local restrictions and the studio’s terms apply. Your Feltwing balance and history stay here.",
    "I’m 21 or older · Continue",
    "Unavailable. Check your connection, time-out and daily limit.",
  ],
  es: [
    "Demos del estudio",
    "Demo",
    "Prueba el juego en la web del estudio si está disponible en tu región. No está conectado a Feltwing.",
    "El sitio del estudio se abrirá en otra pestaña. Se aplican sus condiciones y restricciones locales. El saldo y el historial de Feltwing se quedan aquí.",
    "Tengo 21 años o más · Continuar",
    "No disponible. Revisa tu conexión, pausa y límite diario.",
  ],
  de: [
    "Studio-Demos",
    "Demo",
    "Je nach Region kannst du das Spiel beim Studio ausprobieren. Es ist nicht mit Feltwing verbunden.",
    "Die Studioseite öffnet sich in einem neuen Tab. Es gelten die dortigen Bedingungen und Beschränkungen. Guthaben und Verlauf von Feltwing bleiben hier.",
    "Ich bin mindestens 21 · Weiter",
    "Nicht verfügbar. Prüfe Verbindung, Pause und Tageslimit.",
  ],
  fr: [
    "Démos des studios",
    "Démo",
    "Selon votre région, essayez le jeu sur le site du studio. Il n’est pas connecté à Feltwing.",
    "Le site du studio s’ouvrira dans un nouvel onglet. Ses conditions et les restrictions locales s’appliquent. Votre solde et votre historique Feltwing restent ici.",
    "J’ai 21 ans ou plus · Continuer",
    "Indisponible. Vérifiez la connexion, la pause et la limite quotidienne.",
  ],
  zh: [
    "工作室试玩",
    "试玩",
    "可前往工作室网站试玩，实际可用性取决于地区。该游戏尚未接入 Feltwing。",
    "工作室网站将在新标签页中打开。请遵守当地限制及工作室规则。Feltwing 余额和记录将保留在这里。",
    "我已年满 21 岁 · 继续",
    "暂时不可用。请检查网络、暂停状态和每日限额。",
  ],
  pt: [
    "Demos dos estúdios",
    "Demo",
    "Teste o jogo no site do estúdio, conforme a região. Ele não está conectado ao Feltwing.",
    "O site do estúdio abrirá em outra aba. Valem os termos do estúdio e as restrições locais. O saldo e o histórico do Feltwing ficam aqui.",
    "Tenho 21 anos ou mais · Continuar",
    "Indisponível. Confira sua conexão, pausa e limite diário.",
  ],
  it: [
    "Demo degli studi",
    "Demo",
    "Se disponibile nella tua zona, prova il gioco sul sito dello studio. Il gioco non è collegato a Feltwing.",
    "Il sito dello studio si aprirà in un’altra scheda. Si applicano le sue regole e le restrizioni locali. Saldo e cronologia di Feltwing restano qui.",
    "Ho almeno 21 anni · Continua",
    "Non disponibile. Verifica connessione, pausa e limite giornaliero.",
  ],
};

// The isolated catalogue has no dependency on the game engine or the session API.
const translations = {
  ru: [
    "Витрина студий",
    "К демоиграм",
    "Только просмотр",
    "Игры не подключены. Просмотр не расходует кредиты.",
    "Название или студия",
    "Все студии",
    "Все игры",
    "Слоты",
    "С ведущими",
    "Настольные",
    "Моментальные",
    "Другие",
    "Сбросить",
    "Не нашли игр. Измените запрос или фильтры.",
    "Загружаем каталог…",
    "Каталог не загрузился. Обновите страницу.",
    "Назад",
    "Далее",
    "Показать все",
    "Другие игры студии",
    "Найдено",
    "Страница",
    "По названию",
    "Подборка",
  ],
  en: [
    "Studio catalogue",
    "Back to demos",
    "Preview only",
    "These games aren’t connected. Browsing costs no credits.",
    "Game or studio",
    "All studios",
    "All games",
    "Slots",
    "Live dealers",
    "Table games",
    "Instant",
    "Other",
    "Reset",
    "No results. Try a different search or filter.",
    "Loading catalogue…",
    "Couldn’t load the catalogue. Reload this page.",
    "Previous",
    "Next",
    "View all",
    "More from this studio",
    "Results",
    "Page",
    "By title",
    "Featured",
  ],
  es: [
    "Catálogo de estudios",
    "Volver a las demos",
    "Solo vista previa",
    "Estos juegos no están conectados. Consultarlos no consume créditos.",
    "Juego o estudio",
    "Todos los estudios",
    "Todos los juegos",
    "Slots",
    "En vivo",
    "De mesa",
    "Instantáneos",
    "Otros",
    "Restablecer",
    "Sin resultados. Cambia la búsqueda o los filtros.",
    "Cargando catálogo…",
    "No se pudo cargar el catálogo. Recarga la página.",
    "Anterior",
    "Siguiente",
    "Ver todos",
    "Más de este estudio",
    "Resultados",
    "Página",
    "Por título",
    "Selección",
  ],
  de: [
    "Studiokatalog",
    "Zu den Demos",
    "Nur Vorschau",
    "Diese Spiele sind nicht angeschlossen. Die Vorschau kostet keine Credits.",
    "Spiel oder Studio",
    "Alle Studios",
    "Alle Spiele",
    "Slots",
    "Live-Spiele",
    "Tischspiele",
    "Sofortspiele",
    "Sonstige",
    "Zurücksetzen",
    "Keine Treffer. Ändere die Suche oder die Filter.",
    "Katalog wird geladen…",
    "Katalog konnte nicht geladen werden. Seite neu laden.",
    "Zurück",
    "Weiter",
    "Alle ansehen",
    "Mehr von diesem Studio",
    "Treffer",
    "Seite",
    "Nach Titel",
    "Auswahl",
  ],
  fr: [
    "Catalogue des studios",
    "Retour aux démos",
    "Aperçu seul",
    "Ces jeux ne sont pas connectés. L’aperçu ne coûte aucun crédit.",
    "Jeu ou studio",
    "Tous les studios",
    "Tous les jeux",
    "Machines à sous",
    "En direct",
    "Jeux de table",
    "Jeux instantanés",
    "Autres",
    "Réinitialiser",
    "Aucun résultat. Modifiez la recherche ou les filtres.",
    "Chargement du catalogue…",
    "Chargement impossible. Actualisez la page.",
    "Précédent",
    "Suivant",
    "Tout voir",
    "Autres jeux du studio",
    "Résultats",
    "Page",
    "Par titre",
    "Sélection",
  ],
  zh: [
    "游戏工作室目录",
    "返回试玩",
    "仅供预览",
    "这些游戏尚未接入。预览不会消耗积分。",
    "游戏或工作室",
    "全部工作室",
    "全部游戏",
    "老虎机",
    "真人游戏",
    "桌上游戏",
    "即时游戏",
    "其他",
    "重置",
    "没有结果。请更换搜索词或筛选条件。",
    "正在加载目录…",
    "目录加载失败，请刷新页面。",
    "上一页",
    "下一页",
    "查看全部",
    "该工作室的更多游戏",
    "搜索结果",
    "页码",
    "按名称排序",
    "精选",
  ],
  pt: [
    "Catálogo de estúdios",
    "Voltar às demos",
    "Apenas prévia",
    "Estes jogos não estão conectados. Ver a prévia não consome créditos.",
    "Jogo ou estúdio",
    "Todos os estúdios",
    "Todos os jogos",
    "Slots",
    "Ao vivo",
    "De mesa",
    "Instantâneos",
    "Outros",
    "Limpar",
    "Sem resultados. Mude a busca ou os filtros.",
    "Carregando catálogo…",
    "Falha ao carregar. Recarregue a página.",
    "Anterior",
    "Próxima",
    "Ver todos",
    "Mais deste estúdio",
    "Resultados",
    "Página",
    "Por título",
    "Seleção",
  ],
  it: [
    "Catalogo degli studi",
    "Torna alle demo",
    "Solo anteprima",
    "Questi giochi non sono collegati. L’anteprima non consuma crediti.",
    "Gioco o studio",
    "Tutti gli studi",
    "Tutti i giochi",
    "Slot",
    "Dal vivo",
    "Da tavolo",
    "Istantanei",
    "Altri",
    "Azzera",
    "Nessun risultato. Cambia la ricerca o i filtri.",
    "Caricamento catalogo…",
    "Catalogo non disponibile. Ricarica la pagina.",
    "Indietro",
    "Avanti",
    "Vedi tutti",
    "Altro da questo studio",
    "Risultati",
    "Pagina",
    "Per titolo",
    "Selezione",
  ],
};
const galleryText = {
  ru: ["Главная", "Иллюстрация Feltwing", "Обложка студии", "Демо открываются на сайтах студий с отдельным тестовым балансом. Доступ зависит от региона."],
  en: ["Home", "Feltwing illustration", "Studio artwork", "Demos open on studio sites with a separate test balance. Availability varies by region."],
  de: ["Start", "Illustration von Feltwing", "Cover des Studios", "Demos laufen beim Studio mit eigenem Testguthaben. Die Verfügbarkeit ist regional unterschiedlich."],
  fr: ["Accueil", "Illustration Feltwing", "Visuel du studio", "Les démos s’ouvrent chez le studio avec un solde virtuel distinct, selon la région."],
  es: ["Inicio", "Ilustración de Feltwing", "Portada del estudio", "Las demos se abren en el sitio del estudio con saldo de prueba independiente, según la región."],
  pt: ["Início", "Ilustração Feltwing", "Capa do estúdio", "As demos abrem no site do estúdio com saldo de teste próprio, conforme a região."],
  it: ["Home", "Illustrazione Feltwing", "Copertina dello studio", "Le demo si aprono sul sito dello studio con un saldo di prova separato, in base alla regione."],
  zh: ["首页", "Feltwing 插画", "工作室封面", "演示游戏使用工作室网站的独立测试余额，开放情况视地区而定。"],
};
// Catalogue artwork is independent of the studio. Slots are indexed row-major in
// six 4×4 sheets. Bind the lead titles explicitly so filtering never changes art.
const leadArt = new Map([
  "Gates of Olympus", "Big Bass Bonanza", "Book of Dead", "Sugar Rush",
  "Crazy Time", "Starburst", "Sweet Bonanza", "Wanted Dead Or a Wild",
  "Starlight Princess", "Lightning Roulette", "Aztec Clusters", "Fruit Party",
  "Book of Shadows", "Funky Time", "Iron Bank", "Chicken Rush",
].map((name, i) => [name, i]));
const subjects = [
  [/lightning roulette|auto roulette/i, 9], [/roulette/i, 37, 9], [/wheel|crazy time/i, 4],
  [/poker|blackjack|black jack|hold.em/i, 34, 38], [/baccarat|punto|card|solitaire/i, 38, 34],
  [/dice|craps|sic bo/i, 36], [/keno|bingo|lotto|lottery/i, 35], [/plinko|pins\b/i, 39],
  [/rocket|crash|jet\b/i, 41, 40], [/aviat|plane|flight|pilot/i, 40], [/soccer|football|penalty/i, 42],
  [/dragon/i, 16, 59], [/buffalo|bison/i, 18], [/wolf|wolves/i, 19], [/tiger/i, 26],
  [/\bpigg?|piggy/i, 27], [/snake|cobra|serpent|python/i, 50], [/horse|stallion|mustang/i, 54, 31],
  [/rooster|chicken|hen\b/i, 15], [/flamingo|tropic|beach/i, 55], [/cats?\b|kitty|kitten/i, 56],
  [/panda/i, 57], [/dog|puppy|hound/i, 58], [/elephant|mammoth/i, 60], [/phoenix/i, 63],
  [/shark/i, 82], [/panther|jaguar/i, 84], [/butterfly/i, 87], [/eagle|falcon/i, 93],
  [/bass|fish|angler/i, 1], [/pearl|oyster|mermaid/i, 74], [/sea\b|ocean|reef|coral|island/i, 88, 29],
  [/pirate|corsair/i, 48, 29], [/ship|sail|seas\b/i, 29], [/viking|nordic|asgard|valhalla|thor\b/i, 83],
  [/sparta|gladiator|roman|warrior/i, 49], [/sword|knight|excalibur|blade/i, 22],
  [/zeus|hades|poseidon|god of/i, 71], [/olymp|temple|rome|athena/i, 0, 71],
  [/aztec|inca\b|maya/i, 10, 73], [/book|tome|scroll/i, 2, 12], [/pharaoh|anubis|cleopatra/i, 20],
  [/nile|pyramid|egypt|mumm|desert|sahara/i, 76, 20], [/buddha/i, 79], [/china|chinese|lantern|lunar|panda|fu \b/i, 77, 59],
  [/wizard|merlin|sorcer|witch|magic/i, 61, 12], [/genie|lamp|arab|persia|sultan/i, 80],
  [/queen|princess|goddess|lady|empress/i, 8], [/royal|king|crown|prince/i, 25, 70], [/castle|fortress/i, 70],
  [/santa|christmas|xmas/i, 21, 23], [/snow|ice\b|frozen|frost|winter/i, 69],
  [/pumpkin|hallow|spooky|ghost/i, 51], [/skull|muertos|mexico|fiesta|dead/i, 67, 48],
  [/joker|jester|mask|clown|circus|carnival/i, 94], [/love|heart|valentine/i, 75],
  [/cowboy|wild west|sheriff|bandit|outlaw|wanted|guns/i, 7], [/train\b|express/i, 43],
  [/race|racing|cars?\b|speed/i, 89], [/disco|dance|party|funk|music|rock n/i, 13],
  [/vegas|city|neon|miami|cyber/i, 78], [/space|cosmic|galaxy|planet|alien|astro/i, 90],
  [/moon|night|midnight/i, 85, 53], [/sun\b|solar|zodiac/i, 86], [/star/i, 5, 86],
  [/cherr/i, 64], [/chilli|chili|pepper/i, 65], [/berr/i, 66], [/sugar|gummy|sweet|candy|bonbon/i, 3, 6],
  [/fruit|watermelon|lemon|juicy/i, 11, 64, 66], [/bell/i, 23], [/luck|clover|irish|leprechaun|rainbow/i, 30, 91, 31],
  [/clock|time|watch/i, 53], [/bank|vault|safe\b/i, 14, 45], [/key\b|door|lock\b/i, 81],
  [/chest|treasure|riches/i, 72, 62], [/diamond/i, 24], [/ruby|gem|jewel|stone|crystal|mine/i, 68, 5, 95, 24],
  [/lightning|thunder|electric|storm|volcan/i, 28], [/firework|festival|blast/i, 92],
  [/fire|flame|burn|hot|blaz|inferno/i, 52, 95, 28], [/seven|777|\b7\b/i, 32, 44],
  [/jackpot|reel|spin|slot/i, 44, 32, 4], [/cash|money|dollar|bucks/i, 45, 17],
  [/coin|gold|fortune|wealth/i, 17, 72, 46, 62], [/cup|trophy|champion/i, 47],
];
const genericArt = {
  live: [4, 13, 33, 78, 94], table: [33, 34, 38, 47],
  instant: [17, 24, 28, 39, 41, 47, 78, 92],
  slots: [5, 12, 17, 22, 24, 25, 28, 32, 44, 46, 47, 53, 62, 68, 70, 72, 78, 81, 85, 86, 92, 95],
};
function illustration(item, eager) {
  const seed = Number.parseInt(item.id.slice(-8), 16);
  let code = leadArt.get(item.title);
  if (code === undefined) {
    const choice = subjects.find(([match]) => match.test(item.title));
    const pool = genericArt[item.category] ?? genericArt.slots;
    code = choice ? choice[1 + seed % (choice.length - 1)] : pool[seed % pool.length];
  }
  const frame = el("span", "preview-art studio-print catalogue-print");
  frame.dataset.poster = String(code);
  frame.setAttribute("aria-hidden", "true");
  const img = el("img", `poster-sheet col-${code % 4} row-${Math.floor(code / 4) % 4}`);
  img.alt = "";
  img.width = 1024;
  img.height = 1536;
  img.decoding = "async";
  img.loading = eager ? "eager" : "lazy";
  img.addEventListener("error", () => {
    const mark = svg("svg", { viewBox: "0 0 240 150", focusable: "false", class: "poster-mark" });
    mark.append(svg("use", { href: "./motifs.svg#gem", width: 240, height: 150 }));
    img.replaceWith(mark);
  }, { once: true });
  img.src = `./posters-${Math.floor(code / 16)}.webp`;
  const longest = Math.max(...item.title.split(/\s+/).map(word => word.length));
  const size = item.title.length > 32 || longest > 13 ? "small" : item.title.length > 18 || longest > 9 ? "medium" : "large";
  frame.append(img, el("span", `poster-type ${size}`, item.title));
  return frame;
}
function svg(tag, attrs) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [name, value] of Object.entries(attrs)) node.setAttribute(name, value);
  return node;
}
function picture(item, eager = false, credit) {
  const source = item.cover && /^preview-[\da-f]{64}\.webp$/.test(item.cover);
  if (credit) credit.textContent = source ? credit.dataset.studio : credit.dataset.art;
  if (!source) return illustration(item, eager);
  const frame = el("span", "preview-art studio-print");
  frame.setAttribute("aria-hidden", "true");
  const img = el("img");
  img.alt = "";
  [img.width, img.height] = coverSize(item.id);
  img.loading = eager ? "eager" : "lazy";
  img.decoding = "async";
  if (eager) img.fetchPriority = "high";
  img.addEventListener("error", () => {
    if (credit) credit.textContent = credit.dataset.art;
    frame.replaceWith(illustration(item, eager));
  }, { once: true });
  frame.append(img);
  img.src = `./${item.cover}`;
  return frame;
}
function direction(kind) {
  const graphic = svg("svg", {
    class: `fw-arrow fw-${kind}`,
    viewBox: "0 0 24 24",
    "aria-hidden": "true",
    focusable: "false",
    fill: "none",
    stroke: "currentColor",
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    "stroke-width": 1.9,
  });
  const d = kind === "exit"
    ? "M5 19 19 5M8 5h11v11"
    : kind === "play"
    ? "M6 5.2Q6 3.6 7.6 4.4L20 11.3Q21 12 20 12.7L7.6 19.6Q6 20.4 6 18.8Z"
    : "M3 12h17M13 5l7 7-7 7";
  graphic.append(svg("path", { d }));
  return graphic;
}

function element(tag, id, label) {
  const node = el(tag, "", label);
  node.id = id;
  return node;
}
function action(id, label, click) {
  const node = element("button", id, label);
  node.type = "button";
  node.onclick = click;
  return node;
}
function select(id, label) {
  const node = element("select", id);
  node.setAttribute("aria-label", label);
  node.add(new Option(label, ""));
  return node;
}
function fold(s) {
  return s
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]/gu, "");
}
const discoveryLabels = {
  ru: ["Сортировка", "По студии", "Избранное", "Искать в витрине"],
  en: ["Sort by", "Studio", "Favorites", "Search studio catalogue"],
  es: ["Ordenar", "Por estudio", "Favoritos", "Buscar en el catálogo"],
  fr: ["Trier par", "Par studio", "Favoris", "Chercher dans le catalogue"],
  de: ["Sortieren", "Nach Studio", "Favoriten", "Im Katalog suchen"],
  pt: ["Ordenar", "Por estúdio", "Favoritos", "Pesquisar no catálogo"],
  it: ["Ordina", "Per studio", "Preferiti", "Cerca nel catalogo"],
  zh: ["排序", "按工作室", "收藏", "在目录中搜索"],
};
const studioHeadings = {
  ru: "Игры студий", en: "Studio games", es: "Juegos de estudios", de: "Studiospiele",
  fr: "Jeux des studios", it: "Giochi degli studi", pt: "Jogos de estúdios", zh: "工作室游戏",
};
// Editorial order, independent of user activity and of whether a link is available in this client.
const picks = [
  "Gates of Olympus", "Book of Dead", "Starburst", "Clover Craze", "Rocket Dice", "Iron Bank 2",
  "1429 Uncharted Seas", "Wanted Dead Or a Wild", "4 Winter Moons", "Avalon Gold", "10 Flaming Bisons",
  "12 Zodiacs", "Book of Shadows",
];

export function mountShowcase({ studiosOnly, guestReady, localTitle, lang, locale, show, mayVisit, requestStudio, showTiles, retryText }) {
  const [homeLabel, illustrationCredit, studioCredit, demoNote] = galleryText[lang];
  const [sortText, studioText, savedText, findMore] = discoveryLabels[lang];
  const collator = new Intl.Collator(locale, { numeric: true });
  const saved = new Set();
  const savedPrefix = "feltwing.studio.saved.";
  const pinned = action("showcase-favorites", savedText, () => {
    pinned.setAttribute("aria-pressed", String(pinned.getAttribute("aria-pressed") !== "true"));
    filter();
  });
  pinned.prepend(icon("star"));
  pinned.setAttribute("aria-pressed", "false");
  function compare(a, b, mode) {
    const titleOrder = collator.compare(a.title, b.title);
    if (mode === "studio") return collator.compare(a.provider, b.provider) || titleOrder;
    return mode === "reverse" ? -titleOrder : titleOrder;
  }
  const [demosText, badgeText, availableText, outside, confirm, blocked] = studioLabels[lang];
  const [playDemo, pagesText, pageBadge, separate, playLocal, testBalance, catalogueLabel, studioNote] = playLabels[lang];
  const browser = location.origin !== "https://appassets.androidplatform.net";
  const [
    title,
    back,
    ,
    notice,
    searchText,
    allStudios,
    allGames,
    slots,
    live,
    table,
    instant,
    other,
    resetText,
    emptyText,
    loading,
    error,
    prevText,
    nextText,
    allText,
    more,
    results,
    pageText,
    alphabetical,
    featured,
  ] = translations[lang];
  const kinds = { slots, live, table, instant, other };
  const format = new Intl.NumberFormat(locale).format;
  const pageSize = 20;
  const lobby = document.querySelector("#lobby");
  const bar = el("div", "studio-bar");
  const shelves = element("section", "studio-shelves");
  const panel = element("section", "showcase");
  panel.setAttribute("aria-labelledby", "showcase-title");
  panel.hidden = true;
  const heading = element("div", "showcase-title", title);
  heading.prepend(icon("grid"));
  heading.setAttribute("role", "heading");
  heading.setAttribute("aria-level", "1");
  heading.tabIndex = -1;
  const close = action("showcase-close", studiosOnly ? homeLabel : back, () => {
    location.hash = "lobby";
  });
  close.prepend(direction("back"));
  const intro = el("div", "studio-intro");
  intro.append(heading, el("span", "studio-note", catalogueLabel), close);
  const filters = el("div", "studio-filters");
  const query = element("input", "showcase-search");
  query.type = "search";
  query.maxLength = 128;
  query.placeholder = searchText;
  query.setAttribute("aria-label", searchText);
  query.setAttribute("aria-keyshortcuts", "/");
  const field = el("label", "studio-query");
  field.append(icon("search"), query);
  const provider = select("showcase-provider", allStudios);
  let studioNames = [];
  let showingDemoStudios = false;
  const demoCounts = new Map();
  function showStudios(demoOnly) {
    if (showingDemoStudios === demoOnly) return;
    showingDemoStudios = demoOnly;
    const previous = provider.value;
    const names = demoOnly ? studioNames.filter((name) => demoCounts.has(name)) : studioNames;
    provider.replaceChildren(new Option(allStudios, ""), ...names.map((name) =>
      new Option(demoOnly ? `${name} · ${format(demoCounts.get(name))}` : name, name),
    ));
    provider.value = names.includes(previous) ? previous : "";
  }
  const category = select("showcase-category", allGames);
  function orderSelector(id) {
    const selector = select(id, featured);
    selector.setAttribute("aria-label", sortText);
    selector.add(new Option(`A–Z · ${alphabetical}`, "title"));
    selector.add(new Option(`Z–A · ${alphabetical}`, "reverse"));
    selector.add(new Option(studioText, "studio"));
    return selector;
  }
  const order = orderSelector("showcase-order");
  const localOrder = orderSelector("lobby-order");
  localOrder.onchange = showTiles;
  const sortBar = el("div", "lobby-sort");
  const sortLabel = el("label", "", sortText);
  sortLabel.htmlFor = "lobby-order";
  const localSearch = lobby.querySelector("#search");
  const searchMore = action("studio-match", "", () => go("", "", localSearch.value));
  const clearLocal = action("lobby-reset", resetText, () => {
    for (const node of lobby.querySelectorAll(".filters input,.filters select")) node.value = "";
    lobby.querySelector("#favorites").setAttribute("aria-pressed", "false");
    localOrder.value = "";
    showTiles();
    localSearch.focus();
  });
  searchMore.hidden = clearLocal.hidden = true;
  sortBar.append(sortLabel, localOrder, clearLocal, searchMore);
  lobby.querySelector("#tiles").before(sortBar);
  const controls = lobby.querySelector(".filters");
  const desktop = window.matchMedia("(min-width:901px)");
  function positionOrder() {
    if (desktop.matches) controls.querySelector("#favorites").before(localOrder);
    else sortLabel.after(localOrder);
    sortLabel.hidden = desktop.matches;
  }
  positionOrder();
  desktop.addEventListener("change", positionOrder);
  function matches() {
    const terms = localSearch.value.split(/\s+/).map(fold).filter(Boolean);
    const count = terms.length
      ? rows.filter((r) => terms.every((term) => r.search.includes(term))).length
      : 0;
    searchMore.hidden = !count;
    if (count) searchMore.replaceChildren(`${findMore} ${format(count)}`, direction("forward"));
  }
  function arrange(visible, catalog, active) {
    const mode = localOrder.value;
    if (mode) {
      const spec = (tile) => catalog[tile.querySelector("a").hash.slice(1)];
      visible.sort((a, b) => compare(spec(a), spec(b), mode));
    }
    clearLocal.hidden = (!mode && !active) || !visible.length;
    lobby.classList.toggle("narrowed", active);
    matches();
  }
  const reset = action("showcase-reset", resetText, () => {
    clear();
    query.focus();
  });
  filters.append(field, category, provider, order, reset);
  const tools = el("div", "studio-toolbar");
  const demos = action("showcase-demos", demosText, () => {
    resetLaunch();
    demos.setAttribute("aria-pressed", String(demos.getAttribute("aria-pressed") !== "true"));
    filter();
  });
  demos.hidden = true;
  const summary = element("p", "showcase-count", loading);
  const direct = action("showcase-playable", playDemo, () => {
    if (direct.getAttribute("aria-pressed")==="true") resetLaunch();
    else {
      demos.setAttribute("aria-pressed","false");
      direct.setAttribute("aria-pressed","true");
      showStudios(true);
      history.replaceState(null,"","#demos");
    }
    markRoute();
    filter();
  });
  function resetLaunch() {
    showStudios(false);
    direct.setAttribute("aria-pressed", "false");
    if (location.hash === "#demos") {
      history.replaceState(null,"","#showcase");
      markRoute();
    }
  }
  direct.hidden = true;
  tools.append(summary, pinned, demos, direct);
  summary.setAttribute("role", "status");
  const grid = element("div", "showcase-grid");
  grid.className = "studio-grid";
  const empty = element("p", "showcase-empty", emptyText);
  const pager = el("div", "studio-pages");
  const previous = action("showcase-prev", prevText, () => advance(-1));
  const next = action("showcase-next", nextText, () => advance(1));
  previous.prepend(direction("back"));
  next.append(direction("forward"));
  const position = el("span");
  const jump = element("select", "showcase-page");
  jump.setAttribute("aria-label", pageText);
  jump.onchange = () => advance(jump.selectedIndex - page);
  const pageCount = el("span");
  position.append(pageText, jump, pageCount);
  pager.append(previous, position, next);
  empty.hidden = pager.hidden = filters.hidden = true;
  panel.append(intro, el("p", "studio-caption", studiosOnly ? demoNote : studioNote), filters, tools, grid, empty, pager);
  const spotlight = element("section", "home-studios");
  spotlight.setAttribute("aria-labelledby", "home-title");
  const caption = element(studiosOnly ? "h1" : "h2", "home-title", studioHeadings[lang]);
  const picker = select("home-provider", featured);
  picker.setAttribute("aria-label", allStudios);
  const full = action("home-all", "", () => go("", picker.value));
  const selection = element("div", "home-grid");
  selection.className = "studio-grid";
  const progress = element("span", "home-progress", loading);
  progress.setAttribute("role", "status");
  const prior = action("home-prev", "", null);
  const after = action("home-next", "", null);
  for (const [button, label] of [[prior, prevText], [after, nextText]]) {
    button.setAttribute("aria-label", label);
    button.setAttribute("aria-controls", selection.id);
  }
  const options = el("div", "home-options");
  const navigation = el("div", "home-navigation");
  prior.append(direction("back"));
  after.append(direction("forward"));
  navigation.append(prior, after);
  options.append(picker, full, navigation);
  options.hidden = true;
  const toolsRow = el("div", "home-heading");
  const install = lobby.querySelector("#install");
  const launchBar = el("div", "demo-shelf");
  const openDirect = action("home-demos", playDemo, () => { location.hash = "demos"; });
  openDirect.hidden = true;
  const practice = action("home-practice", "", () => { location.hash = "reels"; });
  practice.hidden = true;
  guestReady.then(() => {
    if (!localTitle("reels")) return;
    practice.append(icon("reels"), el("span","",localTitle("reels")),el("small","",testBalance));
    practice.hidden = false;
  });
  toolsRow.append(caption, options, openDirect, install);
  launchBar.append(practice);
  spotlight.append(toolsRow, el("span","home-policy", `21+ · ${lobby.querySelector(".feature-copy p").textContent}`), progress, selection, launchBar);
  const home = [
    lobby.querySelector(".heading"),
    lobby.querySelector(".library"),
    lobby.querySelector(".feature"),
    bar,
    spotlight,
    shelves,
  ];
  const opener = action("showcase-open", lang === "de" ? "Katalog" : title, () => go());
  opener.setAttribute("aria-label",title);
  opener.prepend(icon("grid"));
  bar.setAttribute("role", "group");
  bar.setAttribute("aria-label", title);
  const size = el("span", "studio-number");
  opener.append(size);
  bar.append(opener);
  home[2].before(spotlight, bar);
  home[0].append(el("span", "local-studio", "Feltwing"));
  lobby.append(shelves, panel);
  const nav = document.querySelector("nav");
  const demosLink = el("a", "", badgeText);
  function markRoute() {
    for (const link of nav.querySelectorAll("a")) {
      if (link.hash === location.hash) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
  }
  if (studiosOnly) {
    for (const section of home.splice(0, 3)) section.hidden = true;
    launchBar.hidden = true;
    const mainLink = el("a", "", homeLabel);
    mainLink.href = "#lobby";
    mainLink.prepend(icon("grid"));
    const libraryLink = el("a", "", catalogueLabel);
    libraryLink.href = "#showcase";
    libraryLink.prepend(icon("search"));
    demosLink.href = "#demos";
    demosLink.prepend(direction("play"));
    demosLink.hidden = true;
    nav.replaceChildren(mainLink, libraryLink, demosLink);
    nav.classList.add("studio-nav");
  }
  let rows = [],
    filtered = [],
    page = 0,
    pending,
    prepared = false;
  function clear(kind = "", studio = "", term = "", launch = false) {
    if (launch && !direct.hidden) {
      direct.setAttribute("aria-pressed", "true");
      showStudios(true);
    } else resetLaunch();
    query.value = term;
    order.value = "";
    pinned.setAttribute("aria-pressed", "false");
    demos.setAttribute("aria-pressed", "false");
    category.value = kind;
    provider.value = studio;
    filter();
  }
  function go(kind = "", studio = "", term = "") {
    pending = { kind, studio, term };
    if (location.hash === "#showcase") {
      clear(kind, studio, term);
      pending = null;
      heading.focus();
      window.scrollTo(0, 0);
    } else location.hash = "showcase";
  }
  const [checking, openDemo, once, denied, expired, used] = sessionLabels[lang];
  // Only the public, unmanaged catalogue can offer links to studio websites.
  let origins = null;
  const destinationFor = id => origins === null ? undefined : origins[id] ?? null;
  function visit(item) {
    const origin = destinationFor(item.id);
    const box = element("div", "studio-exit");
    const allowed = () => mayVisit() && navigator.onLine && destinationFor(item.id) === origin && item.available;
    if (!allowed()) {
      show(item.title, blocked);
      return;
    }
    const target = new URL(origin || item.listing.href);
    const destination = el("div", "studio-destination");
    destination.append(icon("globe"), el("strong", "", target.hostname), el("span", "", item.provider));
    const link = element("a", "studio-confirm", origin ? openDemo : confirm);
    link.append(direction("exit"));
    link.className = "primary";
    link.target = "_blank";
    link.rel = "noopener noreferrer nofollow";
    link.referrerPolicy = "no-referrer";
    const status = el("p", "studio-status");
    status.setAttribute("role", "status");
    const finish = (message) => {
      link.remove();
      status.textContent = message;
    };
    let deadline, timer, consumed = false;
    function check(event) {
      if (!allowed() || consumed || (origin && performance.now() >= deadline)) {
        event.preventDefault();
        show(item.title, blocked);
      } else if (origin && event.button !== 2) {
        consumed = true;
        clearTimeout(timer);
        setTimeout(() => finish(used), 0);
      }
    }
    link.onclick = link.onauxclick = check;
    box.append(destination, el("p", "", outside));
    if (origin) {
      const button = action("studio-request", confirm, async () => {
        if (button.disabled) return;
        if (!allowed()) return show(item.title, blocked);
        button.disabled = true;
        status.textContent = checking;
        const start = performance.now();
        try {
          const result = await requestStudio(item.id, origin);
          if (!box.closest("dialog[open]")) return;
          const ttl = result.expires - result.now;
          if (!allowed() || !/^\/studio\/[0-9a-f]{64}$/.test(result.path) || !Number.isSafeInteger(ttl) || ttl > 60000)
            throw new Error("unavailable");
          deadline = start + ttl;
          const left = deadline - performance.now();
          if (left <= 0) {
            button.remove();
            finish(expired);
            return;
          }
          link.href = result.path;
          status.textContent = once;
          button.replaceWith(link);
          link.focus();
          timer = setTimeout(() => finish(expired), left);
        } catch {
          button.remove();
          finish(denied);
        }
      });
      button.className = "primary";
      box.append(status, button);
    } else {
      link.href = target.href;
      box.append(link);
    }
    show(item.title, box);
  }
  function details(item) {
    const box = element("div", "preview-details");
    const demoHint = item.direct && item.listing.button
      ? studioInstructions[lang].replace("{button}", item.listing.button) : separate;
    const credit = el("small", "cover-origin");
    credit.dataset.art = illustrationCredit;
    credit.dataset.studio = studioCredit;
    const subtitle = el("strong", "", `${item.provider} · ${kinds[item.category]}`);
    subtitle.append(credit);
    box.append(
      picture(item, true, credit),
      subtitle,
      el("p", "", destinationFor(item.id) === null ? denied : destinationFor(item.id) ? once : item.direct ? demoHint : item.available ? availableText : notice),
    );
    if (item.available) {
      const button = action("preview-demo", item.direct ? playDemo : destinationFor(item.id) ? demosText : pagesText, () => visit(item));
      button.append(direction("exit"));
      button.className = "primary";
      box.append(button);
    }
    const related = ({slots:"reels",live:"wheel",table:"cards",instant:"dice"})[item.category] ?? "cards";
    if (localTitle(related)) {
      const local = action("preview-practice", "", () => {
        box.closest("dialog").close();
        location.hash = related;
      });
      local.append(el("strong", "", `${playLocal} · ${localTitle(related)}`), el("small", "", testBalance));
      box.append(local);
    }
    if (rows.some((r) => r.provider === item.provider && r.id !== item.id)) {
      box.append(
        action("preview-studio-link", more, () => {
          box.closest("dialog").close();
          if (item.direct && location.hash === "#demos") {
            clear("", item.provider, "", true);
            heading.focus();
            window.scrollTo(0, 0);
          } else go("", item.provider);
        }),
      );
    }
    show(item.title, box);
  }
  function setSaved(id, value) {
    if (value) saved.add(id);
    else saved.delete(id);
    for (const button of lobby.querySelectorAll(`.studio-star[data-id="${id}"]`)) {
      button.setAttribute("aria-pressed", String(value));
    }
    if (pinned.getAttribute("aria-pressed") === "true") {
      const focused = document.activeElement;
      filter();
      if (!focused.isConnected) pinned.focus({ preventScroll: true });
    }
  }
  window.addEventListener("storage", (event) => {
    if (event.key === null) {
      for (const id of Array.from(saved)) setSaved(id, false);
    } else if (event.key.startsWith(savedPrefix)) {
      const id = event.key.slice(savedPrefix.length);
      if (rows.some((r) => r.id === id)) setSaved(id, event.newValue === "1");
    }
  });
  function card(item, eager = false) {
    const button = el("button", "preview-card");
    button.type = "button";
    button.setAttribute("aria-haspopup", "dialog");
    button.dataset.preview = item.id;
    button.onclick = () => details(item);
    const studio = el("span", "preview-studio", item.provider);
    const lock = svg("svg", {
      viewBox: "0 0 18 18",
      class: "studio-lock",
      "aria-hidden": "true",
    });
    lock.append(
      svg("path", {
        d: "M3.5 8.5h11v8h-11ZM6 8V5a3 3 0 0 1 6 0v3M9 12v1.5",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": 1.6,
      }),
    );
    if (item.available) {
      const badge = el("span", "studio-demo-badge", item.direct || destinationFor(item.id) ? badgeText : pageBadge);
      badge.append(direction("exit"));
      if(item.direct) badge.classList.add("direct-play");
      button.append(badge);
    } else {
      const label = { ru: "Об игре", en: "Details", de: "Details", es: "Detalles", fr: "Détails", pt: "Detalhes", it: "Dettagli", zh: "详情" };
      const status = el("span", "studio-info-only", label[lang]);
      status.append(lock);
      button.append(status);
    }
    button.append(picture(item, eager === true), el("strong", "preview-title", item.title), studio);
    const tile = el("article", "studio-tile illustrated");
    const star = el("button", "studio-star");
    star.type = "button";
    star.dataset.id = item.id;
    star.setAttribute("aria-label", `${savedText} · ${item.title} · ${item.provider}`);
    star.setAttribute("aria-pressed", String(saved.has(item.id)));
    star.append(icon("star"));
    star.onclick = () => {
      const value = !saved.has(item.id);
      setSaved(item.id, value);
      try {
        if (value) localStorage.setItem(savedPrefix + item.id, "1");
        else localStorage.removeItem(savedPrefix + item.id);
      } catch {
        // In a private context the selection still lasts for this tab.
      }
    };
    tile.append(button, star);
    return tile;
  }
  function render() {
    const max = Math.ceil(filtered.length / pageSize);
    const first = page * pageSize;
    const slice = filtered.slice(first, first + pageSize);
    grid.replaceChildren(...slice.map(card));
    empty.hidden = filtered.length !== 0;
    summary.textContent =
      results +
      " · " +
      format(filtered.length) +
      (slice.length ? `   /   ${format(first + 1)}–${format(first + slice.length)}` : "");
    pager.hidden = max < 2;
    if (jump.length !== max) {
      jump.replaceChildren(
        ...Array.from({ length: max }, (_, i) => new Option(format(i + 1), String(i + 1))),
      );
    }
    jump.selectedIndex = page;
    pageCount.textContent = ` / ${format(max)}`;
    previous.disabled = page === 0;
    next.disabled = page + 1 >= max;
  }
  function advance(step) {
    page += step;
    render();
    grid.querySelector(".preview-card")?.focus({ preventScroll: true });
    summary.scrollIntoView({ block: "start" });
  }
  function filter() {
    const terms = query.value.split(/\s+/).map(fold).filter(Boolean);
    const pagesOnly = demos.getAttribute("aria-pressed") === "true";
    const demoOnly = direct.getAttribute("aria-pressed") === "true";
    const favoritesOnly = pinned.getAttribute("aria-pressed") === "true";
    const kind = category.value, studio = provider.value, mode = order.value;
    filtered = rows.filter(
      (r) =>
        (!studio || r.provider === studio) &&
        (!kind || r.category === kind) &&
        (!favoritesOnly || saved.has(r.id)) &&
        (!pagesOnly || r.available) &&
        (!demoOnly || r.direct) &&
        terms.every((term) => r.search.includes(term)),
    );
    if (mode) filtered.sort((a, b) => compare(a, b, mode));
    else if (demoOnly && !studio) filtered.sort((a, b) => Number(!!b.cover) - Number(!!a.cover));
    page = 0;
    render();
  }
  query.oninput = category.onchange = provider.onchange = order.onchange = filter;
  document.addEventListener("keydown", (e) => {
    if (
      panel.hidden ||
      lobby.hidden ||
      e.isComposing ||
      e.ctrlKey ||
      e.altKey ||
      e.metaKey ||
      document.querySelector("dialog[open]")
    )
      return;
    if (e.target === query && e.key === "Escape") {
      e.preventDefault();
      if (query.value) {
        query.value = "";
        filter();
      } else query.blur();
    } else if (e.key === "/" && !e.target.matches("input,select,textarea,[contenteditable]")) {
      e.preventDefault();
      query.focus();
      query.select();
    }
  });
  function fillSpotlight() {
    const byStudio = new Map();
    for (const item of rows) {
      if (!byStudio.has(item.provider)) byStudio.set(item.provider, []);
      byStudio.get(item.provider).push(item);
    }
    const preferred = new Map();
    for (const name of picks) {
      const item = rows.find((entry) => entry.title === name);
      if (item) preferred.set(item.provider, item);
    }
    for (const [name, group] of byStudio) {
      if (!preferred.has(name)) preferred.set(name, group[0]);
    }
    const illustrated = rows.filter(item => item.cover);
    const shelf = illustrated.length ? illustrated : [...preferred.values()];
    for (const option of Array.from(provider.options).slice(1)) {
      picker.add(new Option(option.text, option.value));
    }
    let list = shelf;
    let start = 0;
    const sizes = [360, 780, 1040].map((min) => matchMedia(`(min-width: ${min}px)`));
    const columns = () => [2, 3, 4, 6][sizes.filter((s) => s.matches).length];
    function draw() {
      const count = columns() * 2;
      start = Math.floor(Math.min(start, list.length - 1) / count) * count;
      const visible = list.slice(start, start + count);
      selection.replaceChildren(...visible.map((item, index) => card(item, index < columns() && panel.hidden)));
      prior.setAttribute("aria-disabled", String(start === 0));
      after.setAttribute("aria-disabled", String(start + count >= list.length));
      prior.hidden = after.hidden = list.length <= count;
      progress.textContent = `${format(start + 1)}–${format(start + visible.length)} / ${format(list.length)}`;
    }
    function movePage(direction) {
      const step = columns() * 2;
      const next = direction > 0 ? (Math.floor(start / step) + 1) * step
        : Math.max(0, (Math.ceil(start / step) - 1) * step);
      if ((direction > 0 && start + step >= list.length) || start === next) return;
      start = next;
      draw();
    }
    prior.onclick = () => movePage(-1);
    after.onclick = () => movePage(1);
    for (const size of sizes) size.addEventListener("change", draw);
    picker.onchange = () => {
      start = 0;
      list = byStudio.get(picker.value) || shelf;
      const count = picker.value ? list.length : rows.length;
      full.replaceChildren(icon("grid"), el("span", "home-label", catalogueLabel), el("span", "home-count", format(count)));
      full.setAttribute("aria-label", `${picker.value || allStudios} · ${allText} · ${format(count)}`);
      draw();
    };
    picker.onchange();
    options.hidden = false;
    progress.className = "home-sr";
    let touch;
    selection.addEventListener("touchstart", (event) => {
      touch = event.touches.length === 1 ? event.touches[0] : null;
    }, { passive: true });
    selection.addEventListener("touchcancel", () => { touch = null; });
    selection.addEventListener("touchend", (event) => {
      if (!touch || event.touches.length) return;
      const end = event.changedTouches[0];
      const dx = end.clientX - touch.clientX;
      const dy = end.clientY - touch.clientY;
      touch = null;
      if (Math.abs(dx) > Math.max(48, 2 * Math.abs(dy))) movePage(dx < 0 ? 1 : -1);
    }, { passive: true });
  }

  function prepare(data) {
    rows = data.map((r) => ({
      ...r,
      listing: browser ? studioPage(r) : null,
      get direct() {
        return !!this.listing?.demo && destinationFor(r.id) === undefined;
      },
      get available() {
        const origin = destinationFor(r.id);
        return origin === undefined ? !!this.listing : !!origin;
      },
      search: fold(`${r.title} ${r.provider}`),
    }));
    try {
      const known = new Set(rows.map((r) => r.id));
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        const id = key?.slice(savedPrefix.length);
        if (key?.startsWith(savedPrefix) && known.has(id) && localStorage.getItem(key) === "1") saved.add(id);
      }
    } catch {
      // Storage can be disabled.
    }
    studioNames = [...new Set(rows.map((r) => r.provider))].sort((a, b) => a.localeCompare(b, locale));
    for (const name of studioNames) {
      provider.add(new Option(name, name));
    }
    for (const [kind, label] of Object.entries(kinds)) {
      const group = rows.filter((r) => r.category === kind);
      if (!group.length) continue;
      category.add(new Option(label, kind));
      const link = action(`browse-${kind}`, "", () => go(kind));
      link.append(
        icon(kind),
        el("span", "browse-label", lang === "ru" && kind === "instant" ? "Быстрые" : label),
        el("span", "studio-number", format(group.length)),
      );
      bar.append(link);
      const line = el("div", "studio-intro");
      const all = action(`all-${kind}`, allText, () => go(kind));
      all.append(direction("forward"));
      all.setAttribute("aria-label", `${label} · ${allText}`);
      line.append(el("h2", "", label), el("span", "studio-note", catalogueLabel), all);
      const strip = el("div", "studio-grid studio-strip");
      const featuredStudios = new Map();
      for (const item of group) {
        if (!featuredStudios.has(item.provider)) featuredStudios.set(item.provider, item);
        if (featuredStudios.size === 5) break;
      }
      strip.append(...Array.from(featuredStudios.values(), card));
      shelves.append(line, strip);
    }
    fillSpotlight();
    size.textContent = format(rows.length);
    updateCount();
    prepared = true;
    filters.hidden = false;
    matches();
    // Build the result cards and page selector only once this view is opened.
    if (!panel.hidden) {
      clear(pending?.kind, pending?.studio, pending?.term, location.hash === "#demos");
      pending = null;
    }
  }
  import("./showcase-data.js?v=67d11b7c0b80bb78")
    .then(({ default: data }) => guestReady.then(() => prepare(data)))
    .catch(() => {
      summary.textContent = error;
      progress.textContent = error;
      const retry = action("home-retry", retryText, () => location.reload());
      progress.append(" ", retry);
      shelves.hidden = true;
    });
  function display(open) {
    if (panel.hidden === !open) {
      if (open && prepared && (location.hash === "#demos") !== (direct.getAttribute("aria-pressed") === "true"))
        clear("", "", "", location.hash === "#demos");
      return;
    }
    for (const node of home) node.hidden = open;
    panel.hidden = !open;
    if (open && prepared && location.hash === "#demos") {
      clear("", "", "", true);
      pending = null;
    } else if (open && prepared && (pending || !grid.childElementCount && !query.value)) {
      clear(pending?.kind, pending?.studio, pending?.term);
      pending = null;
    }
  }
  function updateCount() {
    const count = rows.filter((r) => r.available).length;
    demos.hidden = !count;
    demos.replaceChildren(origins === null ? pagesText : demosText, el("span", "studio-number", format(count)));
    demoCounts.clear();
    let total = 0;
    for (const row of rows) {
      if (!row.direct) continue;
      total++;
      demoCounts.set(row.provider, (demoCounts.get(row.provider) ?? 0) + 1);
    }
    demosLink.hidden = direct.hidden = openDirect.hidden = !total;
    if (!total) resetLaunch();
    direct.replaceChildren(badgeText, el("span","studio-number",format(total)));
    openDirect.replaceChildren(direction("play"), el("span", "", badgeText), el("small", "demo-total", format(total)));
    openDirect.setAttribute("aria-label", `${playDemo} · ${format(total)}`);
    if (!count) demos.setAttribute("aria-pressed", "false");
  }
  function setOrigins(next = null) {
    if (origins === next) return;
    const changed = (origins === null) !== (next === null)
      ? new Set(rows.map(r => r.id))
      : new Set([...Object.keys(origins), ...Object.keys(next)].filter(id => origins[id] !== next[id]));
    origins = next;
    if (!prepared || !changed.size) return;
    updateCount();
    const affected = new Map(rows.filter(r => changed.has(r.id)).map(r => [r.id, r]));
    for (const button of lobby.querySelectorAll(".preview-card")) {
      const item = affected.get(button.dataset.preview);
      if (item) button.closest(".studio-tile").replaceWith(card(item));
    }
    if (!panel.hidden && (demos.getAttribute("aria-pressed") === "true" || direct.hidden || demos.hidden)) filter();
  }
  function search() {
    window.addEventListener("hashchange", () => query.focus(), { once: true });
    go();
  }
  return { title, display, arrange, setOrigins, search, hidden: () => panel.hidden };
}
