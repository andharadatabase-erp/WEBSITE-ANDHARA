# CV ANDHARA KONVEKSI - Project Context (`andhara-konveksi-web`)

Panduan ringkas struktur proyek website resmi **CV ANDHARA KONVEKSI** (Cirebon, Jawa Barat) untuk AI Agent (Antigravity) agar langsung memahami konteks lintas perangkat.

## 📌 Ringkasan Proyek
- **Nama Proyek**: Website Company Profile & Katalog **CV ANDHARA KONVEKSI**
- **Lokasi Bisnis**: Cirebon, Jawa Barat
- **Framework & Stack**:
  - Next.js `16.4.4` (App Router) + React `19.3.0` + TypeScript `5`
  - Tailwind CSS `v4` (`@tailwindcss/turbopack`) + `lucide-react`
  - Konfigurasi Next.js: `next.config.ts` (`cacheComponents`, `partialPrefetching`, `turbopack`)

## 🚀 Menjalankan Lokal
```bash
cmd /c "npm run dev"
```
Berjalan di `http://localhost:3000`.

## 📂 Struktur Utama
- `src/app/layout.tsx` & `src/app/globals.css`: Layout root, metadata SEO, font Geist, dan styling global.
- `src/app/page.tsx`: Halaman utama yang menyusun seluruh section landing page:
  1. `Navbar` (`src/components/Navbar.tsx`)
  2. `HeroSection` (`src/components/HeroSection.tsx`)
  3. `FacilitySection` (`src/components/FacilitySection.tsx`)
  4. `ProductCatalog` (`src/components/ProductCatalog.tsx`)
  5. `FabricGuide` (`src/components/FabricGuide.tsx`)
  6. `PriceEstimator` (`src/components/PriceEstimator.tsx`)
  7. `WorkflowSection` (`src/components/WorkflowSection.tsx`)
  8. `PortfolioSection` (`src/components/PortfolioSection.tsx`)
  9. `LocationSection` (`src/components/LocationSection.tsx`)
  10. `Footer` (`src/components/Footer.tsx`)
  11. `FloatingWhatsApp` (`src/components/FloatingWhatsApp.tsx`)
- `src/data/andharaData.ts`: Data terpusat (`COMPANY_INFO`, `FACILITIES`, katalog produk, data bahan, dll.).
- `public/images/` & `public/videos/`: Aset foto katalog, workshop, klien, bahan kain, peta, dan video fasilitas.

## 🛠️ Catatan Agent
- Baca `AGENTS.md` (aturan Next.js 16) sebelum mengubah konvensi API atau struktur file Next.js.
- Pada Windows PowerShell dengan restriction policy, gunakan `cmd /c "npm ..."` untuk menjalankan script NPM.
