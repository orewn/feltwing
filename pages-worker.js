// The Pages build embeds only public game resources and their SHA-256 digests.
const manifest = {"OFL.txt":"1c05c68c34f9708415aada51f17e1b0092d2cea709bf4a94cd38114f9e73d7d9","app.js?v=22561942daa7e800":"1bdb342808ede561f82dc34dec81a3f044fc5fb8db7b6e8313fa88fdda2290f4","art.js?v=22561942daa7e800":"85288c8dca397b412915a918a9cb83b422bcc9f67b48d201a531de1803f81077","back.svg":"15cf8943ac3f395295193609288e266e99894530874174f0a7a3aa5b61d0cedb","brass-small.webp":"39b66e39121e4e0a5c2b9d1340939b18b69ccea9d04e328ec5daadfe57380adc","brass.webp":"6221d321ea7a445515d37c2ddab2e379d4c4a69ff3f4033b06262f76b93bc98a","card-motion.js?v=22561942daa7e800":"2d55a49698f3539e179706d35c5be368325bda9b4a52c5555d5339339e3d50c8","cover-a_aces.webp":"f092f0b997053c51027c8799f1cda44f6eca6555877611a1cccd742c59d2f404","cover-a_average.webp":"b79490077ad072a8781c92a1cf0897542d5620fad8f628347b7efab834495067","cover-a_bridge.webp":"4142ead0403ce0c75044acd1dfa584c89cc35e6a63299cc5624204cd5bcbb243","cover-a_cipher.webp":"657387787569403903a296ef124b61a95a514084eecdc90c75fe147b6aeeea6b","cover-a_court.webp":"cb4ac36239763832c8b56f64ec327ccc6479d6e0f3c6e431fe335268d7a9f6d8","cover-a_duel.webp":"913c3e4646236e9fd00af13ccb4c68bc5a2a8b072cdc0eb49aab579d656344b6","cover-a_eleven.webp":"bfcb9b5f0ab5cf2d3090377a42da724272ba4a397ce359797ad8b20a3e8bbc6a","cover-a_gap.webp":"a666f39f0cba60d5982347517cb4918f64ba38e8c7cc03368826fdc7981e41bd","cover-a_mirror.webp":"b41daebb8fe892acf59e2de172e0788bda245e3f90c7312475691553c4b9dca9","cover-a_parity.webp":"5540919e4f8cea3c36f20b01aca9b8cbc33ce368bef109ddb9980f783dff85e6","cover-a_peaks.webp":"2719b27c3960e8eec4e910d5b4ed5c781a58b243d40fbcf469dc2fcc4c58931f","cover-a_product.webp":"aa3707f5745c945d689dc2b1c8866e382856d1b4b01920ecd7fdc0ea092a8d4d","cover-a_queen.webp":"215be844da7eeef3ea611a11a98e58bfe2ab037ac3468fad3a9c53baa2dab0de","cover-a_relay.webp":"f6219a17ed269a603f576bbbf351c6e83a4abc38963c226384f3686f3057a940","cover-a_run.webp":"da8ead933ff7dda4e533e2d84a92fdcf6feb3567ba516f39cea954ace98bee42","cover-a_total.webp":"253dc5a58c6f2dfefb1c7e0b41b61d1ce7b90d1d943a048b27dda16b69c881a7","cover-cards.webp":"871039543c97ac5216beb132931223310bad6e2031d5bf5b667d79e588b50aa2","cover-dice.webp":"b30f3da152857991bbc63655127941ac9a8037b641ce9c4b846154a3364aae36","cover-l_arch.webp":"a4e3ae22829160484c06ff94c6cfb101313ce7dbc12e372fb242b52c510d9078","cover-l_beacon.webp":"80f0e410190061955907540e8184014394e8e7cca6d18d51da0e718417cbaeda","cover-l_duel.webp":"93cd027b16b9af59b7d368cb21f3383787c6297a33bdf426f70bd4b148373329","cover-l_gates.webp":"b36d26105b35e54ce20f833e1e18da92fb9a12e9da3a505c18cdfe9f264eb20f","cover-l_lock.webp":"b11755806cefeea350de0e178620846297bb693f0e89fc73dcf9ec457c059fa6","cover-l_mirror.webp":"2f99731369fb3ac849a8e9930a148667dcb139100044efb0cb3fa07c9bd7a66e","cover-l_month.webp":"d81a4e03ea419cbf15c05703fb17abc42f7c04e9198094cc914aaca09cf83a22","cover-l_numbers.webp":"f08e72697f4869b3cf9f0f0e482990bba6bb9d9611c5d617e2f1a1e4de7a291e","cover-l_orbits.webp":"e8f3646bcbeb63588ba6eb68ed9f5b90bec7d995946475f6195a1eaceb213a48","cover-l_pulse.webp":"94c474344e974e89c0c688f8c5f80bb3585767ef542fef1ec78afa48a4593871","cover-l_shuffle.webp":"c1bc6217b6bc61a01de341a7b435f5038b6b8f74c00a7b0059fdec5a9fb59ec5","cover-l_stars.webp":"881aa39340cc1ead4ac00d17ee8baaa7da37ec82397b64da2771c753f000b219","cover-l_sum.webp":"0cadadd7ceedf7dfd98dbf721dcf4a29a7f0376afd86aac59b86289f760e4ff2","cover-l_ticket.webp":"8a3d2156f1965a3ce014cd503f2ffed76dd3c3089f51883e89283cab406718a7","cover-l_wind.webp":"15bf3f557e743cff955b5511161735956c81bf90cb625466af2c4307f564db31","cover-l_zero.webp":"1cc15ccb6c3ee76b5eb64238228793226755a6687a8e1e730ec0662f40f10e49","cover-reels.webp":"f937481995068446a5c90e0b0919091d570891ab81f745ee55f9131132fc3238","cover-wheel.webp":"858ecd499c7039afc8abc21871ce89986a0b094dcb45ad167cb7b2314221bb21","dice-motion.js?v=22561942daa7e800":"f49d9161d01662c943aec9914fc829e97e4a273e2fba0615c5a4bbd78324c91a","icon-180.png":"c899b974df65b7b0ab2b2770c3b3d5d45184e0ea48110ce4e91a3d57b85d54df","icon-192.png":"4b00538bab3d9e87c593bb6e3e7b1d8458eba41d9deac9231e4392f3daab9612","icon-512.png":"26b35e7fc78373425b5a8f85d451011545cc1c2e1cfa6763add0450bd93a025e","index.html":"b6af97a1113c58d42dfd5344c1ec5edb0367a9b98fb538e5895d9662cff59e26","labels.js?v=22561942daa7e800":"95f4c54918d7d588b13049acdfb85ed71136fd0b1e14338e3f844a0546bc9938","lang-de.js?v=22561942daa7e800":"ece8b25ed16243490f0d8c257fcdbd675c9523b2f9fc6b3c040fc9c5946e6a52","lang-en.js?v=22561942daa7e800":"a086e01add79d589f64da3447981f938d129e6dc8cffe5a50f3c3e40c37da700","lang-es.js?v=22561942daa7e800":"64fe5241c31cd343e845c0ef77c12b71ad410c7bd021ca8d2a49f04ac6b4664a","lang-fr.js?v=22561942daa7e800":"b051bc407eba147dc10a9a5a74430db1a72d828dabc4c95ce296fa12ac4159de","lang-it.js?v=22561942daa7e800":"c98f19b3f4ac260be7dfb5e9e0f913007036755b6a8440922ecca268d7b4ffd0","lang-pt.js?v=22561942daa7e800":"8a76506bb2d880121ca17c557e3103d25406cfe28f99af92522e4aaf2bbbe49d","lang-zh.js?v=22561942daa7e800":"0f0a46662922da1d7f5253cf91c33e9615149ed7ac9c19704a8c0ae0fe0cf719","language-menu.css?v=22561942daa7e800":"5711d915b2074dd5c96e4e4b339a2d3b5bb054a43debdb845ae8592f3bb02329","language-menu.js?v=22561942daa7e800":"0edc8ac1e5d08ab94b766d3078384d67b03b266ee20521ab8e1c6693f3e64def","manifest.webmanifest":"6652433ba1b03c8ffa222a192c4f4072bc58b84aebfa499ab4af79a581840779","mark.svg":"636ceff5188276406805ddb0afc076bb5e74dbe65da6e97a852a039a132dbed0","mobile.js?v=22561942daa7e800":"9b9e3a6951c400728e401acc8e168ac0eb6266a2e18977dd969343ac1fdb9129","motifs.svg":"c3d64e54a4a9cb89864a67672faa1c37352fb284faaef93caa1b7dbe719d64b9","offline-data.js?v=22561942daa7e800":"2b4c442cc9d4304a5be42266365bfe26af094d247c92588336ec480219bc0c95","offline-rules.js?v=22561942daa7e800":"26b2209d0263810ec6019a6d03963fc4eb913ded0497041880e6822dd7dd39b5","offline.js?v=22561942daa7e800":"f6151b248dc3a99632ad523e7f02b585c7e8ceb1a7ea807505e2c7ddfde111b6","orbita-sc.woff2":"8f4afde28a52a29e89f79893d60b6c627bde09a2e67cef75ea931eaba3c7cbc7","outcomes.js?v=22561942daa7e800":"39e0909a77cb989e25306aba25ab57351108b23c454cae06a13265fbef376f9f","pages-cache.js?v=22561942daa7e800":"ce8a578f398177dacfaeac939a02f4f419a30512556e117ecff0a33257e3b186","queen-small.webp":"b18412e858b2809ddb8df2b5e0caf35e17f3e269a185e35190bf071f31f7a168","queen.webp":"1688b0819b228e1df433d43712871f3c5700cbc8876df4558877b1152f72e89d","rouge-small.webp":"2bd4b9bf64109bf646f7a082e7ef424a26126a407102dc63759b8ba62a2a7915","rouge.webp":"67e9f80b3df7946655b24f0d32782a75ad1e3e48ef1d6c69e3dbc43fae9c1344","round-motion.js?v=22561942daa7e800":"aad509ee87870333bbc927651b13b345df75dbf3f9fb6462988877d283f9d453","session.js?v=22561942daa7e800":"baa5f43a29ba2e29582ff20ae561e13b72f2d48738363728e1fd0ab0345f6bf1","showcase-data.js?v=22561942daa7e800":"cbfe972b9243be4e92ad7149ad12b26edc43baafda7fcec0ca1173d40b4e11f1","showcase.css?v=22561942daa7e800":"20bed5d513f7b2455c5341367f67d73b77da918d817aa74e1d8acd0c27e50a8c","showcase.js?v=22561942daa7e800":"6290cfd82b0834b393374f7d264e853e25a94a712176b137b2cde731575e9579","studio-pages.js?v=22561942daa7e800":"f230fc1281f0a8061e52ac2fbdf09843957866c00a1db2822249d11e523f489c","style.css?v=22561942daa7e800":"15fe3b56fc2579b6eac74ca081d412d8214847ecbb93c31b9b4c66b9bbab2592","table-art.css?v=22561942daa7e800":"821b637190298a5c9e7325446b118c7aebb80309b5d8695d722f4b0cf411a701","thumbs/a_aces.webp":"eae46a6b74a91845a6f97e86d89e6c7cdb2da255756f88cc167b545549764e90","thumbs/a_average.webp":"ffcc26c244f72b94db57ac457e9a96a7ec15e0374065e4c025f9246b13476af6","thumbs/a_bridge.webp":"4df7806ddc7292843229dc34b10612c3dfa5709942f54c7972ce30b11b6e27b9","thumbs/a_cipher.webp":"66e36541113180feed9f8cdb2d474532cf24332359bb051e22c1b4fa0ba5f634","thumbs/a_court.webp":"ab1529e2753d44e75238e77db88083deddf3d95afcc84db7097a382acc0467a1","thumbs/a_duel.webp":"f8d70d3ba98ac869c0466a93328f9a45ab7a11b17886501c37e61599c790b82b","thumbs/a_eleven.webp":"f6ad51525b7ffe8a0b2261e3e8e7dd3f42afcdd7c0a35a6701fbad4775a1d99f","thumbs/a_gap.webp":"7ace8b0bb23ba14c6b66b15109153c1b09ad1fc54e4cc4036ab5da855040aa32","thumbs/a_mirror.webp":"ee7a24a14a8d4b057922d427f98b6eada73acc30174fd18fdabfbe562a16a1a3","thumbs/a_parity.webp":"d168f7af412ac12eaeaf68195d6465e3cf13d4df967a868ef7880bfe48dcfc74","thumbs/a_peaks.webp":"c89ad2a49a9fcd9ca7b2aef41c5794d63d8074904a4a5fb25d954dab213f4cde","thumbs/a_product.webp":"32f6cb9a0b460979f32b4c0fd470d09ff3240ff350f019f80824a73d76784f38","thumbs/a_queen.webp":"027de774762886849de1bedccadde350eecb1f7a307b2769e205ef838c7892cd","thumbs/a_relay.webp":"f82f6831e26e1debbbab16133f700c720b631f99739b87ad39a4c89d99474adc","thumbs/a_run.webp":"365f4ff23d268d207b1dcad56d1c9ba9c630188f0d62bb3afe23604195a9cbd4","thumbs/a_total.webp":"7874e8eee8c57a292f989969aa7fafe977366d7aac2450ea647aeede7c18e7e4","thumbs/cards.webp":"888511258673514b409b8a20e1ecf3eaaee4009eddd9b8a18597582167641099","thumbs/dice.webp":"4801c0a468ac3dbcf9d1bdee276a4c475c8fb11aaef2d9ab03d8fbaa0f6cbdb8","thumbs/l_arch.webp":"3c6f8c52a3079834b04edc39c4b9812503834942aa63a01d448081e575f437eb","thumbs/l_beacon.webp":"a0636d4dd93eede2d917fa90167074122b1f6928dbd9995581651fb62afb6b57","thumbs/l_duel.webp":"beac0949a792681640635e5c44ce19449de99e4c254821f0f7a5cc8163a55282","thumbs/l_gates.webp":"0d9d2482ff93c3e07915ee7de62e8c1b1fe54e2b03cb3b9f70e9f7720f2612ab","thumbs/l_lock.webp":"a165bb41f7ed77be6d304acb02863c4f34527484c7d29881536cb4ce741da174","thumbs/l_mirror.webp":"5002cf57d95214200557657144517bb0366e9dd80501c27eeeffd0e8bb277f33","thumbs/l_month.webp":"e07e6a10d4e6bcafdbda664df9768c7126b8f91ed03beddcb07da1fa26a1f1bf","thumbs/l_numbers.webp":"54b59165cb2aab68690a53198ef0b56a68298270a446b4f4245bf9d36c43e5e7","thumbs/l_orbits.webp":"c7a3de901d52cd4f21f8a69ac04bcbd8d4354b0a7fec50f28185769f82095d55","thumbs/l_pulse.webp":"a2e3a4c1c1c3d4ac7e39d10dd274e1e8aa01db467418cdb9da4bd6c5ee8ba41d","thumbs/l_shuffle.webp":"184f8bf3c289d5c64bb4c87c6c0211c6d677bc0f961fcf461c9df1ae6e6868d4","thumbs/l_stars.webp":"c6c710384d671790935849fc3325b525ddeabec16aaac62e9209c4ea71d1af15","thumbs/l_sum.webp":"0fc01fb746a264d32703d39d338e9268f8be41a24a960fa735754b4e6482155e","thumbs/l_ticket.webp":"80637e41691b7b94db275d5ad477579ea6bf7aa08b1dbfe85f39c0878a7ca069","thumbs/l_wind.webp":"265d55123a42c1ffb0d018b09ff1415e8e3dff388596768208d227d7c6dfdc91","thumbs/l_zero.webp":"7ee7f09fc07fbbf2afae0de4af0e2ccc6713665a446b8de3727fd13260bd20a7","thumbs/reels.webp":"d23c349b1d72f2f3cc232bddc5c2c782839d9c1bf62bb29aa79ea2f321f11dc4","thumbs/wheel.webp":"74026e6a528e4a03c3a85056799dfae8d8c3c96495a7747cbe3f951a17fd77b8","viewport.js?v=22561942daa7e800":"3387bbcd0851ed0d31a2c7bed61ea6712e701e4028c07be847fd986904fc6925"};
const version = "563c9065b5ff4a9010524c2dc72ca0903a5755c219b6ff7c5385654fb39660f1";
const key = `feltwing.pages.offline.${version}`;
const ownCache = /^feltwing\.pages\.offline\.[0-9a-f]{64}$/;
const root = new URL("./", self.location);
const paths = Object.keys(manifest);
if (
  root.pathname !== "/feltwing/" ||
  self.registration.scope !== root.href ||
  !ownCache.test(key) ||
  !Object.hasOwn(manifest, "index.html") ||
  paths.some((name) =>
    !/^(?:(?:thumbs\/)?[\w-]+\.(?:html|webmanifest|svg|webp|png|woff2|txt)|[\w-]+\.(?:js|css)\?v=[0-9a-f]{16})$/.test(name) ||
    name.startsWith("pages-worker.js") || !/^[0-9a-f]{64}$/.test(manifest[name]))
) throw new Error("Unexpected offline scope or manifest");

