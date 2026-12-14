/* =========================================================
   REGISTER / SIGN IN — demo flow (frontend only, no backend)
   unbranded (../index.html) → register → branded (../home/)
   ========================================================= */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const NEXT = "../home/";

  const COPY = {
    en: {
      title: "Sign in — BAT",
      demoNote: "Demo account — details are pre-filled, just press Sign In.", home: "HOME", support: "SUPPORT", signinT: "SIGN IN", regT: "REGISTER", email: "EMAIL ADDRESS", password: "PASSWORD", name: "FULL NAME", dob: "DATE OF BIRTH",
      emailPh: "you@email.com", passPh: "Enter a password", newPassPh: "Min. 8 characters", namePh: "Your name", forgot: "FORGOT PASSWORD?", signinBtn: "SIGN IN", registerBtn: "REGISTER", createBtn: "CREATE ACCOUNT",
      noAcc: "Don’t Have An Account?", haveAcc: "Already Have An Account?", saveNote: "You can save your details for next time by creating an account later",
      ageConfirm: "I confirm that I am 21 years or older and a current smoker.", showPw: "Show password",
      eEmail: "Please enter a valid email address.", ePass: "Please enter your password.", ePass8: "Password must be at least 8 characters.", eName: "Please enter your name.", eDob: "Please enter your date of birth.", eAge: "You must be 21 or older to continue.", eCheck: "Please confirm to continue." },
    id: {
      title: "Masuk — BAT",
      demoNote: "Akun demo — data sudah terisi, tinggal tekan Masuk.", home: "BERANDA", support: "BANTUAN", signinT: "MASUK", regT: "DAFTAR", email: "ALAMAT EMAIL", password: "KATA SANDI", name: "NAMA LENGKAP", dob: "TANGGAL LAHIR",
      emailPh: "kamu@email.com", passPh: "Masukkan kata sandi", newPassPh: "Min. 8 karakter", namePh: "Nama kamu", forgot: "LUPA KATA SANDI?", signinBtn: "MASUK", registerBtn: "DAFTAR", createBtn: "BUAT AKUN",
      noAcc: "Belum Punya Akun?", haveAcc: "Sudah Punya Akun?", saveNote: "Kamu bisa menyimpan data untuk lain waktu dengan membuat akun nanti",
      ageConfirm: "Saya menyatakan berusia 21 tahun atau lebih dan merupakan perokok aktif.", showPw: "Tampilkan kata sandi",
      eEmail: "Masukkan alamat email yang valid.", ePass: "Masukkan kata sandi kamu.", ePass8: "Kata sandi minimal 8 karakter.", eName: "Masukkan nama kamu.", eDob: "Masukkan tanggal lahir kamu.", eAge: "Kamu harus berusia 21 tahun atau lebih.", eCheck: "Centang untuk melanjutkan." }
  };
  let lang = "en";
  const t = k => (COPY[lang] && COPY[lang][k]) || COPY.en[k] || k;

  function apply() {
    document.documentElement.lang = lang;
    document.title = ((document.querySelector('[data-view-id="register"]') || {}).hidden === false ? (lang === "id" ? "Daftar" : "Register") : t("title").split(" — ")[0]) + " — BAT";
    $$("[data-i18n]").forEach(e => { e.textContent = t(e.dataset.i18n); });
    $$("[data-i18n-ph]").forEach(e => { e.placeholder = t(e.dataset.i18nPh); });
    $$("[data-i18n-aria]").forEach(e => { e.setAttribute("aria-label", t(e.dataset.i18nAria)); });
    $$(".lang__btn").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  }
  function setLang(l, animate) {
    if (l === lang) return;
    lang = l; try { localStorage.setItem("dm_lang", l); } catch (e) {}
    if (!animate) return apply();
    document.body.classList.add("is-switching");
    setTimeout(() => { apply(); document.body.classList.remove("is-switching"); }, 260);
  }
  try { const q = new URLSearchParams(location.search).get("lang"); const s = localStorage.getItem("dm_lang"); const l = q || s || (/^id\b/i.test(navigator.language || "") ? "id" : "en"); if (l && COPY[l]) lang = l; } catch (e) {}
  apply();
  $$(".lang__btn").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang, true)));

  /* ----- view switch ----- */
  function show(v, push) {
    $$(".view").forEach(s => { const on = s.dataset.viewId === v; s.hidden = !on; });
    document.body.dataset.view = v;
    document.title = (v === "register" ? (lang === "id" ? "Daftar" : "Register") : t("title").split(" — ")[0]) + " — BAT";
    const h = $(`[data-view-id="${v}"] .title`); if (h) { h.setAttribute("tabindex", "-1"); }
    if (push) history.replaceState(null, "", v === "register" ? "#register" : "#signin");
  }
  $$("[data-go]").forEach(b => b.addEventListener("click", () => { show(b.dataset.go, true); window.scrollTo({ top: 0, behavior: "smooth" }); }));
  show(location.hash === "#register" ? "register" : "signin");

  /* ----- password toggle ----- */
  $$("[data-toggle-pw]").forEach(b => b.addEventListener("click", () => {
    const i = $("input", b.parentElement); const on = i.type === "password";
    i.type = on ? "text" : "password"; b.setAttribute("aria-pressed", String(on));
  }));

  /* ----- validation ----- */
  const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  const age = d => { const b = new Date(d); if (isNaN(b)) return -1; const n = new Date(); let a = n.getFullYear() - b.getFullYear(); const m = n.getMonth() - b.getMonth(); if (m < 0 || (m === 0 && n.getDate() < b.getDate())) a--; return a; };
  function setErr(el, msg) { const f = el.closest(".field"); const e = f ? $("[data-err]", f) : el.closest("form").querySelector(".err--check"); if (f) f.classList.toggle("is-error", !!msg); if (e) e.textContent = msg || ""; return !msg; }

  function validate(form) {
    const kind = form.dataset.form, f = form.elements; let ok = true, first = null;
    const chk = (el, msg) => { const r = setErr(el, msg); if (!r && !first) first = el; ok = ok && r; };
    chk(f.email, emailOk(f.email.value.trim()) ? "" : t("eEmail"));
    if (kind === "signin") chk(f.password, f.password.value ? "" : t("ePass"));
    else {
      chk(f.name, f.name.value.trim() ? "" : t("eName"));
      chk(f.dob, !f.dob.value ? t("eDob") : age(f.dob.value) < 21 ? t("eAge") : "");
      chk(f.password, f.password.value.length >= 8 ? "" : t("ePass8"));
      const c = f.age; const e = form.querySelector(".err--check"); e.textContent = c.checked ? "" : t("eCheck"); if (!c.checked) { ok = false; if (!first) first = c; }
    }
    if (first) first.focus();
    return ok;
  }
  $$("form").forEach(form => {
    $$("input", form).forEach(i => i.addEventListener("input", () => { const f = i.closest(".field"); if (f) { f.classList.remove("is-error"); const e = $("[data-err]", f); if (e) e.textContent = ""; } }));
    form.addEventListener("submit", e => {
      e.preventDefault();
      if (!validate(form)) return;
      const btn = $(".btn", form); btn.classList.add("is-loading");
      try { sessionStorage.setItem("dm_auth", "1"); localStorage.setItem("dm_lang", lang); } catch (err) {}
      setTimeout(() => { document.body.classList.add("is-leaving"); setTimeout(() => { location.href = NEXT + (lang === "id" ? "?lang=id" : ""); }, 520); }, 700);
    });
  });

  requestAnimationFrame(() => document.body.classList.remove("is-loading"));
})();
