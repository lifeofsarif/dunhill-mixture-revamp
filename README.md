# Dunhill Mixture — Revamp · v01 WIP

- `index.html` → **Unbranded** (sebelum login)
- `home/index.html` → **Branded** (setelah login), hero split **atas/bawah**; blok hitam "HITAM JUGA BISA SMOOTH" tetap diam (tidak kena slider)
- Link: `/` dan `/home/`

Static site (HTML/CSS/JS vanilla, tanpa build step) — siap GitHub Pages.

## Struktur
```
index.html
assets/
  css/style.css      → token warna, layout desktop/tablet/mobile
  js/main.js         → slider before/after, i18n EN/ID, marquee, reveal, magnetic button
  img/hero-before*.jpg, hero-after*.jpg  (desktop 2880×1430, mobile crop 905×1430)
  img/topo.webp      → tekstur topografi (asli Figma)
  fonts/             → BebasNeue-Regular.ttf (OFL, self-hosted) + taruh Gotham .woff2 di sini
  css/branded.css, js/branded.js → halaman branded
  branded/           → aset halaman branded (PLACEHOLDER, lihat di bawah)
```

## Ganti aset / copy
- Hero: timpa file di `assets/img/` dengan nama sama (JPG/WebP q80 sesuai SOP).
- Copy EN/ID: object `COPY` di `assets/js/main.js`.
- Link CTA (Register / Experience): object `LINKS` di `assets/js/main.js`.
- Posisi awal slider: `data-start-desktop` / `data-start-mobile` di `index.html`.
- Bahasa bisa di-deeplink: `?lang=id`.

## Preview lokal (live reload)
- Terminal VS Code: `npm run dev` → satu server di http://localhost:5500 untuk seluruh flow: `/` (Unbranded) → `/register/` → `/home/` (Branded)
- Atau klik kanan `home/index.html` → **Open with Live Server** (extension `ritwickdey.LiveServer`).

## Preview lokal (alternatif)
Buka folder di VS Code → extension **Live Server** → "Go Live". Atau: `python3 -m http.server 8080`.

## Publish ke GitHub Pages (akun lifeofsarif)
```bash
git init && git add . && git commit -m "Unbranded landing v01"
git branch -M main
git remote add origin https://github.com/lifeofsarif/dunhill-mixture-revamp.git
git push -u origin main
```
GitHub → repo → Settings → Pages → Source: *Deploy from a branch* → `main` / `root`.
URL: https://lifeofsarif.github.io/dunhill-mixture-revamp/

> Repo publik → set `noindex` sudah aktif di `<head>`. Kalau perlu lebih privat, pakai repo private + Pages (butuh plan Pro) atau Netlify/Vercel dengan password.

## Branded — aset placeholder yang perlu ditimpa dari Figma
Aset di `assets/branded/` sementara di-crop dari PNG design. Timpa dengan nama file sama:
`hero-before(.jpg|-mobile.jpg)`, `hero-after(...)`, `lifestyle-tray.jpg`, `card-fine-cuts.jpg`, `card-cloves.jpg` (nanti bisa diganti video), `card-choco-mocha.jpg`, `rich-taste.jpg` (tanpa teks), `logo-dunhill.png`, `warning-visual.jpg`, `retail-*.png` (idealnya SVG).
Copy EN/ID ada di `COPY` pada `assets/js/branded.js`. Posisi awal slider: `data-start` di `home/index.html`.

## Flow (v02)
`/` (Unbranded) → CTA REGISTER / EXPERIENCE → `/register/` (Sign in / Register, demo front-end only) → `/home/` (Branded). Logout di navbar → kembali ke `/`.

- GHW (`assets/branded/ghw*.webp`) fixed di bawah layar pada halaman Branded.
- Font Gotham (licensed, dari handoff) di `assets/fonts/` (woff2). Playfair Display Italic untuk "A Rich Taste."
- Asset final 4x dari folder handoff sudah di-resize (JPG/WebP q72–90). File mentah ada di `_figma_export/` (gitignored) → pindahkan ke `/Volumes/HDD_6TB/00_ARCHIVE_&_RAW`.
- File lama tidak terpakai (aman dihapus): `assets/img/topo.svg`, `assets/branded/retail-*.png`, `assets/branded/warning-visual.jpg`.