async function missingPaths(cache) {
  const urls = new Set((await cache.keys()).map((request) => request.url));
  return paths.filter((name) => !urls.has(root.href + name));
}

async function complete() {
  if (!(await caches.has(key))) return false;
  return (await missingPaths(await caches.open(key))).length === 0;
}

async function download() {
  const cache = await caches.open(key);
  const queue = await missingPaths(cache);
  if (!queue.length) return;
  const fresh = queue.length === paths.length;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 120000);
  async function next() {
    while (queue.length && !controller.signal.aborted) {
      const name = queue.pop();
      const url = root.href + name;
      const response = await fetch(url, {
        cache: "no-store", credentials: "omit", mode: "same-origin",
        redirect: "error", signal: controller.signal,
      });
      if (response.status !== 200 || response.url !== url) throw new Error("Resource unavailable");
      const bytes = await response.clone().arrayBuffer();
      const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
      const hex = Array.from(digest, (b) => b.toString(16).padStart(2, "0")).join("");
      if (hex !== manifest[name]) throw new Error("Resource changed");
      await cache.put(url, response);
    }
  }
  const downloads = Array.from({ length: 5 }, next);
  try {
    await Promise.all(downloads);
    if (!(await complete())) throw new Error("Incomplete cache");
  } catch (error) {
    controller.abort();
    await Promise.allSettled(downloads);
    // Roll back a new install. An active cache being repaired still contains
    // usable files, including any successfully verified during this retry.
    if (fresh) await caches.delete(key);
    throw error;
  } finally {
    clearTimeout(timer);
  }
}

