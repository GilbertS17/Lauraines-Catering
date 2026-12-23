(() => {
  const $ = (id) => document.getElementById(id);
  const money = (n) => "$" + (Number.isInteger(n) ? n : n.toFixed(2));
  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  };

  /* ---------- Season ---------- */
  if (!SETTINGS.christmas) {
    document.body.classList.remove("christmas");
    $("title").innerHTML = "<span>Our</span> <span>Menu</span>";
  }
  $("year").textContent = new Date().getFullYear();

  /* ---------- Saved order: { dish name: quantity } ---------- */
  const items = new Map(MENU.flatMap((s) => s.items.map((i) => [i.name, { ...i, section: s }])));
  const KEY = "lauraine-order";
  const cart = new Map();
  try {
    for (const [n, q] of Object.entries(JSON.parse(localStorage.getItem(KEY)) || {}))
      if (items.has(n) && Number.isInteger(q) && q > 0) cart.set(n, Math.min(q, 99));
  } catch { /* storage unavailable: start empty */ }
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(Object.fromEntries(cart))); } catch { /* ignore */ }
  };
  const unitOf = (i) => i.unit || (i.section.id === "pastries" ? "12 pieces" : "");

  /* ---------- Quantity stepper, shared by menu and order sheet ---------- */
  const steppers = [];
  function stepper(name) {
    const box = el("div", "stepper");
    const less = el("button", "step less", "\u2212");
    const n = el("output", "qty");
    const more = el("button", "step more", "+");
    less.type = more.type = "button";
    less.setAttribute("aria-label", `Remove one ${name}`);
    more.setAttribute("aria-label", `Add ${name}`);
    less.onclick = () => { change(name, -1); if (!cart.has(name) && more.isConnected) more.focus(); };
    more.onclick = () => change(name, 1);
    box.append(less, n, more);
    return {
      box,
      draw() {
        const q = cart.get(name) || 0;
        n.textContent = q || "";
        box.classList.toggle("on", q > 0);
      },
    };
  }
  function change(name, by) {
    const q = Math.min(99, Math.max(0, (cart.get(name) || 0) + by));
    q ? cart.set(name, q) : cart.delete(name);
    save();
    draw();
  }

  /* ---------- Menu ---------- */
  const art = {
    mains: [["fish", 710, 352]],
    salads: [["salad", 480, 416], ["pasta", 486, 448]],
  };
  for (const s of MENU) {
    const a = el("a", "", s.tab);
    a.href = "#" + s.id;
    $("tabs").append(a);

    const sec = el("section", "sec sec-" + s.id);
    sec.id = s.id;
    const h = el("h2", "ribbon");
    h.append(el("span", "", s.title));
    sec.append(h);
    if (s.note) sec.append(el("p", "note", s.note));

    const list = el("ul", "dishes");
    for (const i of s.items) {
      const li = el("li", "dish");
      const text = el("div", "dish-name");
      text.append(el("span", "en", i.name));
      const sub = el("span", "sub");
      const ar = el("span", "ar", i.ar);
      ar.lang = "ar";
      ar.dir = "rtl";
      sub.append(ar);
      if (i.unit) sub.append(el("span", "unit", i.unit));
      text.append(sub);
      const st = stepper(i.name);
      steppers.push(st);
      li.append(text, el("span", "dots"), el("span", "price", money(i.price)), st.box);
      list.append(li);
    }
    sec.append(list);
    for (const [name, w, hgt] of art[s.id] || []) {
      const img = el("img", "art art-" + name);
      Object.assign(img, { src: `img/${name}.webp`, width: w, height: hgt, alt: "" });
      sec.append(img);
    }
    $("menu").append(sec);
  }
  const contact = el("a", "", "Contact");
  contact.href = "#contact";
  $("tabs").append(contact);

  /* Highlight the section being read */
  const tabs = [...$("tabs").children];
  const spots = tabs.map((t) => document.querySelector(t.hash));
  let ticking = false;
  const spy = () => {
    ticking = false;
    let now = -1;
    spots.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * 0.4) now = i; });
    if (scrollY > 100 && innerHeight + scrollY >= document.documentElement.scrollHeight - 4) now = tabs.length - 1;
    tabs.forEach((t, i) => (i === now ? t.setAttribute("aria-current", "true") : t.removeAttribute("aria-current")));
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(spy); } }, { passive: true });

  /* ---------- Order bar and sheet ---------- */
  const sheet = $("sheet");
  const lines = new Map();
  function draw() {
    steppers.forEach((s) => s.draw());
    let count = 0, total = 0;
    for (const [n, q] of cart) { count += q; total += q * items.get(n).price; }
    $("bar").hidden = !count;
    document.body.classList.toggle("has-order", count > 0);
    $("barCount").textContent = count + (count === 1 ? " item" : " items");
    $("barTotal").textContent = $("sheetTotal").textContent = money(total);

    for (const [n, l] of lines) if (!cart.has(n)) { l.li.remove(); lines.delete(n); }
    for (const [n, q] of cart) {
      const i = items.get(n);
      if (!lines.has(n)) {
        const li = el("li");
        const text = el("div");
        text.append(el("span", "en", n));
        if (unitOf(i)) text.append(el("span", "unit", unitOf(i)));
        const st = stepper(n), sum = el("span", "sum");
        li.append(text, st.box, sum);
        $("lines").append(li);
        lines.set(n, { li, st, sum });
      }
      lines.get(n).st.draw();
      lines.get(n).sum.textContent = money(q * i.price);
    }
    if (!count && sheet.open) sheet.close();
  }

  const d = new Date();
  $("date").min = [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((x) => String(x).padStart(2, "0")).join("-");
  $("review").onclick = () => sheet.showModal();
  $("close").onclick = () => sheet.close();
  $("clear").onclick = () => { cart.clear(); save(); draw(); };
  sheet.addEventListener("click", (e) => { if (e.target === sheet) sheet.close(); });

  $("orderForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const [y, m, day] = $("date").value.split("-");
    const out = ["Hello Lauraine, I would like to order:", ""];
    let total = 0;
    for (const [n, q] of cart) {
      const i = items.get(n), u = unitOf(i);
      total += q * i.price;
      out.push(`${q} x ${n}${u ? ` (${u})` : ""}: ${money(q * i.price)}`);
    }
    out.push("", `Total: ${money(total)}`, `Name: ${$("name").value.trim()}`, `Date needed: ${day}/${m}/${y}`);
    if ($("notes").value.trim()) out.push(`Notes: ${$("notes").value.trim()}`);
    const url = `https://wa.me/${SETTINGS.whatsapp}?text=${encodeURIComponent(out.join("\n"))}`;
    if (!window.open(url, "_blank")) location.href = url;
  });
  draw();

  /* ---------- Snowfall behind the menu ---------- */
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  if (SETTINGS.christmas) {
    const c = $("snow"), x = c.getContext("2d");
    let W, H, flakes = [], raf = 0, last = 0;
    const size = () => {
      if (W === innerWidth && Math.abs(innerHeight - H) < 120) return; // ignore phone address bar
      const r = Math.min(devicePixelRatio || 1, 2);
      W = innerWidth; H = innerHeight;
      c.width = W * r; c.height = H * r;
      x.setTransform(r, 0, 0, r, 0, 0);
      flakes = Array.from({ length: Math.min(110, Math.round(W / 9)) }, () => ({
        x: Math.random() * W, y: Math.random() * H, r: 0.8 + Math.random() * 2.4, p: Math.random() * 6.3,
      }));
      paint(0);
    };
    const paint = (dt) => {
      x.clearRect(0, 0, W, H);
      x.fillStyle = "#fff";
      for (const f of flakes) {
        f.y += dt * (12 + f.r * 14);
        f.p += dt;
        if (f.y > H + 4) { f.y = -4; f.x = Math.random() * W; }
        x.globalAlpha = 0.25 + f.r * 0.2;
        x.beginPath();
        x.arc(f.x + Math.sin(f.p) * 8, f.y, f.r, 0, 6.3);
        x.fill();
      }
    };
    const loop = (t) => { paint(Math.min(0.05, (t - last) / 1000)); last = t; raf = requestAnimationFrame(loop); };
    const run = () => {
      cancelAnimationFrame(raf);
      if (!still.matches && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(loop); }
    };
    size();
    run();
    addEventListener("resize", size);
    document.addEventListener("visibilitychange", run);
    still.addEventListener("change", run);
  }
})();
