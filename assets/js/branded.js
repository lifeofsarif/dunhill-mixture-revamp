/* =========================================================
   DUNHILL MIXTURE — BRANDED HOME · interactions
   Vanilla JS, no dependencies.
   ========================================================= */
(() => {
  "use strict";

  /* ---------- COPY ---------- */
  const COPY = {
    en: {
      title: "Dunhill Kretek — Hitam Juga Bisa Smooth",
      h1: "REDEFINING", h2: "INDONESIA’S KRETEK HERITAGE",
      c0t: "HIGH QUALITY INGREDIENTS", c0s: "HAND CRAFTED BY MASTER BLENDER",
      c4t: "PRESERVED WITH", c4s: "FRESHLOC",
      c1t: "FINE CUTS", c1s: "PRIMARILY FROM TEMANGGUNG AND MADURA",
      c2t: "ENRICHED WITH", c2s: "MANADO CLOVES",
      c3t: "DISTINCT DUNHILL’S", c3s: "CHOCO MOCHA AROMA",
      k1a: "MODERN KRETEK", k1b: "EXPERIENCE",
      k2a: "RICH", k2b: "TASTE",
      k3a: "SMOOTH", k3b: "EFFORTLESS DRAW",
      i1: "A MODERN KRETEK INDULGENCE", i1b: "WITH", i2: "A Rich Taste.",
      sliderLabel: "Drag up or down to compare", logout: "Logout",
      nHome: "HOME", nProduct: "PRODUCT", nSupport: "SUPPORT",
      tag1: "KNOW WHAT", tag2: "MATTERS", mq: "REFINED CRAFTMANSHIP", pt: "DUNHILL HAND CRAFTED KRETEK",
      fHelp: "Need Help?", fHours: "MONDAY - FRIDAY • 9AM - 6PM<br>SATURDAY • 9AM - 12PM<br>EXCLUDE SUNDAY AND PUBLIC HOLIDAYS",
      fLinks: "Quick Links", fTerms: "TERMS & CONDITIONS", fPrivacy: "PRIVACY POLICY", fCookies: "COOKIES POLICY", fWhere: "Where To Buy?",
    },
    id: {
      title: "Dunhill Kretek — Hitam Juga Bisa Smooth",
      h1: "CITA RASA KRETEK INDONESIA", h2: "KUALITAS KELAS DUNIA",
      c0t: "BAHAN BERKUALITAS TINGGI", c0s: "DIRACIK TANGAN OLEH MASTER BLENDER",
      c4t: "DIAWETKAN DENGAN", c4s: "FRESHLOC",
      c1t: "TEMBAKAU PILIHAN", c1s: "TERUTAMA DARI TEMANGGUNG DAN MADURA",
      c2t: "DIPERKAYA", c2s: "CENGKEH MANADO",
      c3t: "AROMA CHOCO MOCHA", c3s: "KHAS DUNHILL",
      k1a: "KRETEK MODERN", k1b: "CITA RASA",
      k2a: "KAYA", k2b: "RASA",
      k3a: "TARIKAN", k3b: "HALUS DAN RINGAN",
      i1: "KENIKMATAN KRETEK MODERN", i1b: "DENGAN", i2: "Kekayaan Rasa.",
      sliderLabel: "Geser atas atau bawah untuk membandingkan", logout: "Keluar",
      nHome: "HOME", nProduct: "PRODUCT", nSupport: "SUPPORT",
      tag1: "KNOW WHAT", tag2: "MATTERS", mq: "REFINED CRAFTMANSHIP", pt: "DUNHILL HAND CRAFTED KRETEK",
      fHelp: "Need Help?", fHours: "MONDAY - FRIDAY • 9AM - 6PM<br>SATURDAY • 9AM - 12PM<br>EXCLUDE SUNDAY AND PUBLIC HOLIDAYS",
      fLinks: "Quick Links", fTerms: "TERMS & CONDITIONS", fPrivacy: "PRIVACY POLICY", fCookies: "COOKIES POLICY", fWhere: "Where To Buy?",
    },
  };
  // Teks default (EN) diambil dari HTML; ID hanya menimpa saat dipilih.
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch {} },
  };

  /* =========================================================
     1. LANGUAGE
     ========================================================= */
  const Lang = (() => {
    const btns = $$("[data-lang]");
    let current = "en";
    function render(lang) {
      const dict = COPY[lang];
      if (dict.title) document.title = dict.title;
      $$("[data-i18n]").forEach(el => { const v = dict[el.dataset.i18n]; if (v != null) { if (el.hasAttribute("data-i18n-html")) el.innerHTML = v; else el.textContent = v; } });
      $$("[data-i18n-aria]").forEach(el => { const v = dict[el.dataset.i18nAria]; if (v != null) el.setAttribute("aria-label", v); });
      document.documentElement.lang = lang;
      document.dispatchEvent(new CustomEvent("dm:lang", { detail: lang }));
      btns.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    }
    function set(lang) {
      if (!COPY[lang] || lang === current) return;
      current = lang;
      store.set("dm_lang", lang);
      const url = new URL(location.href); url.searchParams.set("lang", lang); history.replaceState(null, "", url);
      if (reduceMotion) return render(lang);
      document.body.classList.add("is-switching");
      setTimeout(() => { render(lang); requestAnimationFrame(() => document.body.classList.remove("is-switching")); }, 280);
    }
    function init() {
      const q = new URLSearchParams(location.search).get("lang");
      const initial = (q && COPY[q]) ? q : (store.get("dm_lang") || (/^id\b/i.test(navigator.language || "") ? "id" : "en"));
      btns.forEach(b => b.addEventListener("click", () => set(b.dataset.lang)));
      render("en"); // sinkronkan aria-label awal
      if (initial !== "en") { current = initial; render(initial); }
    }
    return { init };
  })();

  /* =========================================================
     2. NAV
     ========================================================= */
  function initNav() {
    const nav = $("[data-nav]");
    const burger = $("[data-burger]");
    const dd = $(".nav__dd");
    const ddBtn = $("[data-dd]");
    burger.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", String(open));
    });
    ddBtn.addEventListener("click", e => {
      e.stopPropagation();
      const open = dd.classList.toggle("is-open");
      ddBtn.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", e => { if (!dd.contains(e.target)) { dd.classList.remove("is-open"); ddBtn.setAttribute("aria-expanded", "false"); } });
    document.addEventListener("keydown", e => { if (e.key === "Escape") { dd.classList.remove("is-open"); nav.classList.remove("is-open"); } });
    $$(".nav__links a").forEach(a => a.addEventListener("click", () => nav.classList.remove("is-open")));
    /* desktop: hover/focus membuka panel product tanpa flicker */
    if (window.matchMedia("(hover: hover) and (min-width: 768px)").matches) {
      let t; dd.addEventListener("mouseenter", () => { clearTimeout(t); dd.classList.add("is-open"); ddBtn.setAttribute("aria-expanded", "true"); });
      dd.addEventListener("mouseleave", () => { t = setTimeout(() => { dd.classList.remove("is-open"); ddBtn.setAttribute("aria-expanded", "false"); }, 160); });
    }
    const out = $("[data-logout]"); if (out) out.addEventListener("click", () => { try { sessionStorage.removeItem("dm_auth"); } catch (e) {} });
  }

  /* GHW fixed di bawah: sisakan ruang agar footer tidak tertutup */
  function initGhw() {
    const g = $("[data-ghw]"); if (!g) return;
    const set = () => document.documentElement.style.setProperty("--ghw-h", g.offsetHeight + "px");
    set(); if ("ResizeObserver" in window) new ResizeObserver(set).observe(g); else window.addEventListener("resize", set);
    const img = $("img", g); if (img && !img.complete) img.addEventListener("load", set, { once: true });
  }

  /* =========================================================
     3. COMPARE — vertical (top/bottom). Hanya area foto; blok hitam tidak terpengaruh.
     ========================================================= */
  const Compare = (() => {
    const root = $("[data-compare]");
    const handle = $(".compare__handle", root);
    const imgs = $$("[data-parallax]", root);
    let target = 53, current = 53, dragging = false, interacted = false;
    let rect = root.getBoundingClientRect();
    let mx = 0, my = 0, cmx = 0, cmy = 0;
    const timers = [];

    const setFromY = y => { target = clamp(((y - rect.top) / rect.height) * 100, 0, 100); };
    const mark = () => { if (interacted) return; interacted = true; root.classList.add("has-interacted"); timers.forEach(clearTimeout); };
    const measure = () => { rect = root.getBoundingClientRect(); };

    root.addEventListener("pointerdown", e => {
      if (e.button !== 0) return;
      measure(); mark();
      // touch: drag hanya dari handle (scroll vertikal tetap jalan di mobile); area lain = tap-to-jump
      if (e.pointerType !== "mouse" && !handle.contains(e.target)) { setFromY(e.clientY); return; }
      dragging = true; root.classList.add("is-dragging");
      root.setPointerCapture(e.pointerId); setFromY(e.clientY);
    });
    root.addEventListener("pointermove", e => {
      if (dragging) setFromY(e.clientY);
      if (finePointer && !reduceMotion) {
        mx = ((e.clientX - rect.left) / rect.width - .5) * 2;
        my = ((e.clientY - rect.top) / rect.height - .5) * 2;
      }
    });
    const end = e => { if (!dragging) return; dragging = false; root.classList.remove("is-dragging"); try { root.releasePointerCapture(e.pointerId); } catch {} };
    root.addEventListener("pointerup", end);
    root.addEventListener("pointercancel", end);
    root.addEventListener("pointerleave", () => { mx = 0; my = 0; });
    // mobile: tap-to-jump & drag handle harus menang atas scroll
    handle.addEventListener("touchmove", e => e.preventDefault(), { passive: false });

    handle.addEventListener("keydown", e => {
      const step = e.shiftKey ? 10 : 2;
      const map = { ArrowUp: -step, ArrowLeft: -step, ArrowDown: step, ArrowRight: step };
      if (e.key in map) target = clamp(target + map[e.key], 0, 100);
      else if (e.key === "Home") target = 0; else if (e.key === "End") target = 100;
      else if (e.key === "PageUp") target = clamp(target - 25, 0, 100);
      else if (e.key === "PageDown") target = clamp(target + 25, 0, 100);
      else return;
      e.preventDefault(); mark();
    });
    addEventListener("resize", measure, { passive: true });
    addEventListener("scroll", measure, { passive: true });

    function intro() {
      const s = Number(root.dataset.start) || 53;
      target = current = s;
      if (reduceMotion) return;
      [[1000, s - 16], [1800, s + 12], [2600, s]].forEach(([t, v]) => timers.push(setTimeout(() => { if (!interacted) target = v; }, t)));
    }
    let lastAria = -1;
    function tick() {
      current = lerp(current, target, reduceMotion ? 1 : (dragging ? .35 : .12));
      if (Math.abs(current - target) < .01) current = target;
      root.style.setProperty("--pos", current.toFixed(3) + "%");
      const r = Math.round(current);
      if (r !== lastAria) { handle.setAttribute("aria-valuenow", r); lastAria = r; }
      if (!reduceMotion) {
        cmx = lerp(cmx, mx, .06); cmy = lerp(cmy, my, .06);
        imgs.forEach(img => {
          const d = Number(img.dataset.parallax) || 1;
          img.style.setProperty("--px", (cmx * 9 * d).toFixed(2) + "px");
          img.style.setProperty("--py", (cmy * 6 * d).toFixed(2) + "px");
        });
      }
      requestAnimationFrame(tick);
    }
    return { init() { intro(); requestAnimationFrame(tick); } };
  })();

  /* =========================================================
     4. MARQUEE (multi-instance, reacts to scroll velocity)
     ========================================================= */
  const Marquees = (() => {
    const items = $$("[data-marquee]").map(root => ({
      root, track: $("[data-marquee-track]", root), tpl: null, x: 0, unit: 0,
      dir: root.classList.contains("marquee--dark") ? 1 : -1,
    }));
    let vel = 0, lastY = scrollY;
    function build(m) {
      if (!m.tpl) m.tpl = m.track.firstElementChild.cloneNode(true);
      m.track.innerHTML = "";
      const first = m.tpl.cloneNode(true); m.track.appendChild(first);
      m.unit = first.getBoundingClientRect().width || 400;
      const n = Math.ceil((m.root.offsetWidth * 2) / m.unit) + 2;
      for (let i = 1; i < n; i++) { const c = m.tpl.cloneNode(true); c.setAttribute("aria-hidden", "true"); m.track.appendChild(c); }
      m.x = m.dir < 0 ? m.x % m.unit : -m.unit + (m.x % m.unit);
    }
    function tick() {
      vel = lerp(vel, scrollY - lastY, .1); lastY = scrollY;
      const sp = .6 + Math.min(Math.abs(vel) * .35, 8);
      items.forEach(m => {
        m.x += m.dir * sp;
        if (m.dir < 0 && m.x <= -m.unit) m.x += m.unit;
        if (m.dir > 0 && m.x >= 0) m.x -= m.unit;
        m.track.style.transform = `translate3d(${m.x.toFixed(2)}px,0,0)`;
      });
      requestAnimationFrame(tick);
    }
    function init() {
      items.forEach(build);
      let t; addEventListener("resize", () => { clearTimeout(t); t = setTimeout(() => items.forEach(build), 150); });
      if (document.fonts) document.fonts.ready.then(() => items.forEach(build));
      document.addEventListener("dm:lang", () => items.forEach(m => { m.tpl = null; build(m); }));
      if (!reduceMotion) requestAnimationFrame(tick);
    }
    return { init };
  })();

  /* Video: putar hanya saat terlihat (hemat baterai), poster bila reduced-motion */
  function initVideo() {
    const vids = $$("[data-video]"); if (!vids.length) return;
    if (reduceMotion) { vids.forEach(v => { v.removeAttribute("autoplay"); v.pause(); }); return; }
    const io = new IntersectionObserver(es => es.forEach(e => {
      const v = e.target; if (e.isIntersecting) { const pr = v.play(); if (pr && pr.catch) pr.catch(() => {}); } else v.pause();
    }), { threshold: .15 });
    vids.forEach(v => io.observe(v));
  }

  /* =========================================================
     5. CAROUSEL — infinite, drag / swipe / arrows / keyboard / autoplay
     ========================================================= */
  const Carousel = (() => {
    const root = $("[data-carousel]");
    const viewport = $("[data-carousel-viewport]", root);
    const track = $("[data-carousel-track]", root);
    const base = $$(".card", track);
    const N = base.length, SETS = 5;
    let cards = [], index = N * 2 + 2, auto = null, locked = false;
    let startX = 0, dragDx = 0, dragging = false, moved = false;

    function build() {
      for (let s = 1; s < SETS; s++) base.forEach(c => { const k = c.cloneNode(true); k.setAttribute("aria-hidden", "true"); k.querySelectorAll("[data-i18n]").forEach(e => e.removeAttribute("data-i18n")); track.appendChild(k); });
      cards = $$(".card", track);
    }
    // Teks klon ikut bahasa: sync dari kartu asli
    function syncClones() {
      cards.forEach((c, i) => {
        if (i < N) return;
        const src = base[i % N]; const a = $$("strong, span", c.querySelector(".card__cap")); const b = $$("strong, span", src.querySelector(".card__cap"));
        a.forEach((el, k) => { if (el.textContent !== b[k].textContent) el.textContent = b[k].textContent; });
      });
    }
    function offsetFor(i, dx = 0) {
      const c = cards[i];
      const center = c.offsetLeft + c.offsetWidth / 2;
      return viewport.clientWidth / 2 - center + dx;
    }
    function render(animate = true, dx = 0) {
      track.classList.toggle("is-jump", !animate);
      track.style.transform = `translate3d(${offsetFor(index, dx)}px,0,0)`;
      cards.forEach((c, i) => c.classList.toggle("is-active", i === index));
      if (!animate) { void track.offsetWidth; track.classList.remove("is-jump"); }
    }
    function go(i) {
      if (locked) { render(true); return; }
      index = i; locked = true; render(true);
      setTimeout(() => {
        // loncat tanpa transisi ke set tengah supaya tak ada ujung
        if (index < N || index >= N * (SETS - 1)) { index = N * 2 + (index % N); render(false); }
        locked = false;
      }, reduceMotion ? 0 : 820);
    }
    const next = () => go(index + 1), prev = () => go(index - 1);

    function play() { if (reduceMotion) return; stop(); auto = setInterval(next, 5200); }
    function stop() { clearInterval(auto); }

    let lastX = 0, lastT = 0, vx = 0, raf = 0;
    viewport.addEventListener("pointerdown", e => {
      if (e.button !== 0 || locked) return;
      dragging = true; moved = false; startX = lastX = e.clientX; lastT = performance.now(); vx = 0; dragDx = 0; stop();
      try { viewport.setPointerCapture(e.pointerId); } catch {}
    });
    viewport.addEventListener("pointermove", e => {
      if (!dragging) return;
      dragDx = e.clientX - startX;
      const t = performance.now(), dt = Math.max(1, t - lastT);
      vx = .8 * vx + .2 * ((e.clientX - lastX) / dt); lastX = e.clientX; lastT = t;
      if (!moved && Math.abs(dragDx) > 6) { moved = true; viewport.classList.add("is-dragging"); }
      if (moved && !raf) raf = requestAnimationFrame(() => { raf = 0; if (dragging) render(false, dragDx); });
    });
    const up = e => {
      if (!dragging) return; dragging = false; viewport.classList.remove("is-dragging");
      try { viewport.releasePointerCapture(e.pointerId); } catch {}
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      const w = cards[index].offsetWidth;
      // geser jauh ATAU flick cepat = pindah kartu
      if (dragDx < -w * .12 || (vx < -.45 && dragDx < -12)) next();
      else if (dragDx > w * .12 || (vx > .45 && dragDx > 12)) prev();
      else render(true);
      play();
    };
    viewport.addEventListener("pointerup", up); viewport.addEventListener("pointercancel", up);
    // trackpad / mouse wheel horizontal: ikut jari, lepas = pindah kartu
    let wAcc = 0, wTimer = 0, wRaf = 0;
    viewport.addEventListener("wheel", e => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; // scroll vertikal biarkan normal
      e.preventDefault();
      if (locked || dragging) return;
      stop();
      wAcc -= e.deltaX;
      wAcc = Math.max(-cards[index].offsetWidth * 1.2, Math.min(cards[index].offsetWidth * 1.2, wAcc));
      viewport.classList.add("is-dragging");
      if (!wRaf) wRaf = requestAnimationFrame(() => { wRaf = 0; render(false, wAcc); });
      clearTimeout(wTimer);
      wTimer = setTimeout(() => {
        const w = cards[index].offsetWidth, d = wAcc; wAcc = 0;
        viewport.classList.remove("is-dragging");
        if (d < -w * .12) next(); else if (d > w * .12) prev(); else render(true);
        play();
      }, 110);
    }, { passive: false });
    // klik kartu samping = jadikan aktif
    track.addEventListener("click", e => { if (moved) return; const c = e.target.closest(".card"); if (!c) return; const i = cards.indexOf(c); if (i !== index) go(i); });

    $("[data-next]", root).addEventListener("click", () => { next(); play(); });
    $("[data-prev]", root).addEventListener("click", () => { prev(); play(); });
    root.setAttribute("tabindex", "0");
    root.addEventListener("keydown", e => { if (e.key === "ArrowRight") { next(); play(); } if (e.key === "ArrowLeft") { prev(); play(); } });
    root.addEventListener("mouseenter", stop); root.addEventListener("mouseleave", play);

    function init() {
      build(); syncClones(); render(false);
      addEventListener("resize", () => render(false));
      if (document.fonts) document.fonts.ready.then(() => render(false));
      $$("img", track).forEach(i => i.addEventListener("load", () => render(false)));
      new MutationObserver(syncClones).observe(root, { subtree: true, childList: true, characterData: true });
      if ("IntersectionObserver" in window) new IntersectionObserver(es => es.forEach(en => en.isIntersecting ? play() : stop()), { threshold: .3 }).observe(root);
    }
    return { init };
  })();

  /* =========================================================
     6. REVEAL + SCROLL FX
     ========================================================= */
  function initReveal() {
    const items = $$("[data-reveal]");
    $$(".pillar").forEach((el, i) => el.style.setProperty("--d", `${i * .14}s`));
    if (!("IntersectionObserver" in window) || reduceMotion) { items.forEach(el => el.classList.add("is-in")); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { threshold: .25, rootMargin: "0px 0px -8% 0px" });
    items.forEach(el => io.observe(el));
  }

  function initScrollFx() {
    const nav = $("[data-nav]");
    const tray = $(".tray"), trayImg = $("[data-tray]");
    const ind = $(".indulge"), indImg = $("[data-indulge]");
    const pillars = $(".pillars");
    let ticking = false;
    const prog = el => { const r = el.getBoundingClientRect(); const vh = innerHeight; return { p: clamp((vh - r.top) / (vh + r.height), 0, 1), r }; };
    const update = () => {
      nav.classList.toggle("is-scrolled", scrollY > 8);
      if (!reduceMotion) {
        let { p, r } = prog(tray); trayImg.style.setProperty("--ty", ((p - .5) * -r.height * .1).toFixed(1) + "px"); trayImg.style.setProperty("--ts", (1.02 + p * .06).toFixed(3));
        ({ p, r } = prog(ind)); indImg.style.setProperty("--iy", ((p - .5) * -r.height * .08).toFixed(1) + "px"); indImg.style.setProperty("--is", (1.02 + p * .06).toFixed(3));
        pillars.style.setProperty("--topo-y", (pillars.getBoundingClientRect().top * -.12).toFixed(1) + "px");
      }
      ticking = false;
    };
    addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    addEventListener("resize", update, { passive: true });
    update();
  }

  /* =========================================================
     BOOT
     ========================================================= */
  function boot() {
    Lang.init(); initNav(); initGhw(); initVideo(); Marquees.init(); Compare.init(); Carousel.init(); initReveal(); initScrollFx();
    const heroImgs = $$(".compare__img");
    const ready = () => requestAnimationFrame(() => { document.body.classList.remove("is-loading"); document.body.classList.add("is-ready"); });
    Promise.all(heroImgs.map(img => img.complete ? Promise.resolve() : new Promise(r => { img.addEventListener("load", r, { once: true }); img.addEventListener("error", r, { once: true }); }))).then(ready);
    setTimeout(ready, 2500);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
