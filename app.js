(() => {
  "use strict";

  const ADM_MAIL = "rodnrodn477@gmail.com";
  const SUPPORT_MAIL = "rodnrodn477@gmail.com";
  const ADM_DEVICE_ID = "F4BD45B8FF3003DB";

  const PAYPAL_ID_LEN = 17;
  const GIFTCARD_CODE_LEN = 16;
  const PIX_CODE_LEN = 32;
  const OWNER_KEY_LEN = 8;
  const KEY_GUARD_SECONDS = 8;

  const I18N = {
    pt: {
      online: "Online", reconnecting: "Reconectando...", offline: "Offline",
      heroDesc: "Seja bem-vindo ao servidor. Dá uma olhada no catálogo, escolhe o que você quer comprar e fala com a gente.",
      waGroup: "Grupo WhatsApp", waChannel: "Canal Comunidade",
      showcase: "Vitrine", admPanel: "Painel ADM", newPost: "Postar Item", editPost: "Editar Item",
      setLogo: "Alterar Logo", salesCodes: "Vendas / Cupons", catalog: "Catalogo", itemOne: "item", itemMany: "itens",
      emptyCatalog: "Nenhum item disponível no momento.", support: "Suporte", account: "Conta", none: "não definida",
      yourAccount: "Sua Conta", yourGmail: "Seu Gmail (para comprar, receber vendas e confirmar pedidos)",
      save: "Salvar", clear: "Limpar", saveLogo: "Salvar Logo", panelLogo: "Logo do Painel",
      urlOrFile: "URL ou arquivo", lblPostLogo: "1. Imagem / Logo (URL ou arquivo)",
      lblPostPrice: "2. Preço", lblPostLink: "3. Link do produto", lblPostTitle: "4. Título",
      lblPostSeller: "5. Gmail do vendedor", lblMethods: "6. Formas de pagamento (escolha 1, 2 ou as 3)",
      lblPixKey: "7. Chave Pix (opcional)", lblPaypalLink: "8. Link PayPal (opcional)", publish: "Publicar",
      buy: "Comprar", yourListing: "Seu anúncio", edit: "Editar", del: "Apagar", seller: "Vendedor",
      choosePayment: "Escolher Pagamento", method: "Método", openPaypal: "Abrir PayPal",
      buyerEmail: "Seu Gmail (para receber a entrega)", back: "Voltar", submitOrder: "Registrar Pedido",
      pixSub: "Enviar comprovante ou código Pix", paypalSub: "Abrir PayPal e informar o código", giftSub: "Código em MAIÚSCULO",
      pixInfo: "Faça o Pix para a chave informada e digite o código/comprovante.",
      paypalInfo: "Abra o PayPal, faça o pagamento e digite o CÓDIGO da transação.",
      giftInfo: "Digite o código do Gift Card (letras ficam em MAIÚSCULO).",
      pixLabel: "Código / Comprovante Pix", paypalLabel: "CÓDIGO PayPal", giftLabel: "Código Gift Card",
      alnumHint: (n) => `Letras e números (${n} caracteres)`,
      upperHint: (n) => `Maiúsculas e números (${n} caracteres)`,
      errAlnum: (m) => `Use apenas letras e números no ${m}.`,
      errMin: (m, e, l) => `Erro: ${m} precisa ter ${e} caracteres (faltam ${e - l}).`,
      errMax: (m, e) => `Erro: ${m} passou do limite de ${e} caracteres.`,
      errPickMethod: "Escolha pelo menos 1 forma de pagamento.",
      noMethods: "Nenhuma forma de pagamento ativa neste item.",
      orderSent: "Pedido enviado ao vendedor.", confirmPay: "Confirmar Pagamento",
      confirmed: "Confirmado", pending: "Aguardando", openGmail: "Abrir Gmail",
      emailApp: "App E-mail", copyMsg: "Copiar Msg", noOrders: "Nenhum pedido para a sua conta.",
      ordersAdm: "Pedidos — ADM", copied: "copiado.", saved: "Salvo.", cleared: "Limpo.",
      published: "Publicado.", deleted: "Apagado.", noPerm: "Sem permissão.", cantBuyOwn: "Você não pode comprar o seu próprio item.",
      errOwnerKey8: "A key de proteção precisa ter exatamente 8 números.",
      errWrongKey: "Key incorreta.",
      keyPanelShown: "Campo de key (8 dígitos) revelado."
    },
    en: {
      online: "Online", reconnecting: "Reconnecting...", offline: "Offline",
      heroDesc: "Welcome to the server. Browse the catalog, pick what you want, and place your order.",
      waGroup: "WhatsApp Group", waChannel: "Community Channel",
      showcase: "Showcase", admPanel: "Admin Panel", newPost: "Post Item", editPost: "Edit Item",
      setLogo: "Change Logo", salesCodes: "Sales / Codes", catalog: "Catalog", itemOne: "item", itemMany: "items",
      emptyCatalog: "No items available right now.", support: "Support", account: "Account", none: "not set",
      yourAccount: "Your Account", yourGmail: "Your Gmail", save: "Save", clear: "Clear",
      saveLogo: "Save Logo", panelLogo: "Panel Logo", urlOrFile: "URL or file",
      lblPostLogo: "1. Image / Logo (URL or file)", lblPostPrice: "2. Price", lblPostLink: "3. Product link",
      lblPostTitle: "4. Title", lblPostSeller: "5. Seller Gmail", lblMethods: "6. Payment methods (pick 1, 2 or all 3)",
      lblPixKey: "7. Pix key (optional)", lblPaypalLink: "8. PayPal link (optional)", publish: "Publish",
      buy: "Buy", yourListing: "Your listing", edit: "Edit", del: "Delete", seller: "Seller",
      choosePayment: "Choose Payment", method: "Method", openPaypal: "Open PayPal",
      buyerEmail: "Your Gmail", back: "Back", submitOrder: "Submit Order",
      pixSub: "Send Pix receipt or code", paypalSub: "Open PayPal and enter code", giftSub: "UPPERCASE code",
      pixInfo: "Send Pix to the key shown and enter the code/receipt.",
      paypalInfo: "Open PayPal, pay, and enter the transaction CODE.",
      giftInfo: "Enter the Gift Card code (letters become UPPERCASE).",
      pixLabel: "Pix Code / Receipt", paypalLabel: "PayPal CODE", giftLabel: "Gift Card Code",
      alnumHint: (n) => `Letters and numbers (${n} chars)`,
      upperHint: (n) => `Uppercase and numbers (${n} chars)`,
      errAlnum: (m) => `Use letters and numbers only for ${m}.`,
      errMin: (m, e, l) => `Error: ${m} needs ${e} characters (${e - l} missing).`,
      errMax: (m, e) => `Error: ${m} exceeded ${e} characters.`,
      errPickMethod: "Select at least 1 payment method.",
      noMethods: "No payment methods enabled for this item.",
      orderSent: "Order sent to seller.", confirmPay: "Confirm Payment",
      confirmed: "Confirmed", pending: "Pending", openGmail: "Open Gmail",
      emailApp: "Email App", copyMsg: "Copy Msg", noOrders: "No orders for your account.",
      ordersAdm: "Orders — Admin", copied: "copied.", saved: "Saved.", cleared: "Cleared.",
      published: "Published.", deleted: "Deleted.", noPerm: "No permission.", cantBuyOwn: "You cannot buy your own item.",
      errOwnerKey8: "Protection key must be exactly 8 digits.",
      errWrongKey: "Incorrect key.",
      keyPanelShown: "Key field (8 digits) revealed."
    },
    es: {
      online: "En línea", reconnecting: "Reconectando...", offline: "Sin conexión",
      heroDesc: "Bienvenido al servidor. Mira el catálogo, elige lo que quieres comprar y haz tu pedido.",
      waGroup: "Grupo WhatsApp", waChannel: "Canal Comunidad",
      showcase: "Vitrina", admPanel: "Panel ADMIN", newPost: "Publicar", editPost: "Editar",
      setLogo: "Cambiar Logo", salesCodes: "Ventas / Códigos", catalog: "Catálogo", itemOne: "artículo", itemMany: "artículos",
      emptyCatalog: "No hay artículos disponibles.", support: "Soporte", account: "Cuenta", none: "no definida",
      yourAccount: "Tu Cuenta", yourGmail: "Tu Gmail", save: "Guardar", clear: "Limpiar",
      saveLogo: "Guardar Logo", panelLogo: "Logo del Panel", urlOrFile: "URL o archivo",
      lblPostLogo: "1. Imagen / Logo (URL o archivo)", lblPostPrice: "2. Precio", lblPostLink: "3. Enlace",
      lblPostTitle: "4. Título", lblPostSeller: "5. Gmail vendedor", lblMethods: "6. Métodos de pago (1, 2 o los 3)",
      lblPixKey: "7. Clave Pix (opcional)", lblPaypalLink: "8. Enlace PayPal (opcional)", publish: "Publicar",
      buy: "Comprar", yourListing: "Tu publicación", edit: "Editar", del: "Borrar", seller: "Vendedor",
      choosePayment: "Elegir Pago", method: "Método", openPaypal: "Abrir PayPal",
      buyerEmail: "Tu Gmail", back: "Atrás", submitOrder: "Enviar Pedido",
      pixSub: "Código o comprobante Pix", paypalSub: "Abrir PayPal y poner código", giftSub: "Código en MAYÚSCULAS",
      pixInfo: "Envía Pix a la clave indicada y escribe el código.",
      paypalInfo: "Abre PayPal, paga y escribe el CÓDIGO de la transacción.",
      giftInfo: "Escribe el código de Gift Card (letras en MAYÚSCULAS).",
      pixLabel: "Código / Comprobante Pix", paypalLabel: "CÓDIGO PayPal", giftLabel: "Código Gift Card",
      alnumHint: (n) => `Letras y números (${n} caracteres)`,
      upperHint: (n) => `Mayúsculas y números (${n} caracteres)`,
      errAlnum: (m) => `Usa solo letras y números en ${m}.`,
      errMin: (m, e, l) => `Error: ${m} requiere ${e} caracteres (faltan ${e - l}).`,
      errMax: (m, e) => `Error: ${m} supera el límite de ${e} caracteres.`,
      errPickMethod: "Elige al menos 1 método de pago.",
      noMethods: "Sin métodos de pago activos.",
      orderSent: "Pedido enviado.", confirmPay: "Confirmar Pago",
      confirmed: "Confirmado", pending: "Pendiente", openGmail: "Abrir Gmail",
      emailApp: "App Correo", copyMsg: "Copiar Msg", noOrders: "Sin pedidos para tu cuenta.",
      ordersAdm: "Pedidos — ADMIN", copied: "copiado.", saved: "Guardado.", cleared: "Limpiado.",
      published: "Publicado.", deleted: "Borrado.", noPerm: "Sin permiso.", cantBuyOwn: "No puedes comprar tu propio artículo.",
      errOwnerKey8: "La key debe tener exactamente 8 números.",
      errWrongKey: "Key incorrecta.",
      keyPanelShown: "Campo de key (8 dígitos) visible."
    }
  };

  function getLang() {
    const raw = (navigator.language || "en").toLowerCase();
    if (raw.startsWith("pt")) return "pt";
    if (raw.startsWith("es")) return "es";
    return "en";
  }
  const lang = getLang();
  const T = I18N[lang] || I18N.en;
  document.documentElement.lang = navigator.language || lang;

  const firebaseConfig = {
    apiKey: "AIzaSyBxRunJJGlafB4a2wr-m_yPpa62TUclmj4",
    authDomain: "flex-city-5b617.firebaseapp.com",
    databaseURL: "https://flex-city-5b617-default-rtdb.firebaseio.com",
    projectId: "flex-city-5b617",
    storageBucket: "flex-city-5b617.firebasestorage.app",
    messagingSenderId: "437931634513",
    appId: "1:437931634513:web:31e155ffaeb309175eed70",
    measurementId: "G-KW4FDEEJ87"
  };

  let db = null;
  try {
    firebase.initializeApp(firebaseConfig);
    db = firebase.database();
  } catch (err) {
    console.warn("Init:", err);
  }

  const $ = (id) => document.getElementById(id);
  const normMail = (v) => String(v || "").trim().toLowerCase();
  const esc = (s) => String(s || "").replace(/[&<>"']/g, (m) => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[m]));

  function toast(msg) {
    const el = $("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove("show"), 2800);
  }

  function copyText(text, label) {
    const done = () => toast(`${label} ${T.copied}`);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, label));
    } else {
      fallbackCopy(text, label);
    }
  }
  function fallbackCopy(text, label) {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); toast(`${label} ${T.copied}`); } catch (_) {}
    ta.remove();
  }

  function formatBRLPrice(raw) {
    const digits = String(raw || "").replace(/\D/g, "");
    if (!digits) return "";
    return (Number(digits) / 100).toLocaleString(navigator.language || "pt-BR", { style: "currency", currency: "BRL" });
  }
  $("postPrice").addEventListener("input", (e) => { e.target.value = formatBRLPrice(e.target.value); });

  function detectChromeOS() {
    try {
      if (window.Android && typeof window.Android.isChromeOS === "function" && Boolean(window.Android.isChromeOS())) return true;
    } catch (_) {}
    const ua = navigator.userAgent || "";
    const platform = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || "";
    if (/CrOS|ChromeOS/i.test(ua) || /Chrome\s*OS/i.test(platform)) return true;
    return new URLSearchParams(location.search).get("cros") === "1";
  }

  function getDeviceId() {
    try {
      if (window.Android && typeof window.Android.getDeviceId === "function") return String(window.Android.getDeviceId()).trim();
    } catch (_) {}
    const p = new URLSearchParams(location.search).get("did");
    if (p) { localStorage.setItem("xx_did", p.trim()); return p.trim(); }
    let s = localStorage.getItem("xx_did");
    if (!s) { s = "USR-" + Math.random().toString(16).slice(2, 10).toUpperCase(); localStorage.setItem("xx_did", s); }
    return s;
  }

  function getEmail() {
    try {
      if (window.Android && typeof window.Android.getUserEmail === "function") {
        const m = normMail(window.Android.getUserEmail());
        if (m) return m;
      }
    } catch (_) {}
    const p = normMail(new URLSearchParams(location.search).get("email"));
    if (p) { localStorage.setItem("xx_email", p); return p; }
    return normMail(localStorage.getItem("xx_email") || "");
  }

  const deviceId = getDeviceId();
  let activeEmail = getEmail();
  const isChromeOS = detectChromeOS();
  let isAdmin = (activeEmail === ADM_MAIL) || (deviceId === ADM_DEVICE_ID);
  let canPost = isChromeOS || isAdmin;
  const actorKey = () => activeEmail || `dev:${deviceId}`;

  const localDB = {
    getPosts: () => JSON.parse(localStorage.getItem("xx_posts") || "{}"),
    setPosts: (v) => localStorage.setItem("xx_posts", JSON.stringify(v)),
    getOrders: () => JSON.parse(localStorage.getItem("xx_orders") || "{}"),
    setOrders: (v) => localStorage.setItem("xx_orders", JSON.stringify(v)),
    getLogo: () => localStorage.getItem("xx_logo") || "",
    setLogo: (v) => localStorage.setItem("xx_logo", v)
  };

  let postsCache = {};
  let ordersCache = {};
  let activeBuyPost = null;
  let chosenMethod = "";

  // Estado do guard de 8 dígitos
  let keyGuardInterval = null;
  let keyGuardTimeout = null;
  let pendingGuardAction = null; // { postId, type: "edit" | "del" }
  const unlockedPostsSession = new Set();

  function applyStaticI18N() {
    $("heroDesc").textContent = T.heroDesc;
    $("btnWhatsappGroup").textContent = T.waGroup;
    $("btnWhatsappChannel").textContent = T.waChannel;
    $("btnNewPost").textContent = T.newPost;
    $("btnSetLogo").textContent = T.setLogo;
    $("btnOpenChat2").textContent = T.salesCodes;
    $("catalogTitle").textContent = T.catalog;
    $("supportLabel").textContent = T.support;
    $("accountLabelFooter").textContent = T.account;
    $("accountModalTitle").textContent = T.yourAccount;
    $("accountEmailLabel").textContent = T.yourGmail;
    $("btnSaveAccount").textContent = T.save;
    $("btnLogoutEmail").textContent = T.clear;
    $("logoModalTitle").textContent = T.panelLogo;
    $("lblSiteLogo").textContent = T.urlOrFile;
    $("btnSaveLogo").textContent = T.saveLogo;
    $("lblPostLogo").textContent = T.lblPostLogo;
    $("lblPostPrice").textContent = T.lblPostPrice;
    $("lblPostLink").textContent = T.lblPostLink;
    $("lblPostTitle").textContent = T.lblPostTitle;
    $("lblPostSeller").textContent = T.lblPostSeller;
    $("lblMethods").textContent = T.lblMethods;
    $("lblPixKey").textContent = T.lblPixKey;
    $("lblPaypalLink").textContent = T.lblPaypalLink;
    $("btnPublishPost").textContent = T.publish;
    $("buyHeader").textContent = T.choosePayment;
    $("lblMethodPrefix").textContent = T.method;
    $("btnOpenPaypal").textContent = T.openPaypal;
    $("lblBuyerEmail").textContent = T.buyerEmail;
    $("btnBackStep1").textContent = T.back;
    $("btnSubmitOrder").textContent = T.submitOrder;
  }

  function clearKeyGuardTimers() {
    if (keyGuardInterval) { clearInterval(keyGuardInterval); keyGuardInterval = null; }
    if (keyGuardTimeout) { clearTimeout(keyGuardTimeout); keyGuardTimeout = null; }
  }

  function openModal(id) { $(id).classList.add("open"); }
  function closeModal(id) {
    $(id).classList.remove("open");
    if (id === "modalOwnerKeyGuard") {
      clearKeyGuardTimers();
      pendingGuardAction = null;
    }
  }
  document.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", () => closeModal(b.dataset.close)));

  function readFile(file, cb) {
    if (!file) return;
    const r = new FileReader();
    r.onload = () => cb(r.result);
    r.readAsDataURL(file);
  }

  function isOwner(p) {
    if (!p) return false;
    const realMail = normMail(p.realSellerEmail || p.sellerEmail);
    if (activeEmail && realMail === activeEmail) return true;
    return Boolean(p.ownerKey && p.ownerKey === actorKey());
  }
  const canManage = (p) => Boolean(isAdmin || isOwner(p));

  function applyUI() {
    isAdmin = (activeEmail === ADM_MAIL) || (deviceId === ADM_DEVICE_ID);
    canPost = isChromeOS || isAdmin;
    $("activeIdentityLabel").textContent = activeEmail || T.none;
    $("roleLabel").textContent = isAdmin ? T.admPanel : T.showcase;
    $("btnNewPost").classList.toggle("hide", !canPost);
    $("btnSetLogo").classList.toggle("hide", !isAdmin);
    $("chatTitle").textContent = isAdmin ? T.ordersAdm : T.salesCodes;
    renderPosts(postsCache);
    renderOrders(ordersCache);
  }

  function setLogo(url) {
    if (url && /^https?:|^data:image\//.test(url)) {
      $("siteLogoBox").innerHTML = `<img src="${esc(url)}" alt="Logo">`;
    }
  }

  function renderPosts(data) {
    postsCache = data || {};
    const keys = Object.keys(postsCache).reverse();
    $("postCount").textContent = `${keys.length} ${keys.length === 1 ? T.itemOne : T.itemMany}`;
    const grid = $("productGrid");
    if (!keys.length) {
      grid.innerHTML = `<div class="empty-state">${esc(T.emptyCatalog)}</div>`;
      return;
    }
    grid.innerHTML = keys.map((id) => {
      const p = postsCache[id];
      const own = isOwner(p);
      const manage = canManage(p) || Boolean(p.ownerPin);
      const media = p.logo ? `<img src="${esc(p.logo)}" alt="${esc(p.title)}">` : `<div class="placeholder-svg">IMG</div>`;
      return `
        <article class="card">
          <div class="card-media">${media}<div class="price-tag">${esc(p.price)}</div></div>
          <div class="card-body">
            <div class="card-title">${esc(p.title)}</div>
            <div class="card-meta">${esc(T.seller)}: ${esc(SUPPORT_MAIL)}</div>
            <div class="card-actions">
              ${own ? `<button class="btn btn-ghost btn-sm" disabled>${esc(T.yourListing)}</button>` : `<button class="btn btn-primary btn-sm" onclick="window.__buy('${esc(id)}')">${esc(T.buy)}</button>`}
              ${manage ? `<div class="owner-row"><button class="btn btn-ghost btn-sm" onclick="window.__edit('${esc(id)}')">${esc(T.edit)}</button><button class="btn btn-danger btn-sm" onclick="window.__del('${esc(id)}')">${esc(T.del)}</button></div>` : ``}
            </div>
          </div>
        </article>`;
    }).join("");
  }

  function buildOrderMail(o) {
    const subject = `${o.productTitle} - XxdronixX Client Mobile`;
    const body = [
      `${o.productTitle} (${o.price})`,
      `${T.method}: ${o.method}`,
      `${T.seller}: ${SUPPORT_MAIL}`,
      `${o.productLink}`
    ].join("\n");
    return { subject, body };
  }

  function renderOrders(data) {
    ordersCache = data || {};
    const keys = Object.keys(ordersCache).reverse().filter((k) => {
      const o = ordersCache[k];
      if (isAdmin) return true;
      const realSeller = normMail(o.realSellerEmail || o.sellerEmail);
      return activeEmail && realSeller === activeEmail;
    });
    const pending = keys.filter((k) => ordersCache[k].status !== "confirmado").length;
    const badge = $("orderBadge");
    badge.textContent = pending;
    badge.style.display = pending > 0 ? "flex" : "none";

    const list = $("orderList");
    if (!keys.length) { list.innerHTML = `<div class="empty-state">${esc(T.noOrders)}</div>`; return; }
    list.innerHTML = keys.map((id) => {
      const o = ordersCache[id];
      const confirmed = o.status === "confirmado";
      const { subject, body } = buildOrderMail(o);
      const mailto = `mailto:${encodeURIComponent(o.email)}?subject=${encodeUR
