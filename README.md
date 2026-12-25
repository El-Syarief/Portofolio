# Muhammad Amir Syarifuddin - Personal Portfolio

Website portofolio statis untuk menampilkan pengalaman magang IT Infrastructure (United Tractors School), 6 proyek teknis utama (AI Agent, Jaringan MikroTik & Cisco, IoT ESP32, Web Flask & Laravel), rekam akademik S1 Teknologi Informasi Semester 7 (IPK 4.00), kepemimpinan HMTI, dan kredensial terverifikasi.

Live Demo (GitHub Pages): **[https://el-syarief.github.io/Portofolio/](https://el-syarief.github.io/Portofolio/)**

---

## Fitur & Arsitektur Utama

- **Swiss Editorial + Archival Pine (`#0F5C4D`):** Tata letak grid `1px` asimetris dengan mode terang (*Archival Paper*) dan mode gelap (*Obsidian*), tipografi `Instrument Serif` + `Plus Jakarta Sans` + `IBM Plex Mono`, dan lapisan tekstur *grain* halus.
- **Dwibahasa (ID / EN):** Pengalih bahasa langsung untuk seluruh konten halaman, pratinjau proyek, panel studi kasus, *Command Palette*, serta tautan CV PDF Bahasa Indonesia dan Bahasa Inggris.
- **Arsip Proyek Interaktif & Panel Studi Kasus:** Indeks bernomor `01` - `06` dengan filter kategori, pratinjau langsung (*spring physics*), dan *slide-over drawer* catatan teknis lengkap.
- **Command Palette (`Ctrl+K` / `Cmd+K`):** Navigasi cepat ke seluruh proyek, ganti bahasa, ganti tema, salin email, dan buka CV PDF dari keyboard.
- **Choreographed Motion:** Menggunakan **Lenis** (*momentum smooth scroll*), **GSAP** (*hero reveal*), dan **Motion** (*layoutId* tab & micro-interactions), dengan dukungan penuh `prefers-reduced-motion`.
- **Otomatis Deploy ke GitHub Pages:** Workflow GitHub Actions di `.github/workflows/deploy.yml` membangun bundle statis `dist/` secara otomatis setiap push ke `main`.

## Tech Stack

- **Core:** Vite 6, React 19, TypeScript 5
- **Styling:** Tailwind CSS v4
- **Motion & UI:** Motion (`motion/react`), GSAP, Lenis, Lucide Icons

## Pengembangan Lokal

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Pengaturan GitHub Pages (Sekali Saja)

Pada repositori GitHub, buka **Settings -> Pages -> Build and deployment -> Source**, lalu pilih **GitHub Actions**. Setelah itu, setiap push ke branch `main` akan otomatis membangun dan memublikasikan situs ke `/Portofolio/`.
