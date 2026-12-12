# Implementation Plan: Lovey-Dovey Gashapon

## Goal Description
Membangun website bingkisan digital interaktif bertema **Mesin Gashapon / Kapsul 3D** dengan gaya visual **Pastel Kawaii / Soft Clay** untuk momen *ngerayu sambil minta maaf* kepada pacar. Website dirancang **mobile-first** (`100dvh`) mengikuti spesifikasi di [DESIGN.md](./DESIGN.md) dan aturan kualitas *antislop* (`during` mode), agar ringan, responsif terhadap sentuhan, dan siap di-deploy ke Vercel / Netlify / GitHub Pages.

Direktori proyek: `C:\Users\Me\Documents\vibe-code\lovey-dovey-gashapon`

---

## User Review Required
> [!IMPORTANT]
> **Konfigurasi Konten Personal**: Semua teks rayuan, surat maaf, nama panggilan pacar, dan isi voucher dipusatkan di `src/data/giftConfig.ts` agar kamu bisa mengedit kata-katanya dengan mudah sebelum deploy.

> [!NOTE]
> **Strategi Audio (BGM & SFX)**: BGM (*music-box* lembut) dan efek suara (tuas *klik-klak*, kapsul jatuh, *pop* terbuka, dan melodi akhir) dihasilkan secara prosedural menggunakan **Web Audio API** bawaan browser. Audio aktif otomatis pada sentuhan pertama pengguna dan memiliki tombol mute/unmute di pojok kanan atas.

---

## Proposed Changes

### 1. Project Setup & Design Tokens
Inisialisasi proyek Vite + React + TypeScript di `C:\Users\Me\Documents\vibe-code\lovey-dovey-gashapon`.

#### [NEW] [package.json](file:///C:/Users/Me/Documents/vibe-code/lovey-dovey-gashapon/package.json)
- Dependensi inti: `react`, `react-dom`, `three`, `@types/three`, `@react-three/fiber`, `@react-three/drei`, `canvas-confetti`, `@types/canvas-confetti`.
- Dev dependencies: `vite`, `@vitejs/plugin-react`, `typescript`.

#### [NEW] [index.html](file:///C:/Users/Me/Documents/vibe-code/lovey-dovey-gashapon/index.html)
- Judul: `Lovey-Dovey Gashapon`
- Viewport mobile-friendly (`width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover`).
- Font: `Quicksand` dari Google Fonts.

#### [NEW] [src/index.css](file:///C:/Users/Me/Documents/vibe-code/lovey-dovey-gashapon/src/index.css)
- CSS custom properties sesuai `DESIGN.md` (`--bg-canvas`, `--surface-card`, `--ink-primary`, `--brand-blush`, `--accent-rose`, radius scale, fluid type).
- Layout `100dvh` dengan `safe-area-inset` untuk HP.

#### [NEW] [src/data/giftConfig.ts](file:///C:/Users/Me/Documents/vibe-code/lovey-dovey-gashapon/src/data/giftConfig.ts)
- `recipientName`, `senderName`, `appTitle`, `introHint`.
- `capsules`: 5 kapsul unik (Minta Maaf, Alasan Sayang, Rayuan Manis, Voucher Jajan, Voucher Peluk/Jalan).
- `goldenCapsule`: Surat permintaan maaf lengkap + pertanyaan *"Maafin aku ya?"* + daftar teks rayuan jika tombol *"Belum"* ditekan.

---

### 2. Audio Engine (Web Audio API)
#### [NEW] [src/utils/soundEngine.ts](file:///C:/Users/Me/Documents/vibe-code/lovey-dovey-gashapon/src/utils/soundEngine.ts)
- `initAudio()`, `playCrankSound()`, `playDropSound()`, `playPopSound()`, `playCelebrationSound()`, `toggleMute()`.

---

