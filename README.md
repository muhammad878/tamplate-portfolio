# Personal Portfolio — Muhammad Jalaluddin Mahfudho (`tamplate-portfolio`)

Website portofolio responsif dan ringan (HTML5, CSS3, Vanilla JavaScript) yang dioptimalkan untuk performa halus **60fps di perangkat mobile maupun desktop**, dilengkapi halaman **CV ATS-Friendly (Harvard Style)** siap cetak ke PDF.

## Fitur Utama
- **Desain Modern & Responsif Mobile-First:** Layout adaptif untuk layar HP dan desktop, menu navigasi mobile dengan pengunci scroll, serta dukungan `prefers-reduced-motion`.
- **Optimasi Animasi Halus di HP:**
  - Semua listener scroll bersifat `passive: true` dengan *throttling* `requestAnimationFrame` (tanpa pemblokir scroll).
  - Animasi Hero (*code typing* & *floating badges*) otomatis berhenti sementara (*pause*) saat keluar dari layar lewat `IntersectionObserver`.
  - Efek 3D *tilt* aktif hanya pada pointer mouse desktop (`hover: hover`), sementara di HP memakai interaksi sentuh yang ringan.
  - Animasi folder arsip 3D (*My Journey*) murni CSS GPU (`transform` & `opacity`).
- **Halaman CV ATS Terintegrasi:** Tautan langsung ke `assets/cv-muhammad-jalaluddin.html` yang bisa langsung dicetak (`Ctrl + P` → Save as PDF).
- **Aset Preview Lokal Ringan:** Seluruh preview proyek dan arsip perjalanan menggunakan SVG lokal (`~1–2 KB`) sehingga tampil instan bahkan saat dibuka secara offline (`file://`).

## Daftar Bagian Halaman (`index.html`)
1. **Hero (`#home`):** Judul utama, *floating badges* interaktif, animasi ketikan kode ringan, dan bar status (*Open to Work*, lokasi, tanggal hari ini, tombol *Scroll Down*).
2. **About Me (`#about`):** Ringkasan profil, kartu foto profil interaktif, riwayat pendidikan (*UNISNU Jepara*), Tech Stack (Languages, Data Science/AI, Tools), *Workflow Philosophy*, dan fokus keahlian.
3. **Selected Works (`#projects`):** Etalase 7 proyek nyata:
   - [Shift Closing Calculator (Three.js 3D)](https://github.com/muhammad878/shift-closing-calculator)
   - [GIS UMKM Rengging](https://gis-umkm-rengging.pages.dev/)
   - Olist E-Commerce Public Data Dashboard (100K+ Orders — Python & Streamlit)
   - [Panduan NPWP Magang (KPP Pratama Jepara)](https://panduan-npwp-magang.muhdidin12.workers.dev/)
   - [Adventure of Arka (Godot 4.6)](https://github.com/muhammad878/game_godot)
   - [17 Agustus 80](https://17agustus80.pages.dev/)
   - [Barbercho](https://barbercho.pages.dev/)
4. **My Journey (`#journey`):** Linimasa pengalaman & pendidikan (2023–2026) dengan garis progres scroll dan folder arsip interaktif.
5. **Contact (`#contact`):** Tombol salin email instan, tautan LinkedIn, GitHub, WhatsApp, serta formulir kirim pesan via `mailto`.

## Struktur Proyek
```text
tamplate-portfolio/
├── index.html                           # Halaman utama portofolio
├── README.md                            # Dokumentasi proyek
├── .gitignore                           # Daftar file lokal yang dikecualikan
└── assets/
    ├── cv-muhammad-jalaluddin.html      # CV Harvard ATS-friendly (siap Ctrl+P PDF)
    ├── css/
    │   ├── tailwind-base.css            # Utility styles dasar
    │   ├── globals.css                  # Gaya kartu profil & folder 3D
    │   ├── main.css                     # Variabel tipografi & safeguard gambar
    │   └── components.css               # Badge, menu mobile, dan optimasi 60fps HP
    ├── js/
    │   └── main.js                      # Logika interaktif, scroll reveal & animasi
    └── images/
        ├── profile-photo.png            # Foto profil utama
        ├── projects/*.svg               # Preview 16:9 untuk setiap proyek
        └── journey/*.svg                # Kartu arsip untuk folder My Journey
```

## Cara Menjalankan & Kustomisasi
1. Clone repository:
   ```bash
   git clone https://github.com/muhammad878/tamplate-portfolio.git
   cd tamplate-portfolio
   ```
2. Buka langsung `index.html` di browser, atau jalankan lewat *Live Server* / deploy langsung ke **GitHub Pages** atau **Cloudflare Pages**.
3. Untuk mengganti preview proyek dengan screenshot asli, cukup ganti file di `assets/images/projects/` dan arahkan `src` di `index.html`.
