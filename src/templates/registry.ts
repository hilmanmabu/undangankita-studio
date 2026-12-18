import type { InvitationCategory, InvitationData } from "@/types/invitation";
import type { TemplateMeta } from "@/templates/types";
import AdatKlasikJawaTemplate from "@/templates/models/adat-klasik-jawa";
import MinimalisModernTemplate from "@/templates/models/minimalis-modern";
import FloralGardenRomantisTemplate from "@/templates/models/floral-garden-romantis";
import UlangTahunAnakCeriaTemplate from "@/templates/models/ulang-tahun-anak-ceria";

export const TEMPLATE_REGISTRY: TemplateMeta[] = [
  {
    id: "adat-klasik-jawa",
    name: "Adat & Klasik Jawa",
    category: "pernikahan",
    categoryLabel: "Pernikahan",
    badge: "Klasik & Sakral",
    description:
      "Nuansa hangat elegan dengan aksen ornamen tradisional halus, palet cokelat kayu jati & emas antik, serta tipografi serif berwibawa.",
    previewHighlights: [
      "Sampul amplop dengan ornamen klasik",
      "Tipografi serif hangat & sakral",
      "Cocok untuk Akad, Resepsi & Tasyakuran",
    ],
    defaultPalette: {
      primary: "#6B4226",
      secondary: "#D4AF37",
      accent: "#B08D57",
      background: "#FBF7F0",
      surface: "#FFFFFF",
      text: "#2E2118",
      muted: "#6F5B4B",
    },
    activeSections: [
      "cover",
      "quote",
      "couple",
      "countdown",
      "event",
      "rundown",
      "gallery",
      "gifts",
      "rsvp",
      "closing",
    ],
    customFields: [
      {
        key: "adatGreeting",
        label: "Sapaan Adat / Pembuka Sampul",
        placeholder: "Contoh: Sugeng Rawuh • Mangayu Bagyo",
      },
      {
        key: "dressCode",
        label: "Busana / Dress Code",
        placeholder: "Contoh: Batik Nusantara / Kebaya Klasik",
      },
    ],
    sampleData: {
      templateId: "adat-klasik-jawa",
      category: "pernikahan",
      title: "Pernikahan Raka & Kirana",
      subtitle: "Walimatul Ursy • Yogyakarta",
      hosts: {
        primaryName: "Raka Pratama, S.T.",
        secondaryName: "Kirana Larasati, S.Ds.",
        parentsInfo:
          "Putra Bpk. Hendro Wijaya & Ibu Siti Aminah • Putri Bpk. Bambang Sutrisno & Ibu Ratna Dewi",
      },
      eventDate: "2027-01-24",
      startTime: "09:00",
      endTime: "14:00",
      timezone: "WIB",
      venueName: "Pendopo Agung Royal Ambarrukmo",
      venueAddress: "Jl. Laksda Adisucipto No. 81, Sleman, DI Yogyakarta",
      mapsUrl: "https://maps.google.com/?q=Royal+Ambarrukmo+Yogyakarta",
      openingQuote:
        "\"Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri supaya kamu merasa tenteram kepadanya.\"",
      closingQuote:
        "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.",
      rundown: [
        {
          id: "rd-1",
          time: "09:00 - 10:00",
          title: "Akad Nikah & Ijab Qobul",
          description: "Prosesi sakral di Pendopo Utama",
        },
        {
          id: "rd-2",
          time: "11:00 - 14:00",
          title: "Resepsi & Ramah Tamah",
          description: "Sesi foto dan jamuan santap siang",
        },
      ],
      gallery: [
        {
          id: "gal-1",
          url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
          caption: "Momen Lamaran di Yogyakarta",
        },
        {
          id: "gal-2",
          url: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=80",
          caption: "Prewedding Adat Klasik",
        },
      ],
      gifts: [
        {
          id: "gift-1",
          bankName: "Bank Mandiri",
          accountNumber: "1370019283746",
          accountHolder: "Raka Pratama",
        },
      ],
      customFields: {
        adatGreeting: "Sugeng Rawuh • Mangayu Bagyo",
        dressCode: "Batik Nusantara / Kebaya Klasik",
      },
    },
    component: AdatKlasikJawaTemplate,
  },
  {
    id: "minimalis-modern",
    name: "Minimalis Modern",
    category: "komunitas",
    categoryLabel: "Acara Komunitas / Umum",
    badge: "Editorial Bersih",
    description:
      "Tampilan bersih bergaya editorial dengan banyak ruang lega, garis geometris tipis, serta tipografi sans-serif modern yang tajam.",
    previewHighlights: [
      "Tata letak editorial penuh ruang lega",
      "Fleksibel untuk Pernikahan, Syukuran, hingga Komunitas",
      "Fokus pada keterbacaan tinggi di HP & Desktop",
    ],
    defaultPalette: {
      primary: "#18181B",
      secondary: "#E4E4E7",
      accent: "#52525B",
      background: "#FAFAFA",
      surface: "#FFFFFF",
      text: "#18181B",
      muted: "#71717A",
    },
    activeSections: [
      "cover",
      "quote",
      "couple",
      "countdown",
      "event",
      "rundown",
      "gallery",
      "gifts",
      "rsvp",
      "closing",
    ],
    customFields: [
      {
        key: "dressCode",
        label: "Dress Code",
        placeholder: "Contoh: Monokrom / Smart Casual",
      },
    ],
    sampleData: {
      templateId: "minimalis-modern",
      category: "komunitas",
      title: "Temu Karya & Syukuran Studio",
      subtitle: "Edisi Terbatas • Jakarta Selatan",
      hosts: {
        primaryName: "Nadia & Tim Ruang Kreatif",
        parentsInfo: "Mengundang rekan, sahabat, dan komunitas kreatif",
      },
      eventDate: "2027-03-12",
      startTime: "16:00",
      endTime: "20:00",
      timezone: "WIB",
      venueName: "Ruang Kala Creative Hub",
      venueAddress: "Jl. Senopati No. 54, Kebayoran Baru, Jakarta Selatan",
      mapsUrl: "https://maps.google.com/?q=Senopati+Jakarta+Selatan",
      openingQuote:
        "Sebuah perjumpaan hangat untuk merayakan perjalanan, berbagi cerita, dan menyambung silaturahmi bersama.",
      closingQuote:
        "Kehadiran Anda sangat berarti bagi kami. Sampai jumpa di lokasi.",
      rundown: [
        {
          id: "rd-m1",
          time: "16:00 - 17:00",
          title: "Open Gate & Coffee Networking",
          description: "Registrasi tamu dan ramah tamah",
        },
        {
          id: "rd-m2",
          time: "17:30 - 19:30",
          title: "Sesi Utama & Jamuan Makan Malam",
          description: "Sambutan tuan rumah dan sesi berbagi",
        },
      ],
      gallery: [
        {
          id: "gal-m1",
          url: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=80",
          caption: "Suasana Venue Minimalis",
        },
        {
          id: "gal-m2",
          url: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=900&q=80",
          caption: "Momen Kebersamaan",
        },
      ],
      gifts: [
        {
          id: "gift-m1",
          bankName: "BCA",
          accountNumber: "8800123456",
          accountHolder: "Nadia Kusuma",
        },
      ],
      customFields: {
        dressCode: "Monokrom / Earth Tone",
      },
    },
    component: MinimalisModernTemplate,
  },
  {
    id: "floral-garden-romantis",
    name: "Floral & Garden Romantis",
    category: "pernikahan",
    categoryLabel: "Pernikahan",
    badge: "Botanical Pastel",
    description:
      "Nuansa lembut pastel dan botanical dengan kartu membulat yang mengalir, cocok untuk pesta kebun, lamaran, maupun pernikahan intim.",
    previewHighlights: [
      "Palet sage green & rose pastel yang lembut",
      "Komposisi kartu membulat yang mengalir",
      "Tampilan romantis untuk lamaran & resepsi",
    ],
    defaultPalette: {
      primary: "#3D6B58",
      secondary: "#EED7D7",
      accent: "#C57B88",
      background: "#F7FAF8",
      surface: "#FFFFFF",
      text: "#25332D",
      muted: "#64766E",
    },
    activeSections: [
      "cover",
      "quote",
      "couple",
      "countdown",
      "event",
      "rundown",
      "gallery",
      "gifts",
      "rsvp",
      "closing",
    ],
    customFields: [
      {
        key: "dressCode",
        label: "Dress Code Tamu",
        placeholder: "Contoh: Sage Green / Pastel Garden",
      },
    ],
    sampleData: {
      templateId: "floral-garden-romantis",
      category: "pernikahan",
      title: "Lamaran Hana & Bagas",
      subtitle: "Intimate Garden Celebration",
      hosts: {
        primaryName: "Hana Maulida",
        secondaryName: "Bagas Prakoso",
        parentsInfo: "Dengan memohon rahmat Tuhan Yang Maha Esa, kami mengundang Anda.",
      },
      eventDate: "2027-04-18",
      startTime: "10:00",
      endTime: "13:30",
      timezone: "WITA",
      venueName: "Taman Botanika Ubud",
      venueAddress: "Jl. Raya Sanggingan, Ubud, Gianyar, Bali",
      mapsUrl: "https://maps.google.com/?q=Ubud+Bali",
      openingQuote:
        "Di antara teduhnya pepohonan dan hangatnya doa keluarga, kami melangkah menuju babak baru bersama.",
      closingQuote:
        "Terima kasih atas doa restu dan kehangatan yang Anda bawa untuk hari spesial kami.",
      rundown: [
        {
          id: "rd-f1",
          time: "10:00 - 11:00",
          title: "Prosesi Lamaran & Tukar Cincin",
          description: "Acara inti bersama keluarga kedua belah pihak",
        },
        {
          id: "rd-f2",
          time: "11:30 - 13:30",
          title: "Garden Brunch & Foto Bersama",
          description: "Santap siang santai di taman terbuka",
        },
      ],
      gallery: [
        {
          id: "gal-f1",
          url: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80",
          caption: "Garden Moment",
        },
        {
          id: "gal-f2",
          url: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80",
          caption: "Dekorasi Bunga Alami",
        },
      ],
      gifts: [
        {
          id: "gift-f1",
          bankName: "BNI",
          accountNumber: "0192837465",
          accountHolder: "Hana Maulida",
        },
      ],
      customFields: {
        dressCode: "Pastel / Garden Attire",
      },
    },
    component: FloralGardenRomantisTemplate,
  },
  {
    id: "ulang-tahun-anak-ceria",
    name: "Ulang Tahun & Anak Ceria",
    category: "ulang-tahun",
    categoryLabel: "Ulang Tahun",
    badge: "Penuh Warna",
    description:
      "Warna cerah yang ramah keluarga dengan kartu informasi acara, badge Dress Code & Tema Pesta yang menonjol, serta rundown seru.",
    previewHighlights: [
      "Kartu khusus Dress Code & Tema Pesta",
      "Warna cerah ramah anak & keluarga",
      "Cocok untuk Ulang Tahun, Khitanan, & Acara Anak",
    ],
    defaultPalette: {
      primary: "#EA580C",
      secondary: "#FACC15",
      accent: "#0284C7",
      background: "#FFFDF5",
      surface: "#FFFFFF",
      text: "#1E293B",
      muted: "#64748B",
    },
    activeSections: [
      "cover",
      "quote",
      "couple",
      "countdown",
      "event",
      "rundown",
      "gallery",
      "gifts",
      "rsvp",
      "closing",
    ],
    customFields: [
      {
        key: "dressCode",
        label: "Dress Code Pesta",
        placeholder: "Contoh: Baju Kasual Warna Pastel / Kuning Cerah",
      },
      {
        key: "themeNote",
        label: "Tema Acara",
        placeholder: "Contoh: Tema Taman Pelangi & Awan Ceria",
      },
    ],
    sampleData: {
      templateId: "ulang-tahun-anak-ceria",
      category: "ulang-tahun",
      title: "Ulang Tahun ke-5 Aqila",
      subtitle: "Pesta Kebun & Bermain Bersama",
      hosts: {
        primaryName: "Aqila Putri Ramadhani",
        parentsInfo: "Putri tercinta Ayah Dimas & Bunda Nadia",
      },
      eventDate: "2027-02-14",
      startTime: "15:00",
      endTime: "18:00",
      timezone: "WIB",
      venueName: "Taman Bermain Pelangi Ceria",
      venueAddress: "Jl. Kemang Raya No. 45, Jakarta Selatan",
      mapsUrl: "https://maps.google.com/?q=Kemang+Raya+Jakarta+Selatan",
      openingQuote:
        "Hore! Aqila sudah 5 tahun! Yuk datang dan bermain bersama di pesta ulang tahun penuh warna dan tawa.",
      closingQuote:
        "Kehadiran teman-teman dan keluarga adalah kado terindah bagi Aqila. Sampai jumpa di lokasi!",
      rundown: [
        {
          id: "rd-b1",
          time: "15:00 - 15:30",
          title: "Registrasi & Photobooth",
          description: "Ambil topi pesta dan balon warna-warni",
        },
        {
          id: "rd-b2",
          time: "16:30 - 17:30",
          title: "Tiup Lilin & Potong Kue",
          description: "Makan bersama dan pembagian goodie bag",
        },
      ],
      gallery: [
        {
          id: "gal-b1",
          url: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=900&q=80",
          caption: "Dekorasi Balon Penuh Warna",
        },
        {
          id: "gal-b2",
          url: "https://images.unsplash.com/photo-1464349153735-7db50ed83c84?auto=format&fit=crop&w=900&q=80",
          caption: "Kue Ulang Tahun Spesial",
        },
      ],
      gifts: [
        {
          id: "gift-b1",
          bankName: "GoPay / BCA",
          accountNumber: "081234567890",
          accountHolder: "Nadia Putri (Bunda Aqila)",
        },
      ],
      customFields: {
        dressCode: "Baju Kasual Warna Pastel / Kuning Cerah",
        themeNote: "Tema: Taman Pelangi & Awan Ceria",
      },
    },
    component: UlangTahunAnakCeriaTemplate,
  },
];

export function getTemplateById(id: string): TemplateMeta {
  return (
    TEMPLATE_REGISTRY.find((tpl) => tpl.id === id) ?? TEMPLATE_REGISTRY[0]
  );
}

export function getTemplatesByCategory(
  category: InvitationCategory | "semua"
): TemplateMeta[] {
  if (category === "semua") return TEMPLATE_REGISTRY;
  return TEMPLATE_REGISTRY.filter((tpl) => tpl.category === category);
}

export function createDraftFromTemplate(
  templateId: string
): Omit<InvitationData, "id" | "slug" | "status" | "createdAt" | "updatedAt"> {
  const tpl = getTemplateById(templateId);
  return JSON.parse(JSON.stringify(tpl.sampleData));
}
