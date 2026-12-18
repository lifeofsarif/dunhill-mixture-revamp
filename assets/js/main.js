/* =========================================================
   DUNHILL MIXTURE — UNBRANDED LANDING · interactions
   Vanilla JS, no dependencies.
   ========================================================= */
(() => {
  "use strict";

  /* ---------- CONFIG: link CTA (ganti saat flow login/register siap) ---------- */
  const LINKS = {
    register:   "register/",
    experience: "register/",
  };

  /* ---------- COPY ---------- */
  const COPY = {
    en: {
      title: "Your Next Signature",
      tagline: "YOUR NEXT SIGNATURE",
      register: "REGISTER",
      hero1: "DISCOVER BEYOND,",
      hero2: "THERE'S MORE TO BLACK",
      marquee: "REFINED CRAFTSMANSHIP",
      p1t: "DRAWN FROM HERITAGE",
      p1d: "A legacy that continues to be perfected.",
      p2t: "WORLD-CLASS PRECISION",
      p2d: "A choice of flavors, precision without compromise.",
      p3t: "EFFORTLESSLY SMOOTH",
      p3d: "A balanced, well-crafted blend.",
      cta: "EXPERIENCE IT NOW",
      sliderLabel: "Drag to compare before and after",
    },
    id: {
      title: "Temukan Keistimewaan",
      tagline: "TEMUKAN KEISTIMEWAAN",
      register: "DAFTAR",
      hero1: "TEMUKAN KEISTIMEWAANNYA,",
      hero2: "BUKAN SEKADAR HITAM",
      marquee: "REFINED CRAFTSMANSHIP",
      p1t: "TERINSPIRASI DARI TRADISI",
      p1d: "Warisan yang terus disempurnakan.",
      p2t: "KUALITAS KELAS DUNIA",
      p2d: "Rasa pilihan, presisi tanpa kompromi.",
      p3t: "RINGAN DAN HALUS",
      p3d: "Racikan yang seimbang dan terjaga.",
      cta: "RASAKAN SEKARANG",
      sliderLabel: "Geser untuk membandingkan",
    },
  };

  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer  = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const isMobile = () => matchMedia("(max-width: 767px)").matches;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch {} },
  };

  /* =========================================================
     1. LANGUAGE (EN / ID)
     ========================================================= */
  const Lang = (() => {
    const btns = $$("[data-lang]");
    let current = "en";

    function render(lang) {
      const dict = COPY[lang];
      if (dict.title) document.title = dict.title;
      $$("[data-i18n]").forEach(el => {
        const v = dict[el.dataset.i18n];
        if (v != null) el.textContent = v;
      });
      $$("[data-i18n-aria]").forEach(el => {
        const v = dict[el.dataset.i18nAria];
        if (v != null) el.setAttribute("aria-label", v);
      });
      document.documentElement.lang = lang;
      btns.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
      Marquee.rebuild();
    }

    function set(lang, animate = true) {
      if (!COPY[lang] || lang === current) return;
      current = lang;
      store.set("dm_lang", lang);
      const url = new URL(location.href);
      url.searchParams.set("lang", lang);
      history.replaceState(null, "", url);
      if (!animate || reduceMotion) return render(lang);
      document.body.classList.add("is-switching");
      setTimeout(() => {
        render(lang);
        requestAnimationFrame(() => document.body.classList.remove("is-switching"));
      }, 280);
    }

    function init() {
      const q = new URLSearchParams(location.search).get("lang");
      const initial = (q && COPY[q]) ? q : (store.get("dm_lang") || (/^id\b/i.test(navigator.language || "") ? "id" : "en"));
      btns.forEach(b => b.addEventListener("click", () => set(b.dataset.lang)));
      if (initial !== "en") { current = initial; render(initial); }
    }
    return { init, set };
  })();

  /* =========================================================
     2. BEFORE / AFTER COMPARE SLIDER
     ========================================================= */
  const Compare = (() => {
    const root = $("[data-compare]");
    if (!root) return { init() {} };
    const handle = $(".compare__handle", root);
    const imgs = $$("[data-parallax]", root);

    let target = 50, current = 50, dragging = false, interacted = false;
    let rect = root.getBoundingClientRect();
    // parallax
    let mx = 0, my = 0, cmx = 0, cmy = 0, scrollY = 0;

    const startPos = () => Number(isMobile() ? root.dataset.startMobile : root.dataset.startDesktop) || 50;

    function setFromClientX(x) {
      target = clamp(((x - rect.left) / rect.width) * 100, 0, 100);
    }

    function markInteracted() {
      if (interacted) return;
      interacted = true;
      root.classList.add("has-interacted");
      introTimers.forEach(clearTimeout);
    }

    /* pointer */
    root.addEventListener("pointerdown", e => {
      if (e.button !== 0) return;
      rect = root.getBoundingClientRect();
      markInteracted();
      // di touch: hanya drag kalau mulai dari handle, area lain = tap-to-jump (biar scroll vertikal tetap jalan)
      if (e.pointerType !== "mouse" && !handle.contains(e.target)) {
        setFromClientX(e.clientX);
        return;
      }
      dragging = true;
      root.classList.add("is-dragging");
      root.setPointerCapture(e.pointerId);
      setFromClientX(e.clientX);
    });
    root.addEventListener("pointermove", e => {
      if (dragging) setFromClientX(e.clientX);
      if (finePointer && !reduceMotion) {
        mx = ((e.clientX - rect.left) / rect.width - .5) * 2;
        my = ((e.clientY - rect.top) / rect.height - .5) * 2;
      }
    });
    const end = e => {
      if (!dragging) return;
      dragging = false;
      root.classList.remove("is-dragging");
      try { root.releasePointerCapture(e.pointerId); } catch {}
    };
    root.addEventListener("pointerup", end);
    root.addEventListener("pointercancel", end);
    root.addEventListener("pointerleave", () => { mx = 0; my = 0; });

    /* keyboard */
    handle.addEventListener("keydown", e => {
      const step = e.shiftKey ? 10 : 2;
      const map = { ArrowLeft: -step, ArrowDown: -step, ArrowRight: step, ArrowUp: step };
      if (e.key in map) target = clamp(target + map[e.key], 0, 100);
      else if (e.key === "Home") target = 0;
      else if (e.key === "End") target = 100;
      else if (e.key === "PageDown") target = clamp(target - 25, 0, 100);
      else if (e.key === "PageUp") target = clamp(target + 25, 0, 100);
      else return;
      e.preventDefault();
      markInteracted();
    });

    addEventListener("resize", () => { rect = root.getBoundingClientRect(); }, { passive: true });
    addEventListener("scroll", () => { scrollY = window.scrollY; rect = root.getBoundingClientRect(); }, { passive: true });

    /* intro hint: sweep kecil supaya user paham bisa digeser */
    const introTimers = [];
    function intro() {
      const s = startPos();
      target = current = s;
      if (reduceMotion) return;
      const seq = [[900, s - 14], [1700, s + 8], [2400, s]];
      seq.forEach(([t, v]) => introTimers.push(setTimeout(() => { if (!interacted) target = v; }, t)));
    }

    /* render loop */
    let lastAria = -1;
    function tick() {
      const ease = dragging ? .35 : .12;
      current = lerp(current, target, reduceMotion ? 1 : ease);
      if (Math.abs(current - target) < .01) current = target;
      root.style.setProperty("--pos", current.toFixed(3) + "%");

      const r = Math.round(current);
      if (r !== lastAria) { handle.setAttribute("aria-valuenow", r); lastAria = r; }

      if (!reduceMotion) {
        cmx = lerp(cmx, mx, .06); cmy = lerp(cmy, my, .06);
        const sc = Math.min(scrollY, rect.height + 200);
        imgs.forEach(img => {
          const d = Number(img.dataset.parallax) || 1;
          img.style.setProperty("--px", (cmx * 10 * d).toFixed(2) + "px");
          img.style.setProperty("--py", (cmy * 6 * d + sc * .18).toFixed(2) + "px");
        });
      }
      requestAnimationFrame(tick);
    }

    function init() { intro(); requestAnimationFrame(tick); }
    return { init };
  })();

  /* =========================================================
     3. MARQUEE — infinite, speeds up with scroll velocity
     ========================================================= */
  const Marquee = (() => {
    const root = $("[data-marquee]");
    const track = $("[data-marquee-track]");
    let template = null, x = 0, unit = 0, vel = 0, lastY = window.scrollY, running = false;

    function rebuild() {
      if (!track) return;
      if (!template) template = track.firstElementChild.cloneNode(true);
      // sinkronkan teks template dengan bahasa aktif
      const live = track.firstElementChild.querySelector("[data-i18n]");
      template.querySelector("[data-i18n]").textContent = live ? live.textContent : "";
      track.innerHTML = "";
      const first = template.cloneNode(true);
      track.appendChild(first);
      unit = first.getBoundingClientRect().width || 400;
      const count = Math.ceil((root.offsetWidth * 2) / unit) + 2;
      for (let i = 1; i < count; i++) {
        const c = template.cloneNode(true);
        c.setAttribute("aria-hidden", "true");
        track.appendChild(c);
      }
      x = x % unit;
    }

    function tick() {
      const y = window.scrollY;
      vel = lerp(vel, (y - lastY), .1);
      lastY = y;
      const speed = 0.6 + Math.min(Math.abs(vel) * .35, 8);
      x -= speed;
      if (x <= -unit) x += unit;
      track.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
      requestAnimationFrame(tick);
    }

    function init() {
      if (!track) return;
      rebuild();
      let t; addEventListener("resize", () => { clearTimeout(t); t = setTimeout(rebuild, 150); });
      if (document.fonts) document.fonts.ready.then(rebuild);
      if (!reduceMotion && !running) { running = true; requestAnimationFrame(tick); }
    }
    return { init, rebuild };
  })();

  /* =========================================================
     4. SCROLL REVEAL + topo parallax + sticky topbar
     ========================================================= */
  function initReveal() {
    const items = $$("[data-reveal]");
    items.forEach((el, i) => {
      if (el.classList.contains("pillar")) el.style.setProperty("--d", `${(i % 3) * 0.14}s`);
    });
    if (!("IntersectionObserver" in window) || reduceMotion) { items.forEach(el => el.classList.add("is-in")); return; }
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { threshold: .25, rootMargin: "0px 0px -8% 0px" });
    items.forEach(el => io.observe(el));
  }

  function initScrollFx() {
    const bar = $("[data-topbar]");
    const pillars = $(".pillars");
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      bar && bar.classList.toggle("is-scrolled", y > 8);
      if (pillars && !reduceMotion) {
        const r = pillars.getBoundingClientRect();
        pillars.style.setProperty("--topo-y", (r.top * -0.12).toFixed(1) + "px");
      }
      ticking = false;
    };
    addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }

  /* =========================================================
     5. MAGNETIC BUTTONS (desktop only)
     ========================================================= */
  function initMagnetic() {
    $$("[data-cta]").forEach(a => { const href = LINKS[a.dataset.cta]; if (href) a.setAttribute("href", href); });
    if (!finePointer || reduceMotion) return;
    $$("[data-magnetic]").forEach(btn => {
      const strength = 0.28;
      btn.addEventListener("pointermove", e => {
        const r = btn.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        btn.style.setProperty("--mx", (dx * strength).toFixed(1) + "px");
        btn.style.setProperty("--my", (dy * strength).toFixed(1) + "px");
      });
      btn.addEventListener("pointerleave", () => {
        btn.style.setProperty("--mx", "0px");
        btn.style.setProperty("--my", "0px");
      });
    });
  }

  /* =========================================================
     BOOT
     ========================================================= */
  function boot() {
    Lang.init();
    Marquee.init();
    Compare.init();
    initReveal();
    initScrollFx();
    initMagnetic();

    const heroImgs = $$(".compare__img");
    const ready = () => requestAnimationFrame(() => {
      document.body.classList.remove("is-loading");
      document.body.classList.add("is-ready");
    });
    Promise.all(heroImgs.map(img => img.complete ? Promise.resolve() :
      new Promise(r => { img.addEventListener("load", r, { once: true }); img.addEventListener("error", r, { once: true }); })))
      .then(ready);
    setTimeout(ready, 2500); // failsafe
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