self.addEventListener("install", (event) => {
  event.waitUntil(download().then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    await self.clients.claim();
    const obsolete = (await caches.keys()).filter((name) => ownCache.test(name) && name !== key);
    await Promise.all(obsolete.map((name) => caches.delete(name)));
  })());
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET" || !request.url.startsWith(root.href)) return;
  // A navigation can include the lobby or table fragment even though the
  // server never sees it. Only the static document goes into CacheStorage.
  const name = request.url.slice(root.href.length).split("#", 1)[0] || "index.html";
  if (!Object.hasOwn(manifest, name)) return;
  event.respondWith(caches.match(root.href + name, { cacheName: key })
    .then((hit) => hit || fetch(request), () => fetch(request)));
});

// Recheck actual cache entries after browser eviction. Opening the panel never
// downloads resources. Repair is only requested by the explicit save action.
let repair;
self.addEventListener("message", (event) => {
  const port = event.ports[0];
  if (!port || !event.source?.url?.startsWith(root.href)) return;
  if (event.data !== "status" && event.data !== "repair") return;
  event.waitUntil((async () => {
    try {
      if (event.data === "repair") {
        repair ??= download().finally(() => { repair = undefined; });
        await repair;
      }
      port.postMessage(await complete());
    } catch {
      port.postMessage(false);
    }
  })());
});