### 3. 3D Scene & Soft Clay Gashapon Machine
```mermaid
stateDiagram-v2
    [*] --> Idle: Mesin Gashapon siap
    Idle --> Cranking: Tap "Putar Gacha" (tuas berputar 360° & mesin bergoyang 1.1s)
    Cranking --> Dropping: Kapsul jatuh ke baki depan (0.6s)
    Dropping --> RevealModal: Kartu pesan terbuka
    RevealModal --> Idle: Simpan ke koleksi
    RevealModal --> GoldenReady: 5/5 kapsul terkumpul
    GoldenReady --> FinalLetter: Buka Kapsul Emas
    FinalLetter --> Forgiven: Klik "Iya, aku maafin" (Konfeti + melodi ceria)
```

#### [NEW] [src/components/GachaScene.tsx](file:///C:/Users/Me/Documents/vibe-code/lovey-dovey-gashapon/src/components/GachaScene.tsx)
- Canvas React Three Fiber (`dpr={[1, 2]}`), pencahayaan hangat, `ContactShadows`, dan `OrbitControls` horizontal terbatas.

#### [NEW] [src/components/GachaMachine.tsx](file:///C:/Users/Me/Documents/vibe-code/lovey-dovey-gashapon/src/components/GachaMachine.tsx)
- Kubah kaca atas dengan kapsul pastel di dalamnya, bodi mesin *soft clay*, tuas putar beranimasi, corong keluar, dan animasi kapsul jatuh.

---

### 4. Mobile UI Overlay & Interactive Modals
#### [NEW] [src/components/CapsuleModal.tsx](file:///C:/Users/Me/Documents/vibe-code/lovey-dovey-gashapon/src/components/CapsuleModal.tsx)
- Kartu solid `#FFFDF9` dengan tampilan khusus tiket untuk kapsul bertipe `voucher`.

#### [NEW] [src/components/GoldenApologyModal.tsx](file:///C:/Users/Me/Documents/vibe-code/lovey-dovey-gashapon/src/components/GoldenApologyModal.tsx)
- Surat maaf final dengan tombol **"Iya, aku maafin"** dan **"Belum"** (tombol *"Belum"* mengecil dan berubah teks rayuannya saat ditekan).

#### [NEW] [src/components/CollectionDrawer.tsx](file:///C:/Users/Me/Documents/vibe-code/lovey-dovey-gashapon/src/components/CollectionDrawer.tsx)
- Bar progres di bagian atas (`0/5` hingga `Kapsul Emas Siap`) + modal ringkas untuk membuka ulang kapsul yang sudah didapat.

#### [NEW] [src/App.tsx](file:///C:/Users/Me/Documents/vibe-code/lovey-dovey-gashapon/src/App.tsx)
- Orkestrasi state mesin gacha, audio, dan tata letak mobile 3 zona.

---

### 5. GitHub Pages Deployment
#### [NEW] [vite.config.ts](file:///C:/Users/Me/Documents/vibe-code/lovey-dovey-gashapon/vite.config.ts)
- Mengatur `base: '/lovey-dovey-gashapon/'` agar semua aset JS/CSS termuat dengan benar di URL `https://<username>.github.io/lovey-dovey-gashapon/`.

#### [NEW] [.github/workflows/deploy.yml](file:///C:/Users/Me/Documents/vibe-code/lovey-dovey-gashapon/.github/workflows/deploy.yml)
- GitHub Actions workflow otomatis yang menjalankan `npm ci` + `npm run build` setiap ada push ke branch `main`, lalu men-deploy folder `dist/` ke **GitHub Pages** menggunakan `actions/deploy-pages`.

---

## Verification Plan

### Automated Tests
- Menjalankan type-check dan production build:
  ```powershell
  npm run build
  ```

### Manual Verification
1. Menjalankan `npm run dev` dan membuka pratinjau di browser dengan **viewport mobile (390×844)**.
2. Menguji seluruh alur: putar mesin 3D, tarik 5 kapsul unik tanpa duplikat, cek BGM & SFX + tombol mute, buka Kapsul Emas, uji tombol *"Belum"* dan *"Iya, aku maafin"*, serta cek daftar koleksi.
