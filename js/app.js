/* Tiệm Cà Phê Gió Sông – logic giao diện. Dữ liệu ở js/data.js. */
(function () {
  "use strict";
  var D = window.GS_DATA;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  // localStorage có thể bị chặn (file://, ẩn danh) nên luôn bọc try/catch
  function load(key, fallback) {
    try { var v = localStorage.getItem("giosong_" + key); return v ? JSON.parse(v) : fallback; }
    catch (e) { return fallback; }
  }
  function save(key, val) {
    try { localStorage.setItem("giosong_" + key, JSON.stringify(val)); } catch (e) { /* bỏ qua */ }
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }
  function money(k) { return (k * 1000).toLocaleString("vi-VN") + "đ"; }
  // Bỏ dấu để tìm kiếm "ca phe muoi" vẫn ra
  function plain(s) { return s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase(); }

  /* ---------- Header: nền đặc khi cuộn, menu mobile, đánh dấu mục ---------- */
  var header = $(".header"), nav = $("#nav"), burger = $("#burger");
  function onScroll() { header.classList.toggle("is-solid", window.scrollY > 40); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  burger.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", open);
    if (open) header.classList.add("is-solid");
  });
  $$("a", nav).forEach(function (a) {
    a.addEventListener("click", function () { nav.classList.remove("is-open"); burger.setAttribute("aria-expanded", false); });
  });
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        $$("a", nav).forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("section[id]").forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Đồng hồ: quán 24/7 nên lúc nào cũng "đang mở" ---------- */
  function tick() {
    var d = new Date();
    var hm = String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
    $("#clockPill").textContent = "Đang mở · " + hm;
    $("#nowLine").textContent = "Bây giờ là " + hm + ", quán vẫn đang mở.";
  }
  tick();
  setInterval(tick, 30000);

  /* ---------- Đèn dây: vẽ các đoạn dây võng, treo bóng ở giữa ---------- */
  function drawLights(svg, spans, sag) {
    var W = 1200, step = W / spans, html = "";
    for (var i = 0; i < spans; i++) {
      var x0 = i * step, x1 = x0 + step, cx = x0 + step / 2, y = 8 + (i % 2) * 6;
      html += '<path class="wire" d="M' + x0 + " " + y + " Q" + cx + " " + (y + sag * 2) + " " + x1 + " " + (8 + ((i + 1) % 2) * 6) + '"/>';
      // điểm thấp nhất của đường cong bậc 2 ≈ y + sag
      var by = y + sag + 3;
      html += '<line class="wire" x1="' + cx + '" y1="' + (by - 4) + '" x2="' + cx + '" y2="' + (by + 10) + '"/>';
      html += '<rect class="cap" x="' + (cx - 4) + '" y="' + (by + 8) + '" width="8" height="7" rx="1"/>';
      html += '<circle class="bulb" cx="' + cx + '" cy="' + (by + 22) + '" r="8" style="animation-delay:' + (i * 0.37 % 3).toFixed(2) + 's"/>';
    }
    svg.innerHTML = html;
  }
  function lightsFor(width) { return width < 640 ? 5 : width < 1000 ? 8 : 11; }
  function redrawLights() {
    var n = lightsFor(window.innerWidth);
    drawLights($("#heroLights"), n, 34);
    drawLights($("#footLights"), n, 30);
  }
  redrawLights();
  var rz;
  window.addEventListener("resize", function () { clearTimeout(rz); rz = setTimeout(redrawLights, 200); });

  /* ---------- Băng chữ chạy: tên món, nhân đôi để chạy vòng liền ---------- */
  var words = ["Mở cửa 24/7", "Cà phê muối kem béo", "Trà olong mơ chanh muối", "Bạc xỉu", "Cacao kem phô mai", "Dừa lạnh bên sông", "Chúng tôi là 24 giờ", "Matcha latte dừa"];
  var tickerHtml = words.map(function (w) { return "<span>" + esc(w) + "</span>"; }).join("");
  $("#ticker").innerHTML = tickerHtml + tickerHtml;

  /* ---------- Một ngày ở Gió Sông ---------- */
  var dayTabs = $("#dayTabs"), dayImg = $("#dayImg"), dayCard = $("#dayCard");
  dayTabs.innerHTML = D.moments.map(function (m, i) {
    return '<button class="day__tab" role="tab" data-i="' + i + '">' + esc(m.label) + "<small>" + esc(m.time) + "</small></button>";
  }).join("");
  function showMoment(i, instant) {
    var m = D.moments[i];
    $$(".day__tab", dayTabs).forEach(function (b, j) { b.classList.toggle("is-active", j === i); b.setAttribute("aria-selected", j === i); });
    var render = function () {
      dayImg.style.backgroundImage = "url(img/" + m.img + ")";
      dayCard.innerHTML = '<span class="time">' + esc(m.label) + " · " + esc(m.time) + "</span><h3>" + esc(m.title) + "</h3><p>" + esc(m.text) + '</p><div class="sky"><i style="left:' + (12 + i * 25) + '%"></i></div>';
      dayImg.classList.remove("is-fading"); dayCard.classList.remove("is-fading");
    };
    if (instant) return render();
    dayImg.classList.add("is-fading"); dayCard.classList.add("is-fading");
    setTimeout(render, 300);
  }
  dayTabs.addEventListener("click", function (e) {
    var b = e.target.closest(".day__tab");
    if (b) showMoment(+b.dataset.i);
  });
  // Mở sẵn khung giờ đúng với giờ hiện tại
  var h = new Date().getHours();
  showMoment(h >= 6 && h < 15 ? 0 : h >= 15 && h < 18 ? 1 : h >= 18 && h < 23 ? 2 : 3, true);

  /* ---------- Không gian ---------- */
  $("#spacesGrid").innerHTML = D.spaces.map(function (s, i) {
    return '<article class="space reveal" tabindex="0" data-img="' + esc(s.img) + '">' +
      '<img src="img/' + esc(s.img) + '" alt="' + esc(s.title) + '" loading="lazy">' +
      '<div class="space__txt"><span class="space__num">0' + (i + 1) + "</span><h3>" + esc(s.title) + "</h3><p>" + esc(s.text) + "</p></div></article>";
  }).join("");

  /* ---------- Thực đơn ---------- */
  var allItems = [];
  D.menu.forEach(function (g) {
    g.items.forEach(function (it, i) { it.id = g.id + "-" + i; it.group = g.id; allItems.push(it); });
  });
  var byId = {};
  allItems.forEach(function (it) { byId[it.id] = it; });

  $("#hotList").innerHTML = allItems.filter(function (it) { return it.hot; }).map(function (it) {
    return "<li>" + esc(it.vi) + "<span>" + it.price + "k</span></li>";
  }).join("");

  var currentTab = "all";
  var tabs = [{ id: "all", name: "Tất cả" }].concat(D.menu);
  $("#menuTabs").innerHTML = tabs.map(function (t) {
    return '<button class="chip' + (t.id === "all" ? " is-active" : "") + '" role="tab" data-tab="' + t.id + '">' + esc(t.name) + "</button>";
  }).join("");

  function itemHtml(it, k) {
    var badge = it.hot ? '<span class="item__badge item__badge--hot">Gợi ý</span>' : it.isNew ? '<span class="item__badge item__badge--new">Mới</span>' : "";
    return '<li class="item" style="animation-delay:' + Math.min(k * 25, 400) + 'ms">' +
      '<div class="item__name">' + esc(it.vi) + badge + "<em>" + esc(it.en) + "</em></div>" +
      '<span class="item__price">' + it.price + "</span>" +
      '<button class="item__add" data-id="' + it.id + '" aria-label="Thêm ' + esc(it.vi) + '">+</button></li>';
  }
  function renderMenu() {
    var q = plain($("#menuSearch").value.trim());
    var html = "", k = 0;
    D.menu.forEach(function (g) {
      if (currentTab !== "all" && currentTab !== g.id) return;
      var items = g.items.filter(function (it) { return !q || plain(it.vi + " " + it.en).indexOf(q) > -1; });
      if (!items.length) return;
      html += '<li class="menu__group"><b>' + esc(g.name) + "</b><span>" + esc(g.en) + "</span></li>";
      items.forEach(function (it) { html += itemHtml(it, k++); });
    });
    $("#menuList").innerHTML = html;
    $("#menuEmpty").hidden = !!html;
  }
  $("#menuTabs").addEventListener("click", function (e) {
    var b = e.target.closest(".chip");
    if (!b) return;
    currentTab = b.dataset.tab;
    $$(".chip").forEach(function (c) { c.classList.toggle("is-active", c === b); });
    renderMenu();
  });
  $("#menuSearch").addEventListener("input", function () {
    // Đang tìm thì tìm trên cả menu
    if (this.value && currentTab !== "all") $('.chip[data-tab="all"]').click();
    else renderMenu();
  });
  renderMenu();

  /* ---------- Phiếu gọi món (lưu localStorage) ---------- */
  var order = load("order", {});
  // Bỏ món không còn trong menu
  Object.keys(order).forEach(function (id) { if (!byId[id]) delete order[id]; });
  var orderEl = $("#order"), fab = $("#orderFab");

  function renderOrder() {
    var ids = Object.keys(order), count = 0, total = 0;
    $("#orderList").innerHTML = ids.map(function (id) {
      var it = byId[id], n = order[id];
      count += n; total += n * it.price;
      return "<li><strong>" + esc(it.vi) + '</strong><span class="sum">' + money(n * it.price) + "</span>" +
        '<span class="qty"><button data-dec="' + id + '" aria-label="Bớt">−</button>' + n + '<button data-inc="' + id + '" aria-label="Thêm">+</button> × ' + it.price + "k</span></li>";
    }).join("") || '<li style="color:var(--muted)">Chưa có món nào.</li>';
    $("#orderCount").textContent = count;
    $("#orderTotal").textContent = money(total);
    fab.hidden = count === 0;
    save("order", order);
  }
  function addItem(id, delta) {
    order[id] = (order[id] || 0) + delta;
    if (order[id] <= 0) delete order[id];
    renderOrder();
  }
  $("#menuList").addEventListener("click", function (e) {
    var b = e.target.closest(".item__add");
    if (!b) return;
    addItem(b.dataset.id, 1);
    b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop");
    fab.classList.remove("bump"); void fab.offsetWidth; fab.classList.add("bump");
  });
  $("#orderList").addEventListener("click", function (e) {
    var t = e.target;
    if (t.dataset.inc) addItem(t.dataset.inc, 1);
    if (t.dataset.dec) addItem(t.dataset.dec, -1);
  });
  function toggleOrder(open) {
    orderEl.classList.toggle("is-open", open);
    orderEl.setAttribute("aria-hidden", !open);
  }
  fab.addEventListener("click", function () { toggleOrder(true); });
  $("#orderClose").addEventListener("click", function () { toggleOrder(false); });
  $("#orderClear").addEventListener("click", function () { order = {}; renderOrder(); toggleOrder(false); });
  renderOrder();

  /* ---------- Góc ảnh + lightbox ---------- */
  $("#galleryGrid").innerHTML = D.gallery.map(function (g, i) {
    return '<button class="shot reveal" data-i="' + i + '"><img src="img/' + esc(g.img) + '" alt="' + esc(g.cap) + '" loading="lazy"><span>' + esc(g.cap) + "</span></button>";
  }).join("");

  var lb = $("#lightbox"), lbIdx = 0, lbList = D.gallery;
  function openLb(list, i) {
    lbList = list; lbIdx = i;
    showLb();
    lb.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function showLb() {
    var g = lbList[lbIdx];
    $("#lbImg").src = "img/" + g.img;
    $("#lbImg").alt = g.cap;
    $("#lbCap").textContent = g.cap + "  ·  " + (lbIdx + 1) + "/" + lbList.length;
    $("#lbPrev").hidden = $("#lbNext").hidden = lbList.length < 2;
  }
  function closeLb() { lb.hidden = true; document.body.style.overflow = ""; }
  function stepLb(d) { lbIdx = (lbIdx + d + lbList.length) % lbList.length; showLb(); }

  $("#galleryGrid").addEventListener("click", function (e) {
    var b = e.target.closest(".shot");
    if (b) openLb(D.gallery, +b.dataset.i);
  });
  var spaceList = D.spaces.map(function (s) { return { img: s.img, cap: s.title }; });
  $("#spacesGrid").addEventListener("click", function (e) {
    var c = e.target.closest(".space");
    if (c) openLb(spaceList, $$(".space").indexOf(c));
  });
  $("#spacesGrid").addEventListener("keydown", function (e) {
    if (e.key === "Enter" && e.target.classList.contains("space")) e.target.click();
  });
  $("#openBoard").addEventListener("click", function () {
    openLb([{ img: "menu-board.jpg", cap: "Bảng menu tại quầy" }], 0);
  });
  $("#lbClose").addEventListener("click", closeLb);
  $("#lbPrev").addEventListener("click", function () { stepLb(-1); });
  $("#lbNext").addEventListener("click", function () { stepLb(1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { closeLb(); toggleOrder(false); }
    if (lb.hidden) return;
    if (e.key === "ArrowLeft") stepLb(-1);
    if (e.key === "ArrowRight") stepLb(1);
  });

  /* ---------- Form giữ chỗ: giả lập, lưu localStorage ---------- */
  var form = $("#reserveForm");
  // Mặc định: tối nay 19:30
  var d = new Date(); d.setHours(19, 30, 0, 0);
  if (d < new Date()) d.setDate(d.getDate() + 1);
  var pad = function (n) { return String(n).padStart(2, "0"); };
  form.when.value = d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) + "T" + pad(d.getHours()) + ":" + pad(d.getMinutes());
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var data = { name: form.name.value.trim(), people: +form.people.value, when: form.when.value, area: form.area.value, at: Date.now() };
    var list = load("reservations", []);
    list.push(data);
    save("reservations", list);
    var w = new Date(data.when);
    $("#reserveMsg").textContent = "Cảm ơn " + data.name + "! Quán đã ghi nhận " + data.people + " người, " +
      pad(w.getHours()) + ":" + pad(w.getMinutes()) + " ngày " + w.getDate() + "/" + (w.getMonth() + 1) + ", khu " + data.area + ".";
    form.name.value = "";
  });

  /* ---------- Hiện dần khi cuộn ---------- */
  var reveals = $$(".reveal");
  if ("IntersectionObserver" in window) {
    var ro = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); ro.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el, i) { el.style.transitionDelay = (i % 3) * 90 + "ms"; ro.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }
})();
