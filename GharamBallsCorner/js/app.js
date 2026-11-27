(function () {
  "use strict";
  var S = window.SHOP;
  var CART_KEY = "gbc_cart_v1";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var peso = function (n) { return "₱" + Number(n).toLocaleString("en-PH"); };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var sizeById = function (id) { return S.sizes.filter(function (x) { return x.id === id; })[0]; };
  var prodById = function (id) { return S.products.filter(function (x) { return x.id === id; })[0]; };

  /* ---------- cart state ---------- */
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch (e) { cart = []; }
  cart = cart.filter(function (l) { return prodById(l.pid) && sizeById(l.sid) && l.qty > 0; });
  function saveCart() { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {} }
  function lineTotal(l) { return sizeById(l.sid).price * l.qty; }
  function subtotal() { return cart.reduce(function (t, l) { return t + lineTotal(l); }, 0); }
  function count() { return cart.reduce(function (t, l) { return t + l.qty; }, 0); }

  /* ---------- toast ---------- */
  var toastTimer;
  function toast(msg) {
    var t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2200);
  }

  /* ---------- static text from config ---------- */
  function fillShopText() {
    var map = {
      gcash: S.gcashNumber + " (" + S.gcashName + ")",
      areas: S.deliveryAreas,
      address: S.address,
      hours: S.hours,
      lead: S.leadTime,
      phone: S.phone,
      email: S.email
    };
    $$("[data-shop]").forEach(function (el) { el.textContent = map[el.getAttribute("data-shop")] || ""; });
    $("#fbPromo").href = S.facebookUrl;
    $("#cMessenger").href = S.messengerUrl;
    $("#cPhone").href = "tel:" + S.phone.replace(/[^\d+]/g, "");
    $("#cEmail").href = "mailto:" + S.email;
    $("#teamList").textContent = S.team.join(", ").replace(/, ([^,]*)$/, ", and $1");
    $("#year").textContent = new Date().getFullYear();
  }

  /* ---------- catalog ---------- */
  function renderProducts() {
    $("#productGrid").innerHTML = S.products.map(function (p) {
      var sizes = S.sizes.map(function (s, i) {
        return '<label class="size"><input type="radio" name="size-' + p.id + '" value="' + s.id + '"' + (i === 0 ? " checked" : "") + '>' +
          '<span>' + esc(s.short) + '<b>' + peso(s.price) + '</b></span></label>';
      }).join("");
      return '<article class="card" style="--flavor:' + esc(p.color) + '">' +
        '<img src="' + esc(p.img) + '" alt="' + esc(p.name) + ' gharam balls in a bowl" loading="lazy" width="528" height="480">' +
        '<div class="card-body">' +
        '<h3><span class="dot" aria-hidden="true"></span>' + esc(p.name) + '</h3>' +
        '<p>' + esc(p.desc) + '</p>' +
        '<fieldset class="sizes"><legend>Size for ' + esc(p.name) + '</legend>' + sizes + '</fieldset>' +
        '<button type="button" class="btn btn-primary block" data-add="' + p.id + '">Add to cart</button>' +
        '</div></article>';
    }).join("");
  }

  function renderDeals() {
    var piece = sizeById("pc");
    $("#dealList").innerHTML = S.sizes.map(function (s) {
      var save = piece.price * s.pieces - s.price;
      var extra = s.pieces === 1 ? "" : (save > 0 ? ' <span class="save">save ' + peso(save) + '</span>' : "");
      return "<li><span>" + esc(s.label) + extra + "</span><strong>" + peso(s.price) + "</strong></li>";
    }).join("");
  }

  function renderReviews() {
    var box = $("#reviewList");
    if (!S.reviews.length) {
      box.innerHTML = '<div class="empty"><h3>Tried our gharam balls?</h3><p>Tell us what you think on our Facebook page. Your feedback helps other customers and helps us improve.</p><a class="btn btn-small" href="' + esc(S.facebookUrl) + '" target="_blank" rel="noopener">Leave feedback on Facebook</a></div>';
      return;
    }
    box.innerHTML = S.reviews.map(function (r) {
      var stars = new Array((r.rating || 5) + 1).join("★");
      return '<figure class="review"><div class="stars" aria-label="' + (r.rating || 5) + ' out of 5 stars">' + stars + '</div><blockquote style="margin:.4rem 0">' + esc(r.text) + '</blockquote><figcaption><strong>' + esc(r.name) + '</strong></figcaption></figure>';
    }).join("");
  }

  /* ---------- cart UI ---------- */
  function renderCart() {
    $("#cartCount").textContent = count();
    var body = $("#cartBody"), foot = $("#cartFoot");
    if (!cart.length) {
      body.innerHTML = '<div class="empty-cart"><h3>Your cart is empty</h3><p>Pick a flavor and size to get started.</p><button type="button" class="btn btn-primary" data-close-go="#menu">Browse flavors</button></div>';
      foot.hidden = true;
      return;
    }
    foot.hidden = false;
    body.innerHTML = cart.map(function (l, i) {
      var p = prodById(l.pid), s = sizeById(l.sid);
      return '<div class="line"><img src="' + esc(p.img) + '" alt="">' +
        '<div><b>' + esc(p.name) + '</b><span class="small">' + esc(s.label) + ' · ' + peso(s.price) + ' each</span>' +
        '<div class="qty"><button type="button" data-dec="' + i + '" aria-label="Fewer ' + esc(p.name) + ' ' + esc(s.label) + '">−</button><span aria-live="polite">' + l.qty + '</span><button type="button" data-inc="' + i + '" aria-label="More ' + esc(p.name) + ' ' + esc(s.label) + '">+</button></div></div>' +
        '<div style="text-align:right"><strong>' + peso(lineTotal(l)) + '</strong><br><button type="button" class="remove" data-rm="' + i + '">Remove</button></div></div>';
    }).join("");
    $("#cartSubtotal").textContent = peso(subtotal());
  }

  function addToCart(pid) {
    var picked = $('input[name="size-' + pid + '"]:checked');
    var sid = picked ? picked.value : S.sizes[0].id;
    var found = cart.filter(function (l) { return l.pid === pid && l.sid === sid; })[0];
    if (found) found.qty += 1; else cart.push({ pid: pid, sid: sid, qty: 1 });
    saveCart(); renderCart();
    toast("Added " + prodById(pid).name + " · " + sizeById(sid).label);
  }

  /* ---------- dialogs ---------- */
  function openDlg(d) { if (!d.open) d.showModal(); }
  function closeDlg(d) { if (d.open) d.close(); }

  /* ---------- checkout ---------- */
  var form = $("#checkoutForm");
  function val(n) { var e = form.elements[n]; return e && e.value !== undefined ? e.value : ""; }
  function renderSummary() {
    var rows = cart.map(function (l) {
      return '<div class="row"><span>' + l.qty + ' × ' + esc(prodById(l.pid).name) + ' (' + esc(sizeById(l.sid).label) + ')</span><span>' + peso(lineTotal(l)) + '</span></div>';
    }).join("");
    var isDel = val("method") === "Delivery";
    var fee = isDel && S.deliveryFee > 0 ? S.deliveryFee : 0;
    var note = isDel ? (S.deliveryFee > 0 ? "" : '<div class="small">Delivery fee will be confirmed on Messenger.</div>') : "";
    rows += (fee ? '<div class="row"><span>Delivery fee</span><span>' + peso(fee) + '</span></div>' : "");
    rows += '<div class="row total"><span>Total</span><strong>' + peso(subtotal() + fee) + '</strong></div>' + note;
    $("#coSummary").innerHTML = rows;
  }
  function syncForm() {
    var isDel = val("method") === "Delivery";
    $("#addrWrap").hidden = !isDel;
    var g = val("payment") === "GCash";
    var gn = $("#gcashNote");
    gn.hidden = !g;
    gn.textContent = "Send payment to " + S.gcashNumber + " (" + S.gcashName + "), then share the screenshot on Messenger.";
    renderSummary();
  }
  function setErr(name, msg) {
    var el = $('[data-err="' + name + '"]');
    if (el) el.textContent = msg || "";
    if (form.elements[name]) form.elements[name].classList.toggle("invalid", !!msg);
  }
  function validate() {
    var ok = true, first = null;
    ["name", "phone", "address"].forEach(function (n) { setErr(n, ""); });
    function bad(n, m) { setErr(n, m); ok = false; if (!first) first = form.elements[n]; }
    if (val("name").trim().length < 2) bad("name", "Enter your full name.");
    var digits = val("phone").replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 13) bad("phone", "Enter a valid mobile number, like 09123456789.");
    if (val("method") === "Delivery" && val("address").trim().length < 8) bad("address", "Enter your full delivery address.");
    if (first) first.focus();
    return ok;
  }
  function pad(n) { return n < 10 ? "0" + n : "" + n; }
  function orderNumber() {
    var d = new Date();
    return "GBC-" + String(d.getFullYear()).slice(2) + pad(d.getMonth() + 1) + pad(d.getDate()) + "-" + Math.floor(100 + Math.random() * 900);
  }
  function fmtWhen(v) {
    if (!v) return "";
    var d = new Date(v);
    if (isNaN(d)) return "";
    return d.toLocaleString("en-PH", { dateStyle: "medium", timeStyle: "short" });
  }
  function buildMessage(no) {
    var isDel = val("method") === "Delivery";
    var lines = [
      "Hello Gharam Balls Corner! I would like to place an order.",
      "Order no.: " + no,
      "",
      "Items:"
    ];
    cart.forEach(function (l) {
      lines.push("- " + prodById(l.pid).name + ", " + sizeById(l.sid).label + " × " + l.qty + " = " + peso(lineTotal(l)));
    });
    lines.push("", "Subtotal: " + peso(subtotal()));
    if (isDel) lines.push(S.deliveryFee > 0 ? "Delivery fee: " + peso(S.deliveryFee) : "Delivery fee: to be confirmed");
    lines.push("Total: " + peso(subtotal() + (isDel ? S.deliveryFee : 0)) + (isDel && !S.deliveryFee ? " + delivery fee" : ""), "");
    lines.push("Name: " + val("name").trim());
    lines.push("Mobile: " + val("phone").trim());
    lines.push("Method: " + val("method"));
    if (isDel) lines.push("Address: " + val("address").trim());
    var w = fmtWhen(val("when"));
    if (w) lines.push("Preferred date/time: " + w);
    lines.push("Payment: " + val("payment"));
    if (val("notes").trim()) lines.push("Notes: " + val("notes").trim());
    return lines.join("\n");
  }

  var lastMessage = "";
  function copyText(text) {
    var status = $("#copyStatus");
    function ok() { status.textContent = "Order copied. Paste it into the chat and press send."; }
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      var done = false;
      try { done = document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(ta);
      if (done) ok(); else status.textContent = "Could not copy. Press and hold the order text above to copy it.";
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(ok, fallback);
    } else { fallback(); }
  }

  /* ---------- events ---------- */
  document.addEventListener("click", function (e) {
    var t = e.target.closest("button, a");
    if (!t) return;
    if (t.hasAttribute("data-add")) return addToCart(t.getAttribute("data-add"));
    if (t.hasAttribute("data-inc")) { cart[+t.getAttribute("data-inc")].qty++; saveCart(); return renderCart(); }
    if (t.hasAttribute("data-dec")) {
      var i = +t.getAttribute("data-dec");
      cart[i].qty--; if (cart[i].qty <= 0) cart.splice(i, 1);
      saveCart(); return renderCart();
    }
    if (t.hasAttribute("data-rm")) { cart.splice(+t.getAttribute("data-rm"), 1); saveCart(); return renderCart(); }
    if (t.hasAttribute("data-close")) { var d = t.closest("dialog"); if (d) closeDlg(d); return; }
    if (t.hasAttribute("data-close-go")) { closeDlg($("#cartDialog")); location.hash = t.getAttribute("data-close-go"); return; }
    if (t.hasAttribute("data-open")) { openDlg($("#" + t.getAttribute("data-open") + "Dialog")); return; }
    if (t.closest("#nav")) { $("#nav").classList.remove("open"); $("#menuBtn").setAttribute("aria-expanded", "false"); }
  });
  // click on backdrop closes dialog
  $$("dialog").forEach(function (d) {
    d.addEventListener("click", function (e) { if (e.target === d) closeDlg(d); });
  });

  $("#openCart").addEventListener("click", function () { renderCart(); openDlg($("#cartDialog")); });
  $("#menuBtn").addEventListener("click", function () {
    var open = $("#nav").classList.toggle("open");
    this.setAttribute("aria-expanded", open ? "true" : "false");
  });
  $("#checkoutBtn").addEventListener("click", function () {
    if (!cart.length) return;
    closeDlg($("#cartDialog"));
    syncForm();
    openDlg($("#checkoutDialog"));
  });
  form.addEventListener("change", syncForm);
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!cart.length) { toast("Your cart is empty."); return; }
    if (!validate()) return;
    var no = orderNumber();
    lastMessage = buildMessage(no);
    $("#orderNo").textContent = no;
    $("#orderText").textContent = lastMessage;
    $("#copyStatus").textContent = "";
    $("#sendSms").href = "sms:" + S.phone.replace(/[^\d+]/g, "") + "?body=" + encodeURIComponent(lastMessage);
    closeDlg($("#checkoutDialog"));
    openDlg($("#doneDialog"));
    cart = []; saveCart(); renderCart();
    form.reset(); syncForm();
  });
  $("#sendMessenger").addEventListener("click", function () {
    copyText(lastMessage);
    window.open(S.messengerUrl, "_blank", "noopener");
  });
  $("#copyOrder").addEventListener("click", function () { copyText(lastMessage); });

  /* ---------- init ---------- */
  var when = $('input[name="when"]');
  (function () {
    var d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    when.min = d.toISOString().slice(0, 16);
  })();
  fillShopText();
  renderProducts();
  renderDeals();
  renderReviews();
  renderCart();
  syncForm();
})();
