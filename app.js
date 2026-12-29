(() => {
  "use strict";

  const ADM_MAIL = "rodnrodn477@gmail.com";
  const ADM_DEVICE_ID = "F4BD45B8FF3003DB";

  const PAYPAL_ID_LEN = 17;
  const GIFTCARD_CODE_LEN = 16;
  const PIX_CODE_LEN = 32;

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
      published: "Publicado.", deleted: "Apagado.", noPerm: "Sem permissão.", cantBuyOwn: "Você não pode comprar o seu próprio item."
    }
  };

  const T = I18N.pt;
  document.documentElement.lang = "pt-BR";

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
    if (!el) return;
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
    return (Number(digits) / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  }
  $("postPrice").addEventListener("input", (e) => { e.target.value = formatBRLPrice(e.target.value); });

  function detectChromeOS() {
    const ua = navigator.userAgent || "";
    return /CrOS|ChromeOS/i.test(ua) || new URLSearchParams(location.search).get("cros") === "1";
  }

  function getDeviceId() {
    const p = new URLSearchParams(location.search).get("did");
    if (p) { localStorage.setItem("xx_did", p.trim()); return p.trim(); }
    let s = localStorage.getItem("xx_did");
    if (!s) { s = "USR-" + Math.random().toString(16).slice(2, 10).toUpperCase(); localStorage.setItem("xx_did", s); }
    return s;
  }

  function getEmail() {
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
  let pendingProtectedAction = null;
  let pinTimerId = null;
  let lastProtectedPostId = null;
  let customSecretKey = localStorage.getItem("xx_secret_key") || "";

  function openModal(id) {
    const el = $(id);
    if (!el) return;
    el.classList.add("open");
    el.classList.remove("hide");
  }
  function closeModal(id) {
    const el = $(id);
    if (!el) return;
    el.classList.remove("open");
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
    const real = normMail(p.sellerEmailReal || p.sellerEmail);
    if (activeEmail && real === activeEmail) return true;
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
      const manage = canManage(p);
      const media = p.logo ? `<img src="${esc(p.logo)}" alt="${esc(p.title)}">` : `<div class="placeholder-svg">IMG</div>`;
      const realSeller = p.sellerEmailReal || p.sellerEmail || "-";
      return `
        <article class="card">
          <div class="card-media">${media}<div class="price-tag">${esc(p.price)}</div></div>
          <div class="card-body">
            <div class="card-title">${esc(p.title)}</div>
            <div class="card-meta" title="Ref: ${esc(realSeller)}">${esc(T.seller)}: ${esc(ADM_MAIL)} (suporte)</div>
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
      `${T.seller}: ${ADM_MAIL}`,
      `${o.productLink}`
    ].join("\n");
    return { subject, body };
  }

  function renderOrders(data) {
    ordersCache = data || {};
    const keys = Object.keys(ordersCache).reverse().filter((k) => {
      const o = ordersCache[k];
      if (isAdmin) return true;
      const real = normMail(o.sellerEmailReal || o.sellerEmail);
      return activeEmail && real === activeEmail;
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
      const realSeller = o.sellerEmailReal || o.sellerEmail || ADM_MAIL;
      const { subject, body } = buildOrderMail(o);
      const mailto = `mailto:${encodeURIComponent(o.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(o.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return `
        <div class="order-item">
          <div class="row"><strong>${esc(o.productTitle)} (${esc(o.price)})</strong><span class="status-pill ${confirmed ? "st-confirmado" : "st-pendente"}">${confirmed ? esc(T.confirmed) : esc(T.pending)}</span></div>
          <div title="Ref: ${esc(realSeller)}">${esc(T.seller)}: <strong>${esc(ADM_MAIL)}</strong> | <strong>${esc(o.email)}</strong></div>
          <div>${esc(T.method)}: <strong>${esc(o.method)}</strong></div>
          <div class="order-code">${esc(o.coupon)}</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn btn-primary btn-sm" onclick="window.__confirmOrder('${esc(id)}')">${esc(T.confirmPay)}</button>
            <a class="btn btn-ghost btn-sm" href="${gmailUrl}" target="_blank" rel="noopener">${esc(T.openGmail)}</a>
            <a class="btn btn-ghost btn-sm" href="${mailto}">${esc(T.emailApp)}</a>
            <button class="btn btn-ghost btn-sm" onclick="window.__copyOrderMail('${esc(id)}')">${esc(T.copyMsg)}</button>
            <button class="btn btn-danger btn-sm" onclick="window.__delOrder('${esc(id)}')">${esc(T.del)}</button>
          </div>
        </div>`;
    }).join("");
  }

  let firebaseSyncedOnce = false;

  if (db) {
    db.ref(".info/connected").on("value", (snap) => {
      const online = Boolean(snap.val());
      $("connDot").classList.toggle("dot-warn", !online);
      if (online) {
        firebaseSyncedOnce = true;
        $("connStatus").textContent = T.online;
      } else {
        $("connStatus").textContent = firebaseSyncedOnce ? T.reconnecting : T.offline;
      }
    }, () => {
      $("connDot").classList.add("dot-warn");
      $("connStatus").textContent = T.offline;
    });

    db.ref("posts").on("value", (s) => {
      firebaseSyncedOnce = true;
      renderPosts(s.val() || {});
    }, (err) => {
      toast(err.message);
      renderPosts(localDB.getPosts());
    });

    db.ref("orders").on("value", (s) => {
      renderOrders(s.val() || {});
    }, () => {
      renderOrders(localDB.getOrders());
    });

    db.ref("settings/logo").on("value", (s) => {
      setLogo(s.val() || "");
    });

    setTimeout(() => {
      if (!firebaseSyncedOnce) {
        $("connDot").classList.add("dot-warn");
        $("connStatus").textContent = T.offline;
        postsCache = localDB.getPosts();
        ordersCache = localDB.getOrders();
        setLogo(localDB.getLogo());
        applyUI();
      }
    }, 2500);
  } else {
    $("connDot").classList.add("dot-warn");
    $("connStatus").textContent = T.offline;
    setLogo(localDB.getLogo());
    postsCache = localDB.getPosts();
    ordersCache = localDB.getOrders();
  }

  applyUI();

  $("btnAccount").addEventListener("click", () => { $("accountEmailInput").value = activeEmail; openModal("modalAccount"); });
  $("formAccount").addEventListener("submit", (e) => {
    e.preventDefault();
    activeEmail = normMail($("accountEmailInput").value);
    localStorage.setItem("xx_email", activeEmail);
    applyUI(); closeModal("modalAccount"); toast(T.saved);
  });
  $("btnLogoutEmail").addEventListener("click", () => {
    activeEmail = ""; localStorage.removeItem("xx_email");
    applyUI(); closeModal("modalAccount"); toast(T.cleared);
  });

  function syncMethodInputs() {
    $("grpPixKey").classList.toggle("hide", !$("allowPix").checked);
    $("grpPaypalLink").classList.toggle("hide", !$("allowPaypal").checked);
  }
  $("allowPix").addEventListener("change", syncMethodInputs);
  $("allowPaypal").addEventListener("change", syncMethodInputs);

  $("btnNewPost").addEventListener("click", () => {
    if (!canPost) return toast(T.noPerm);
    $("modalPostTitle").textContent = T.newPost;
    $("formPost").reset(); $("postId").value = "";
    $("allowPix").checked = true; $("allowPaypal").checked = true; $("allowGiftCard").checked = true;
    syncMethodInputs();
    if (activeEmail) $("postSellerEmail").value = activeEmail;
    openModal("modalPost");
  });

  $("btnSetLogo").addEventListener("click", () => { if (isAdmin) openModal("modalLogo"); });
  $("btnOpenChat").addEventListener("click", () => openModal("modalChat"));
  $("btnOpenChat2").addEventListener("click", () => openModal("modalChat"));

  $("postLogoFile").addEventListener("change", (e) => readFile(e.target.files[0], (u) => { $("postLogo").value = u; }));
  $("siteLogoFile").addEventListener("change", (e) => readFile(e.target.files[0], (u) => { $("siteLogoUrl").value = u; }));

  $("formLogo").addEventListener("submit", (e) => {
    e.preventDefault(); if (!isAdmin) return;
    const url = $("siteLogoUrl").value.trim(); if (!url) return;
    if (db) db.ref("settings/logo").set(url).then(() => toast(T.saved)).catch((err) => toast(err.message));
    else { localDB.setLogo(url); setLogo(url); }
    closeModal("modalLogo");
  });

  $("formPost").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!canPost) return toast(T.noPerm);

    const methods = [];
    if ($("allowPix").checked) methods.push("Pix");
    if ($("allowPaypal").checked) methods.push("PayPal");
    if ($("allowGiftCard").checked) methods.push("Gift Card");
    if (!methods.length) return toast(T.errPickMethod);

    const rawPin = ($("postEditPin").value || "").replace(/\D/g, "");
    if (isAdmin && rawPin.length !== 8) {
      return toast("ADM: digite uma key de 8 números.");
    }

    const price = formatBRLPrice($("postPrice").value);
    if (!price) return toast(T.lblPostPrice);
    const id = $("postId").value || ("p_" + Date.now());
    const existing = postsCache[id];
    if (existing && !canManage(existing)) return toast(T.noPerm);

    const sellerEmailReal = normMail($("postSellerEmail").value) || activeEmail || ADM_MAIL;
    const payload = {
      logo: $("postLogo").value.trim(),
      price,
      link: $("postLink").value.trim(),
      title: $("postTitle").value.trim(),
      sellerEmail: ADM_MAIL,
      sellerEmailReal,
      editPin: rawPin.length === 8 ? rawPin : ((existing && existing.editPin) || ""),
      paymentMethods: methods,
      pixKey: methods.includes("Pix") ? $("postPixKey").value.trim() : "",
      paypalLink: methods.includes("PayPal") ? $("postPaypalLink").value.trim() : "",
      ownerKey: (existing && existing.ownerKey) || actorKey(),
      updatedAt: Date.now()
    };

    if (db) db.ref("posts/" + id).set(payload).then(() => toast(T.published)).catch((err) => toast(err.message));
    else { const all = localDB.getPosts(); all[id] = payload; localDB.setPosts(all); renderPosts(all); }
    closeModal("modalPost");
  });

  function triggerHideAndBuy(id) {
    $("appRoot").classList.add("hide");
    $("lockedBanner").classList.remove("hide");
    toast("Sem key em 8s — painel ocultado.");
    if (id && typeof window.__buy === "function") window.__buy(id);
  }

  $("btnLockedBuy").addEventListener("click", () => {
    if (lastProtectedPostId && typeof window.__buy === "function") window.__buy(lastProtectedPostId);
  });

  function runProtectedPostAction(id, actionFn) {
    const p = postsCache[id];
    if (!p) return;
    lastProtectedPostId = id;
    const needsPin = Boolean(p.editPin) && !isOwner(p);
    if (!needsPin) {
      if (!canManage(p)) return toast(T.noPerm);
      return actionFn(id);
    }

    pendingProtectedAction = { id, pin: p.editPin, actionFn };
    $("unlockPinInput").value = "";
    let left = 8;
    $("pinCountdown").textContent = `${left}s`;
    openModal("modalPinUnlock");

    clearInterval(pinTimerId);
    pinTimerId = setInterval(() => {
      left -= 1;
      $("pinCountdown").textContent = `${Math.max(0, left)}s`;
      if (left <= 0) {
        clearInterval(pinTimerId);
        closeModal("modalPinUnlock");
        triggerHideAndBuy(id);
      }
    }, 1000);
  }

  $("formPinUnlock").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!pendingProtectedAction) return;
    const typed = ($("unlockPinInput").value || "").replace(/\D/g, "");
    if (typed === pendingProtectedAction.pin) {
      clearInterval(pinTimerId);
      const { id, actionFn } = pendingProtectedAction;
      pendingProtectedAction = null;
      closeModal("modalPinUnlock");
      $("appRoot").classList.remove("hide");
      $("lockedBanner").classList.add("hide");
      actionFn(id);
    } else {
      toast("Key incorreta.");
    }
  });

  document.addEventListener("keydown", (e) => {
    const tag = (e.target && e.target.tagName) || "";
    if (/INPUT|TEXTAREA|SELECT/.test(tag)) return;
    if (e.key && e.key.toLowerCase() === "p") {
      $("secretKeyInput").value = customSecretKey;
      openModal("modalSecretKey");
    }
  });

  $("formSecretKey").addEventListener("submit", (e) => {
    e.preventDefault();
    customSecretKey = ($("secretKeyInput").value || "").trim();
    if (customSecretKey) localStorage.setItem("xx_secret_key", customSecretKey);
    else localStorage.removeItem("xx_secret_key");
    closeModal("modalSecretKey");
    toast(T.saved);
  });

  window.__edit = (id) => runProtectedPostAction(id, (pid) => {
    const p = postsCache[pid];
    $("modalPostTitle").textContent = T.editPost; $("postId").value = pid;
    $("postLogo").value = p.logo || ""; $("postPrice").value = p.price || "";
    $("postLink").value = p.link || ""; $("postTitle").value = p.title || "";
    $("postSellerEmail").value = p.sellerEmailReal || p.sellerEmail || "";
    $("postEditPin").value = p.editPin || "";
    const list = Array.isArray(p.paymentMethods) && p.paymentMethods.length ? p.paymentMethods : ["Pix", "PayPal", "Gift Card"];
    $("allowPix").checked = list.includes("Pix");
    $("allowPaypal").checked = list.includes("PayPal");
    $("allowGiftCard").checked = list.includes("Gift Card");
    syncMethodInputs();
    $("postPixKey").value = p.pixKey || "";
    $("postPaypalLink").value = p.paypalLink || "";
    openModal("modalPost");
  });

  window.__del = (id) => runProtectedPostAction(id, (pid) => {
    if (db) db.ref("posts/" + pid).remove().then(() => toast(T.deleted)).catch((err) => toast(err.message));
    else { const all = localDB.getPosts(); delete all[pid]; localDB.setPosts(all); renderPosts(all); }
  });

  window.__confirmOrder = (id) => {
    const o = ordersCache[id]; if (!o) return;
    const real = normMail(o.sellerEmailReal || o.sellerEmail);
    if (!isAdmin && (!activeEmail || real !== activeEmail)) return toast(T.noPerm);
    if (db) db.ref("orders/" + id + "/status").set("confirmado").then(() => toast(T.confirmed));
    else { const all = localDB.getOrders(); if (all[id]) all[id].status = "confirmado"; localDB.setOrders(all); renderOrders(all); toast(T.confirmed); }
  };

  window.__copyOrderMail = (id) => {
    const o = ordersCache[id]; if (!o) return;
    const { subject, body } = buildOrderMail(o);
    copyText(`${subject}\n\n${body}`, "Email");
  };

  window.__delOrder = (id) => {
    const o = ordersCache[id]; if (!o) return;
    const real = normMail(o.sellerEmailReal || o.sellerEmail);
    if (!isAdmin && (!activeEmail || real !== activeEmail)) return toast(T.noPerm);
    if (db) db.ref("orders/" + id).remove();
    else { const all = localDB.getOrders(); delete all[id]; localDB.setOrders(all); renderOrders(all); }
  };

  function getMethodLimit(method) {
    if (method === "Gift Card") return GIFTCARD_CODE_LEN;
    if (method === "PayPal") return PAYPAL_ID_LEN;
    return PIX_CODE_LEN;
  }

  function showCouponError(msg) { const el = $("couponError"); el.textContent = msg; el.classList.remove("hide"); }
  function clearCouponError() { const el = $("couponError"); el.textContent = ""; el.classList.add("hide"); }
  function updateCouponCounter() { $("couponCounter").textContent = `${$("buyerCoupon").value.length} / ${getMethodLimit(chosenMethod)}`; }

  function selectPaymentMethod(method) {
    chosenMethod = method;
    $("chosenMethodLabel").textContent = method;
    $("paypalActionRow").classList.add("hide");
    $("buyerCoupon").value = "";
    clearCouponError();
    if (method === "PayPal") {
      const pp = activeBuyPost && activeBuyPost.paypalLink ? activeBuyPost.paypalLink : "";
      if (pp && /^https?:\/\//i.test(pp)) { $("btnOpenPaypal").href = pp; $("paypalActionRow").classList.remove("hide"); }
      $("paymentInstructionsBox").textContent = T.paypalInfo;
      $("couponLabel").textContent = T.paypalLabel;
      $("couponHintText").textContent = T.upperHint(PAYPAL_ID_LEN);
    } else if (method === "Gift Card") {
      $("paymentInstructionsBox").textContent = T.giftInfo;
      $("couponLabel").textContent = T.giftLabel;
      $("couponHintText").textContent = T.upperHint(GIFTCARD_CODE_LEN);
    } else {
      const key = activeBuyPost && activeBuyPost.pixKey ? ` (${activeBuyPost.pixKey})` : "";
      $("paymentInstructionsBox").textContent = `${T.pixInfo}${key}`;
      $("couponLabel").textContent = T.pixLabel;
      $("couponHintText").textContent = T.alnumHint(PIX_CODE_LEN);
    }
    updateCouponCounter();
    $("buyStep1").classList.add("hide");
    $("buyStep2").classList.remove("hide");
  }

  window.__buy = (id) => {
    const p = postsCache[id]; if (!p) return;
    if (isOwner(p)) return toast(T.cantBuyOwn);
    activeBuyPost = { id, ...p };
    $("buyProductInfo").textContent = `${p.title} — ${p.price} (${T.seller}: ${ADM_MAIL})`;
    const enabled = Array.isArray(p.paymentMethods) && p.paymentMethods.length ? p.paymentMethods : ["Pix", "PayPal", "Gift Card"];
    const container = $("buyPayMethods");
    container.innerHTML = enabled.map((m) => {
      const sub = m === "PayPal" ? T.paypalSub : m === "Gift Card" ? T.giftSub : T.pixSub;
      return `<button class="pay-option" type="button" data-method="${esc(m)}"><div><strong>${esc(m)}</strong><span>${esc(sub)}</span></div></button>`;
    }).join("");
    container.querySelectorAll(".pay-option").forEach((btn) => btn.addEventListener("click", () => selectPaymentMethod(btn.dataset.method)));
    $("buyStep1").classList.remove("hide");
    $("buyStep2").classList.add("hide");
    $("buyStep2").reset();
    clearCouponError();
    if (activeEmail) $("buyerEmail").value = activeEmail;
    openModal("modalBuy");
  };

  $("buyerCoupon").addEventListener("input", (e) => {
    clearCouponError();
    const limit = getMethodLimit(chosenMethod);
    const clean = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, limit);
    if (e.target.value !== clean) e.target.value = clean;
    updateCouponCounter();
  });

  $("btnBackStep1").addEventListener("click", () => { $("buyStep2").classList.add("hide"); $("buyStep1").classList.remove("hide"); });

  $("buyStep2").addEventListener("submit", (e) => {
    e.preventDefault(); if (!activeBuyPost) return;
    clearCouponError();
    const email = normMail($("buyerEmail").value);
    if (!email || !email.includes("@")) return toast(T.buyerEmail);
    const coupon = $("buyerCoupon").value.trim().toUpperCase();
    const expectedLen = getMethodLimit(chosenMethod);
    if (!/^[A-Z0-9]+$/.test(coupon)) return showCouponError(T.errAlnum(chosenMethod));
    if (coupon.length < expectedLen) return showCouponError(T.errMin(chosenMethod, expectedLen, coupon.length));
    if (coupon.length > expectedLen) return showCouponError(T.errMax(chosenMethod, expectedLen));

    const order = {
      productId: activeBuyPost.id, productTitle: activeBuyPost.title, productLink: activeBuyPost.link,
      price: activeBuyPost.price,
      sellerEmail: ADM_MAIL,
      sellerEmailReal: normMail(activeBuyPost.sellerEmailReal || activeBuyPost.sellerEmail) || ADM_MAIL,
      method: chosenMethod, email, coupon, status: "pendente", createdAt: Date.now()
    };
    const oid = "ord_" + Date.now();
    if (db) db.ref("orders/" + oid).set(order).then(() => toast(T.orderSent)).catch((err) => toast(err.message));
    else { const all = localDB.getOrders(); all[oid] = order; localDB.setOrders(all); renderOrders(all); }
    closeModal("modalBuy");
  });
})();
