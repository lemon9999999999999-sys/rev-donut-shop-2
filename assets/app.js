(function () {
  "use strict";

  /* ---------- DATA ---------- */
  var PRODUCTS = [
    { id: 1, name: "الكلاسيكية المزجّجة", desc: "طبقة لامعة من العسل والفانيليا على عجينة هشّة.", price: 6, cat: "classic", glaze: ["#ffe6b3", "#f2b85c"], seed: 3, bg: "#fff3dc" },
    { id: 2, name: "شوكولاتة داكنة", desc: "شوكولاتة بلجيكية 70% مع خيوط شوكولاتة بيضاء.", price: 7, cat: "classic", glaze: ["#7a442a", "#3d1f10"], drizzle: "#fff4e6", seed: 11, bg: "#f6e6dc", badge: "hot", badgeText: "الأكثر مبيعًا" },
    { id: 3, name: "فراولة بالرشّات", desc: "تغطية فراولة طبيعية ورشّات ملوّنة مقرمشة.", price: 7, cat: "classic", glaze: ["#ffc2d2", "#ff6f96"], sprinkles: ["#fff", "#ffd23f", "#4ecdc4", "#6a4cff", "#ff8c42"], seed: 21, bg: "#ffe8ef", badge: "hot", badgeText: "المفضّلة" },
    { id: 4, name: "دونات السكّر", desc: "مقلية حتى الذهبي ومغلّفة بالسكر الناعم والقرفة.", price: 5, cat: "classic", glaze: null, sugar: true, seed: 5, bg: "#fff6ea" },
    { id: 5, name: "محشوّة نوتيلا", desc: "قلب سائل من النوتيلا وتغطية بندق محمّص.", price: 9, cat: "filled", glaze: ["#9a6644", "#5c3520"], sprinkles: ["#d9a066", "#c08552", "#f0c999"], seed: 33, bg: "#f4e4d8" },
    { id: 6, name: "كاسترد الفانيليا", desc: "محشوّة بكريمة الفانيليا البوربون مع صلصة الكراميل.", price: 9, cat: "filled", glaze: ["#fffaf0", "#f5dfa8"], drizzle: "#c98b4a", seed: 41, bg: "#fffbe9" },
    { id: 7, name: "كراميل مملّح", desc: "قلب كراميل مملّح وتغطية توفي ذهبية.", price: 9, cat: "filled", glaze: ["#f8cc8a", "#d98a2b"], drizzle: "#7a3f12", seed: 47, bg: "#fff1de", badge: "new", badgeText: "جديد" },
    { id: 8, name: "لوتس بيسكوف", desc: "كريمة لوتس غنيّة وفتات بسكويت مقرمش.", price: 10, cat: "premium", glaze: ["#eab676", "#c47d38"], drizzle: "#fff2dc", sprinkles: ["#a5612b", "#8a4b1e"], seed: 52, bg: "#fcebd9", badge: "hot", badgeText: "ترند 🔥" },
    { id: 9, name: "بستاشيو", desc: "كريمة فستق حلبي حقيقي مع فستق مجروش.", price: 11, cat: "premium", glaze: ["#d9edb4", "#93c26a"], sprinkles: ["#6aa046", "#b4d88a", "#7a5230"], seed: 61, bg: "#eef7e2" },
    { id: 10, name: "ريد فيلفيت", desc: "تغطية ريد فيلفيت وخيوط كريمة الجبن.", price: 10, cat: "premium", glaze: ["#e85a6b", "#a3162c"], drizzle: "#ffffff", seed: 73, bg: "#ffe3e6" },
    { id: 11, name: "توت أزرق", desc: "صلصة توت بري طبيعي ورشّات بيضاء.", price: 8, cat: "classic", glaze: ["#d4c8ff", "#8f73f5"], sprinkles: ["#ffffff", "#ffe0f0"], seed: 88, bg: "#efeaff" },
    { id: 12, name: "ماتشا ياباني", desc: "شاي ماتشا فاخر مع خيوط شوكولاتة بيضاء.", price: 11, cat: "premium", glaze: ["#cfe8b8", "#7fae5a"], drizzle: "#fffdf5", seed: 95, bg: "#ebf6e3", badge: "new", badgeText: "جديد" },
    { id: 13, name: "صندوق الستة المشكّل", desc: "6 حبات من نكهاتنا الكلاسيكية في علبة هدية.", price: 39, old: 45, cat: "box", box: [3, 2, 1], bg: "#ffe8ef" },
    { id: 14, name: "صندوق الدزّينة", desc: "12 حبة من اختيار الشيف + توصيل مجاني.", price: 72, old: 96, cat: "box", box: [9, 8, 10], bg: "#fff1de", badge: "hot", badgeText: "عرض" }
  ];
  var byId = {};
  PRODUCTS.forEach(function (p) { byId[p.id] = p; });

  var FREE_SHIP = 60, DELIVERY = 10;
  var KEY_CART = "halqa_cart_v1", KEY_FAV = "halqa_fav_v1", KEY_ORDERS = "halqa_orders_v1";

  /* ---------- STORAGE ---------- */
  function load(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var cart = load(KEY_CART, {});
  var favs = load(KEY_FAV, []);

  /* ---------- DONUT SVG ---------- */
  var uid = 0;
  function rng(seed) { var s = seed * 9301 + 49297; return function () { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }

  function donutSVG(d) {
    var id = "dn" + (uid++);
    var r = rng(d.seed || 7);
    var cx = 100, cy = 100, i, t, rad, s = "";
    var glazePath = "";
    if (d.glaze) {
      var pts = [], N = 140, ph = (d.seed || 1) * 0.7;
      for (i = 0; i <= N; i++) {
        t = (i / N) * Math.PI * 2;
        rad = 73 + 5.5 * Math.sin(t * 7 + ph) + 2.8 * Math.sin(t * 13 + ph * 2) + 1.5 * Math.sin(t * 23);
        pts.push((cx + rad * Math.cos(t)).toFixed(1) + " " + (cy + rad * Math.sin(t)).toFixed(1));
      }
      var inner = [];
      for (i = 0; i <= 60; i++) {
        t = (i / 60) * Math.PI * 2;
        rad = 33 + 2 * Math.sin(t * 5 + ph);
        inner.push((cx + rad * Math.cos(t)).toFixed(1) + " " + (cy + rad * Math.sin(t)).toFixed(1));
      }
      glazePath = "M" + pts.join(" L") + " Z M" + inner.join(" L") + " Z";
    }

    s += '<svg class="donut" viewBox="0 0 200 200" aria-hidden="true">';
    s += "<defs>";
    s += '<radialGradient id="' + id + 'd" cx="40%" cy="35%" r="75%"><stop offset="0" stop-color="#f7cf8f"/><stop offset=".6" stop-color="#e3a25a"/><stop offset="1" stop-color="#b8703a"/></radialGradient>';
    s += '<mask id="' + id + 'm"><rect width="200" height="200" fill="#fff"/><circle cx="100" cy="100" r="27" fill="#000"/></mask>';
    if (d.glaze) {
      s += '<linearGradient id="' + id + 'g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + d.glaze[0] + '"/><stop offset="1" stop-color="' + d.glaze[1] + '"/></linearGradient>';
      s += '<clipPath id="' + id + 'c"><path clip-rule="evenodd" fill-rule="evenodd" d="' + glazePath + '"/></clipPath>';
    }
    s += "</defs>";
    s += '<g mask="url(#' + id + 'm)">';
    s += '<circle cx="100" cy="100" r="90" fill="url(#' + id + 'd)"/>';
    s += '<circle cx="100" cy="100" r="88" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="3"/>';
    s += '<circle cx="100" cy="100" r="30" fill="none" stroke="#8a4f22" stroke-opacity=".35" stroke-width="6"/>';
    s += "</g>";

    if (d.glaze) {
      s += '<path fill-rule="evenodd" d="' + glazePath + '" fill="url(#' + id + 'g)"/>';
      s += '<g clip-path="url(#' + id + 'c)">';
      s += '<circle cx="104" cy="106" r="74" fill="none" stroke="#000" stroke-opacity=".08" stroke-width="8"/>';
      if (d.drizzle) {
        for (i = 0; i < 6; i++) {
          var y = 28 + i * 27, path = "M10 " + y;
          for (var x = 10; x <= 190; x += 30) {
            path += " Q" + (x + 15) + " " + (y - 14 + r() * 8).toFixed(1) + " " + (x + 30) + " " + (y + 8 + r() * 6).toFixed(1);
          }
          s += '<path d="' + path + '" fill="none" stroke="' + d.drizzle + '" stroke-width="4.5" stroke-linecap="round" opacity=".95" transform="rotate(-28 100 100)"/>';
        }
      }
      if (d.sprinkles) {
        for (i = 0; i < 46; i++) {
          var a = r() * Math.PI * 2, rr = 40 + r() * 30;
          var px = cx + rr * Math.cos(a), py = cy + rr * Math.sin(a);
          var col = d.sprinkles[Math.floor(r() * d.sprinkles.length)];
          s += '<rect x="' + (px - 5).toFixed(1) + '" y="' + (py - 1.7).toFixed(1) + '" width="10" height="3.4" rx="1.7" fill="' + col + '" transform="rotate(' + Math.floor(r() * 180) + " " + px.toFixed(1) + " " + py.toFixed(1) + ')"/>';
        }
      }
      s += "</g>";
      s += '<path d="M44 82 A58 58 0 0 1 86 42" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="7" stroke-linecap="round"/>';
      s += '<circle cx="96" cy="38" r="3.5" fill="#fff" fill-opacity=".6"/>';
    } else if (d.sugar) {
      s += '<g mask="url(#' + id + 'm)">';
      for (i = 0; i < 160; i++) {
        var a2 = r() * Math.PI * 2, r2 = 30 + r() * 58;
        s += '<circle cx="' + (cx + r2 * Math.cos(a2)).toFixed(1) + '" cy="' + (cy + r2 * Math.sin(a2)).toFixed(1) + '" r="' + (0.8 + r() * 1.4).toFixed(1) + '" fill="#fff" fill-opacity="' + (0.55 + r() * 0.45).toFixed(2) + '"/>';
      }
      s += "</g>";
      s += '<path d="M40 84 A62 62 0 0 1 84 38" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="7" stroke-linecap="round"/>';
    }
    s += "</svg>";
    return s;
  }

  function artFor(p) {
    if (p.box) {
      return '<div class="box-art">' + p.box.map(function (bid) { return donutSVG(byId[bid]); }).join("") + "</div>";
    }
    return donutSVG(p);
  }

  /* ---------- DECORATIVE ART ---------- */
  function setHTML(id, html) { var el = document.getElementById(id); if (el) el.innerHTML = html; }
  var heroD = { glaze: ["#ffc2d2", "#ff5c8a"], sprinkles: ["#fff", "#ffd23f", "#4ecdc4", "#6a4cff", "#ff8c42"], seed: 17 };
  var logoD = { glaze: ["#ffc2d2", "#ff5c8a"], sprinkles: ["#fff", "#ffd23f", "#4ecdc4"], seed: 4 };
  setHTML("heroDonut", donutSVG(heroD));
  setHTML("floatA", donutSVG(byId[2]));
  setHTML("floatB", donutSVG(byId[9]));
  setHTML("floatC", donutSVG(byId[1]));
  setHTML("logoMark", donutSVG(logoD));
  setHTML("logoMark2", donutSVG(logoD));
  setHTML("offerArt", donutSVG(byId[8]) + donutSVG(byId[10]) + donutSVG(byId[11]));
  setHTML("aboutArt", donutSVG(byId[5]));

  /* ---------- MENU ---------- */
  var grid = document.getElementById("grid");
  var currentCat = "all";

  function renderMenu() {
    var list = PRODUCTS.filter(function (p) { return currentCat === "all" || p.cat === currentCat; });
    grid.innerHTML = list.map(function (p, i) {
      var badge = p.badge ? '<span class="badge badge--' + p.badge + '">' + p.badgeText + "</span>" : "";
      var isFav = favs.indexOf(p.id) > -1;
      return '<article class="card" style="animation-delay:' + (i * 0.05) + 's">' +
        '<div class="card__art" style="background:' + p.bg + '">' + badge +
        '<button class="fav' + (isFav ? " on" : "") + '" data-fav="' + p.id + '" aria-label="مفضلة">' + (isFav ? "♥" : "♡") + "</button>" +
        artFor(p) + "</div>" +
        "<h3>" + p.name + "</h3><p>" + p.desc + "</p>" +
        '<div class="card__foot"><span class="price">' + p.price + "₪" + (p.old ? "<small>" + p.old + "₪</small>" : "") + "</span>" +
        '<button class="add" data-add="' + p.id + '" aria-label="أضف للسلة">+</button></div>' +
        "</article>";
    }).join("");
  }

  document.getElementById("filters").addEventListener("click", function (e) {
    var b = e.target.closest(".chip");
    if (!b) return;
    document.querySelectorAll(".chip").forEach(function (c) { c.classList.remove("active"); });
    b.classList.add("active");
    currentCat = b.getAttribute("data-cat");
    renderMenu();
  });

  grid.addEventListener("click", function (e) {
    var add = e.target.closest("[data-add]");
    if (add) {
      var id = +add.getAttribute("data-add");
      addToCart(id);
      add.classList.add("done"); add.textContent = "✓";
      setTimeout(function () { add.classList.remove("done"); add.textContent = "+"; }, 1100);
      return;
    }
    var fav = e.target.closest("[data-fav]");
    if (fav) {
      var fid = +fav.getAttribute("data-fav");
      var idx = favs.indexOf(fid);
      if (idx > -1) { favs.splice(idx, 1); fav.classList.remove("on"); fav.textContent = "♡"; }
      else { favs.push(fid); fav.classList.add("on"); fav.textContent = "♥"; toast("أُضيفت إلى المفضّلة ♥"); }
      save(KEY_FAV, favs);
    }
  });

  /* ---------- CART ---------- */
  var drawer = document.getElementById("drawer");
  var overlay = document.getElementById("overlay");
  var cartItems = document.getElementById("cartItems");
  var cartFoot = document.getElementById("cartFoot");

  function addToCart(id) {
    cart[id] = (cart[id] || 0) + 1;
    save(KEY_CART, cart);
    renderCart();
    var btn = document.getElementById("openCart");
    btn.classList.remove("bump"); void btn.offsetWidth; btn.classList.add("bump");
    toast("🍩 أُضيفت «" + byId[id].name + "» إلى السلة");
  }
  function totals() {
    var sub = 0, count = 0;
    Object.keys(cart).forEach(function (k) { if (byId[k]) { sub += byId[k].price * cart[k]; count += cart[k]; } });
    var hasDozen = !!cart[14];
    var del = sub === 0 || sub >= FREE_SHIP || hasDozen ? 0 : DELIVERY;
    return { sub: sub, count: count, del: del, total: sub + del };
  }
  function renderCart() {
    var t = totals();
    document.getElementById("cartCount").textContent = t.count;
    var keys = Object.keys(cart).filter(function (k) { return byId[k] && cart[k] > 0; });
    if (!keys.length) {
      cartItems.innerHTML = '<div class="empty">' + donutSVG(byId[4]) + "<h4>سلتك فارغة</h4><p>أضف بعض السعادة المستديرة 🍩</p></div>";
      cartFoot.hidden = true;
      return;
    }
    cartFoot.hidden = false;
    cartItems.innerHTML = keys.map(function (k) {
      var p = byId[k];
      return '<div class="citem"><div class="citem__art" style="background:' + p.bg + '">' + artFor(p) + "</div>" +
        '<div class="citem__info"><h4>' + p.name + "</h4><span>" + p.price * cart[k] + "₪</span></div>" +
        '<div class="qty"><button data-inc="' + k + '" aria-label="زيادة">+</button><b>' + cart[k] + '</b><button data-dec="' + k + '" aria-label="إنقاص">−</button></div></div>';
    }).join("");
    var left = FREE_SHIP - t.sub;
    var pct = Math.min(100, (t.sub / FREE_SHIP) * 100);
    document.getElementById("freeShip").innerHTML = (t.del === 0 ? "🎉 مبروك! حصلت على <b>توصيل مجاني</b>" : "أضف <b>" + left + "₪</b> لتحصل على توصيل مجاني") +
      '<div class="progress__bar"><i style="width:' + (t.del === 0 ? 100 : pct) + '%"></i></div>';
    document.getElementById("subtotal").textContent = t.sub + "₪";
    document.getElementById("delivery").textContent = t.del ? t.del + "₪" : "مجاني";
    document.getElementById("total").textContent = t.total + "₪";
  }
  cartItems.addEventListener("click", function (e) {
    var inc = e.target.closest("[data-inc]"), dec = e.target.closest("[data-dec]");
    if (inc) { cart[inc.getAttribute("data-inc")]++; }
    else if (dec) { var k = dec.getAttribute("data-dec"); cart[k]--; if (cart[k] <= 0) delete cart[k]; }
    else return;
    save(KEY_CART, cart); renderCart();
  });

  function openCart() { drawer.classList.add("open"); overlay.classList.add("show"); }
  function closeCart() { drawer.classList.remove("open"); overlay.classList.remove("show"); }
  document.getElementById("openCart").addEventListener("click", openCart);
  document.getElementById("closeCart").addEventListener("click", closeCart);
  overlay.addEventListener("click", closeCart);

  document.getElementById("offerAdd").addEventListener("click", function () { addToCart(14); openCart(); });

  /* ---------- CHECKOUT ---------- */
  var modal = document.getElementById("modal");
  var checkoutView = document.getElementById("checkoutView");
  var successView = document.getElementById("successView");
  function openModal() {
    if (!totals().count) return;
    checkoutView.hidden = false; successView.hidden = true;
    document.getElementById("modalTotal").textContent = totals().total + "₪";
    closeCart(); modal.classList.add("show");
  }
  function closeModal() { modal.classList.remove("show"); }
  document.getElementById("checkoutBtn").addEventListener("click", openModal);
  document.getElementById("closeModal").addEventListener("click", closeModal);
  document.getElementById("doneBtn").addEventListener("click", closeModal);
  modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });

  document.getElementById("checkoutForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target, el = f.elements, t = totals();
    var payEl = f.querySelector('input[name="pay"]:checked');
    var no = "HQ-" + Date.now().toString().slice(-6);
    var orders = load(KEY_ORDERS, []);
    orders.push({
      no: no, date: new Date().toISOString(),
      name: el.namedItem("name").value.trim(),
      phone: el.namedItem("phone").value.trim(),
      address: el.namedItem("address").value.trim(),
      pay: payEl ? payEl.value : "",
      notes: el.namedItem("notes").value.trim(),
      items: Object.keys(cart).map(function (k) { return { id: +k, name: byId[k].name, qty: cart[k], price: byId[k].price }; }),
      total: t.total
    });
    save(KEY_ORDERS, orders);
    cart = {}; save(KEY_CART, cart); renderCart();
    f.reset();
    document.getElementById("orderNo").textContent = no;
    checkoutView.hidden = true; successView.hidden = false;
  });

  /* ---------- MISC ---------- */
  var toastEl = document.getElementById("toast"), toastT;
  function toast(msg) {
    toastEl.textContent = msg; toastEl.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove("show"); }, 2200);
  }

  document.getElementById("newsletter").addEventListener("submit", function (e) {
    e.preventDefault();
    var em = document.getElementById("nlEmail");
    save("halqa_newsletter", em.value);
    em.value = "";
    toast("🎁 تم الاشتراك! كود خصمك: HALQA15");
  });

  function tick() {
    var now = new Date(), end = new Date(now); end.setHours(23, 59, 59, 999);
    var diff = Math.max(0, end - now);
    var h = Math.floor(diff / 3600000), m = Math.floor(diff / 60000) % 60, sec = Math.floor(diff / 1000) % 60;
    document.getElementById("cdH").textContent = String(h).padStart(2, "0");
    document.getElementById("cdM").textContent = String(m).padStart(2, "0");
    document.getElementById("cdS").textContent = String(sec).padStart(2, "0");
  }
  tick(); setInterval(tick, 1000);

  var header = document.getElementById("header");
  window.addEventListener("scroll", function () { header.classList.toggle("scrolled", window.scrollY > 10); }, { passive: true });

  var nav = document.getElementById("nav");
  document.getElementById("burger").addEventListener("click", function () { nav.classList.toggle("open"); });
  nav.addEventListener("click", function (e) { if (e.target.tagName === "A") nav.classList.remove("open"); });

  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else { reveals.forEach(function (el) { el.classList.add("in"); }); }

  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeCart(); closeModal(); } });
  document.getElementById("year").textContent = new Date().getFullYear();

  renderMenu();
  renderCart();
})();
