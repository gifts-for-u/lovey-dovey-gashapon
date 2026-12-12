# DESIGN.md — Lovey-Dovey Gashapon

## 1. Product Identity & Intent
- **Name:** Lovey-Dovey Gashapon (`lovey-dovey-gashapon`)
- **Purpose:** Bingkisan digital 3D mobile-first untuk momen *ngerayu sambil minta maaf* kepada pacar.
- **Core Metaphor:** Mesin Gashapon (gacha kapsul) *soft clay* pastel yang hangat dan taktil—pengguna memutar tuas untuk membuka 5 kapsul unik berisi pengakuan salah, rayuan, dan voucher hadiah, lalu membuka **Kapsul Emas** terakhir yang berisi surat maaf dan pertanyaan *"Maafin aku ya?"*.
- **Target Device:** Mobile portrait first (`100dvh`, touch-friendly, minimum tap target `44×44px`), tetap rapi di tablet dan desktop.

---

## 2. Color System (Disciplined Palette)
Mengikuti aturan *antislop* (maksimal 2–3 warna inti + 1 aksen terarah; hindari gradien biru-ungu generik dan warna berlebih pada UI):

- **Neutral Base (Background & Surface):**
  - `--bg-canvas`: `#FFF8F2` (Warm Cream — latar belakang utama agar hangat dan tidak menyilaukan di HP)
  - `--surface-card`: `#FFFDF9` (Crisp Milk — permukaan solid untuk kartu pesan dan modal agar teks mudah dibaca)
  - `--surface-muted`: `#F5EAE4` (Soft Sand — permukaan sekunder untuk tombol non-prioritas / slot kosong)
- **Ink (Typography):**
  - `--ink-primary`: `#3D282E` (Deep Cocoa — kontras tinggi untuk judul dan isi surat)
  - `--ink-secondary`: `#7A5C64` (Muted Mauve — subjudul, label kategori, dan petunjuk sentuh)
- **Core Brand:**
  - `--brand-blush`: `#F5C6CE` (Soft Clay Pink — badan mesin gacha 3D dan border halus)
- **Deliberate Accent (1 Accent Only):**
  - `--accent-rose`: `#D94F70` (Berry Rose — hanya untuk CTA utama *"Putar Gacha"*, *"Iya, maafin"*, dan indikator progres aktif)
  - `--accent-rose-hover`: `#C23E5E`
- **Special State (Golden Capsule):**
  - `--gold-warm`: `#E5A93B` (hanya muncul saat fase Kapsul Emas terbuka)

---

## 3. Typography & Hierarchy
- **Font Family:** `'Quicksand', 'Nunito', system-ui, sans-serif` (bulat, ramah, terbaca jelas di layar kecil).
- **Fluid Scale (`clamp()`):**
  - Display / Title: `clamp(1.25rem, 4.5vw, 1.6rem)` (`font-weight: 700`)
  - Card Heading: `clamp(1.1rem, 4vw, 1.35rem)` (`font-weight: 700`)
  - Body / Letter: `clamp(0.95rem, 3.6vw, 1.05rem)` (`line-height: 1.65`, `font-weight: 500`)
  - Caption / Hint: `0.8125rem` (`13px`)
- **Copywriting Rules:** Bahasa Indonesia kasual, tulus, dan hangat. Tidak ada emoji berlebih di setiap tombol atau judul; fokus pada kalimat yang terasa personal.

---

## 4. Surface, Radius, Shadow & Glass Discipline
- **Glassmorphism Cap:** Maksimal 1 elemen (bar progres koleksi di atas) menggunakan `backdrop-filter: blur(10px)` tipis agar tetap menyatu dengan kanvas 3D. Semua modal dan kartu tetap **solid** (`#FFFDF9`) dengan border `1.5px solid #EAD7DC`.
- **Border Radius Scale:**
  - `--radius-card`: `16px` (modal kapsul & surat)
  - `--radius-ticket`: `12px` (kartu voucher)
  - `--radius-chip`: `10px` (slot koleksi)
  - `--radius-pill`: `9999px` (khusus tombol CTA utama & tombol audio)
- **Elevation:** Flat secara default; hanya modal aktif dan tombol CTA utama yang membawa bayangan lembut (`0 10px 28px rgba(61, 40, 46, 0.12)`). Tanpa efek neon glow.

---

## 5. Motion & 3D Scene Choreography
- **Liveliness Dials:** `RHYTHM: 2`, `MOTION: 2` (animasi terpicu interaksi, bukan *loop* berlebihan yang mengganggu).
- **3D Scene (React Three Fiber):**
  - *Soft Clay* material (`roughness: 0.55`, `metalness: 0.05`) pada bodi mesin dan kapsul; kaca transparan ringan pada kubah atas.
  - Pencahayaan hangat (`#FFF5EB`) + `ContactShadows` lembut di bawah mesin.
  - Interaksi: Pengguna bisa memutar sudut pandang mesin secara horizontal (`OrbitControls`), sementara klik pada tombol **Putar Gacha** memicu animasi berurutan:
    1. Tuas berputar `360°` + mesin bergetar halus (`1.1s`).
    2. Kapsul meluncur keluar dari corong dan memantul lembut di baki (`0.6s`).
    3. Modal kartu pesan muncul dari bawah/tengah dengan transisi halus.

---

## 6. Mobile Layout & Safe Areas
- Root container menggunakan `height: 100dvh; overflow: hidden;` dengan `padding: env(safe-area-inset-top) 16px env(safe-area-inset-bottom)` agar aman dari *notch* dan *home bar* iPhone/Android.
- Tata letak vertikal 3 zona:
  1. **Top Bar:** Judul singkat + bar progres kapsul (`0/5`) + tombol Audio Mute/Unmute (`44×44px`).
  2. **Center Stage (~62% tinggi layar):** Kanvas 3D mesin gashapon penuh, bebas halangan.
  3. **Bottom Dock:** Petunjuk singkat (*"Geser untuk putar mesin"*) + satu tombol CTA utama (*"Putar Gacha"* atau *"Buka Kapsul Emas"*).
