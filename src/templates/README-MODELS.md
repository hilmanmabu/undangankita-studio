# Panduan Menambah Model Undangan Baru di Google Antigravity

Arsitektur **UndanganKita Studio** dirancang agar setiap model/template undangan digital dikelola secara modular di dalam proyek ini. Semua model berbagi kontrak data seragam (`InvitationData`) sehingga pengguna dapat **mengganti model kapan saja tanpa kehilangan data yang sudah diketik**.

---

## Langkah Cepat Menambah Model Baru (3 Langkah)

### 1. Buat File Komponen Model Baru
Buat file baru di `/src/templates/models/[nama-model].tsx`, misalnya `khitanan-islami-elegan.tsx`.

Komponen menerima props standar `TemplateProps`:
- `data`: Seluruh data undangan (`title`, `hosts`, `eventDate`, `rundown`, `gallery`, `gifts`, `customFields`, dll.)
- `palette`: Palet warna aktif (`primary`, `secondary`, `accent`, `background`, `surface`, `text`, `muted`)
- `guestName`: Nama tamu personal dari parameter `?to=...`
- `isEnvelopeOpen` & `onOpenEnvelope`: State & tombol simulasi buka amplop
- `rsvps` & `onSubmitRsvp`: Daftar ucapan tamu dan handler pengiriman RSVP

Anda dapat memanfaatkan komponen bantu di `/src/templates/shared/TemplatePrimitives.tsx`:
- `SafeInvitationImage` (gambar dengan fallback otomatis jika URL gagal dimuat)
- `CountdownWidget` (hitung mundur otomatis ke tanggal acara)
- `MapsDirectionButton` (tombol arahkan peta ke Google Maps)
- `CopyAccountButton` (tombol salin nomor rekening / e-wallet)
- `RsvpSectionWidget` (form konfirmasi kehadiran + daftar ucapan tamu)

### 2. Daftarkan Model di `/src/templates/registry.ts`
Impor komponen baru Anda di `src/templates/registry.ts` dan tambahkan objek `TemplateMeta` ke array `TEMPLATE_REGISTRY`:

```ts
{
  id: "khitanan-islami-elegan",
  name: "Khitanan Islami Elegan",
  category: "khitanan", // 'pernikahan' | 'ulang-tahun' | 'khitanan' | 'komunitas'
  categoryLabel: "Khitanan / Syukuran",
  badge: "Islami Modern",
  description: "Deskripsi singkat karakter visual model...",
  previewHighlights: ["Poin keunggulan 1", "Poin keunggulan 2"],
  defaultPalette: {
    primary: "#14532D",
    secondary: "#D97706",
    accent: "#CA8A04",
    background: "#F7FAF7",
    surface: "#FFFFFF",
    text: "#1E293B",
    muted: "#64748B",
  },
  activeSections: ["cover", "quote", "couple", "countdown", "event", "rundown", "gallery", "gifts", "rsvp", "closing"],
  customFields: [
    { key: "dressCode", label: "Busana", placeholder: "Contoh: Busana Muslim Putih" },
  ],
  sampleData: { /* Data contoh bawaan untuk pratinjau */ },
  component: KhitananIslamiEleganTemplate,
}
```

### 3. Selesai — Otomatis Tersedia di Galeri & Editor!
Begitu didaftarkan di `TEMPLATE_REGISTRY`:
- Model otomatis muncul di **Galeri Model** lengkap dengan filter kategori & tombol **Pratinjau Model** (menggunakan `sampleData`).
- Field khusus di `customFields` otomatis muncul di **Form Editor**.
- Pengguna bisa berpindah ke model baru ini kapan saja tanpa menghapus data undangan yang sudah diisi.
