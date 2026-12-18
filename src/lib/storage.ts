import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import type {
  InvitationData,
  InvitationWithStats,
  RsvpEntry,
  RsvpStatus,
} from "@/types/invitation";
import { slugify } from "@/lib/format";

const DATA_DIR = process.env.VERCEL
  ? path.join("/tmp", "undangankita-data")
  : path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "undangankita.db");

let dbInstance: DatabaseSync | null = null;

function getDb(): DatabaseSync {
  if (dbInstance) return dbInstance;

  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  const db = new DatabaseSync(DB_PATH);
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS invitations (
      id TEXT PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      template_id TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'draft',
      category TEXT NOT NULL,
      title TEXT NOT NULL,
      subtitle TEXT NOT NULL DEFAULT '',
      payload_json TEXT NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS rsvps (
      id TEXT PRIMARY KEY,
      invitation_id TEXT NOT NULL,
      guest_name TEXT NOT NULL,
      status TEXT NOT NULL,
      guest_count INTEGER NOT NULL DEFAULT 1,
      message TEXT NOT NULL DEFAULT '',
      is_visible INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL,
      FOREIGN KEY (invitation_id) REFERENCES invitations(id) ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS idx_invitations_slug ON invitations(slug);
    CREATE INDEX IF NOT EXISTS idx_rsvps_invitation ON rsvps(invitation_id);
  `);

  dbInstance = db;
  seedIfEmpty(db);
  return db;
}

function seedIfEmpty(db: DatabaseSync) {
  const row = db
    .prepare("SELECT COUNT(*) as cnt FROM invitations")
    .get() as { cnt: number };

  if (row && row.cnt > 0) return;

  const now = new Date().toISOString();

  const weddingId = "inv_raka_kirana";
  const weddingData: InvitationData = {
    id: weddingId,
    slug: "raka-kirana-2027",
    templateId: "adat-klasik-jawa",
    status: "published",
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
      "\"Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri supaya kamu merasa tenteram kepadanya.\" (QS. Ar-Rum: 21)",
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
        time: "10:15 - 11:00",
        title: "Panggih & Sungkeman",
        description: "Prosesi adat Jawa bersama keluarga besar",
      },
      {
        id: "rd-3",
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
      {
        id: "gal-3",
        url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80",
        caption: "Menuju Hari Bahagia",
      },
    ],
    gifts: [
      {
        id: "gift-1",
        bankName: "Bank Mandiri",
        accountNumber: "1370019283746",
        accountHolder: "Raka Pratama",
      },
      {
        id: "gift-2",
        bankName: "BCA",
        accountNumber: "4560829104",
        accountHolder: "Kirana Larasati",
      },
    ],
    customFields: {
      adatGreeting: "Sugeng Rawuh • Mangayu Bagyo",
      dressCode: "Batik Nusantara / Kebaya Klasik",
    },
    createdAt: now,
    updatedAt: now,
  };

  const birthdayId = "inv_aqila_5th";
  const birthdayData: InvitationData = {
    id: birthdayId,
    slug: "ulang-tahun-aqila-5",
    templateId: "ulang-tahun-anak-ceria",
    status: "published",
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
        title: "Registrasi & Foto di Photobooth",
        description: "Ambil topi pesta dan balon warna-warni",
      },
      {
        id: "rd-b2",
        time: "15:30 - 16:30",
        title: "Games Seru & Sulap Anak",
        description: "Permainan berhadiah bersama Kak Bimo",
      },
      {
        id: "rd-b3",
        time: "16:30 - 17:30",
        title: "Tiup Lilin & Potong Kue",
        description: "Dilanjutkan makan bersama dan pembagian goodie bag",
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
    createdAt: now,
    updatedAt: now,
  };

  const insertInv = db.prepare(`
    INSERT INTO invitations (id, slug, template_id, status, category, title, subtitle, payload_json, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  insertInv.run(
    weddingData.id,
    weddingData.slug,
    weddingData.templateId,
    weddingData.status,
    weddingData.category,
    weddingData.title,
    weddingData.subtitle,
    JSON.stringify(weddingData),
    weddingData.createdAt,
    weddingData.updatedAt
  );

  insertInv.run(
    birthdayData.id,
    birthdayData.slug,
    birthdayData.templateId,
    birthdayData.status,
    birthdayData.category,
    birthdayData.title,
    birthdayData.subtitle,
    JSON.stringify(birthdayData),
    birthdayData.createdAt,
    birthdayData.updatedAt
  );

  const insertRsvp = db.prepare(`
    INSERT INTO rsvps (id, invitation_id, guest_name, status, guest_count, message, is_visible, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const seedRsvps: Array<Omit<RsvpEntry, "isVisible"> & { isVisible: number }> = [
    {
      id: "rsvp_1",
      invitationId: weddingId,
      guestName: "Budi Santoso & Keluarga",
      status: "hadir",
      guestCount: 2,
      message:
        "Selamat menempuh hidup baru Raka & Kirana! Semoga menjadi keluarga sakinah, mawaddah, warahmah.",
      isVisible: 1,
      createdAt: now,
    },
    {
      id: "rsvp_2",
      invitationId: weddingId,
      guestName: "Dinda Permatasari",
      status: "hadir",
      guestCount: 1,
      message:
        "Turut berbahagia Kirana! InsyaAllah hadir di acara resepsi siang.",
      isVisible: 1,
      createdAt: now,
    },
    {
      id: "rsvp_3",
      invitationId: weddingId,
      guestName: "Hendra Kusuma",
      status: "ragu",
      guestCount: 2,
      message:
        "Doa terbaik untuk kedua mempelai, semoga lancar sampai hari H.",
      isVisible: 1,
      createdAt: now,
    },
    {
      id: "rsvp_4",
      invitationId: birthdayId,
      guestName: "Mama Rafa",
      status: "hadir",
      guestCount: 2,
      message: "Selamat ulang tahun Aqila cantik! Rafa semangat mau ikut main.",
      isVisible: 1,
      createdAt: now,
    },
  ];

  for (const r of seedRsvps) {
    insertRsvp.run(
      r.id,
      r.invitationId,
      r.guestName,
      r.status,
      r.guestCount,
      r.message,
      r.isVisible,
      r.createdAt
    );
  }
}

function ensureUniqueSlug(db: DatabaseSync, desiredSlug: string, excludeId?: string): string {
  const base = slugify(desiredSlug) || `undangan-${Date.now()}`;
  let candidate = base;
  let counter = 2;

  while (true) {
    const existing = excludeId
      ? (db
          .prepare("SELECT id FROM invitations WHERE slug = ? AND id != ?")
          .get(candidate, excludeId) as { id: string } | undefined)
      : (db
          .prepare("SELECT id FROM invitations WHERE slug = ?")
          .get(candidate) as { id: string } | undefined);

    if (!existing) return candidate;
    candidate = `${base}-${counter}`;
    counter += 1;
  }
}

function computeStats(db: DatabaseSync, invitationId: string) {
  const rows = db
    .prepare("SELECT status, guest_count FROM rsvps WHERE invitation_id = ?")
    .all(invitationId) as Array<{ status: RsvpStatus; guest_count: number }>;

  let hadir = 0;
  let ragu = 0;
  let tidakHadir = 0;
  let totalGuests = 0;

  for (const r of rows) {
    if (r.status === "hadir") {
      hadir += 1;
      totalGuests += Number(r.guest_count) || 1;
    } else if (r.status === "ragu") {
      ragu += 1;
    } else {
      tidakHadir += 1;
    }
  }

  return {
    total: rows.length,
    hadir,
    ragu,
    tidakHadir,
    totalGuests,
  };
}

export function listInvitations(): InvitationWithStats[] {
  const db = getDb();
  const rows = db
    .prepare("SELECT payload_json FROM invitations ORDER BY updated_at DESC")
    .all() as Array<{ payload_json: string }>;

  return rows.map((row) => {
    const data = JSON.parse(row.payload_json) as InvitationData;
    return {
      ...data,
      rsvpStats: computeStats(db, data.id),
    };
  });
}

export function getInvitationById(id: string): InvitationData | null {
  const db = getDb();
  const row = db
    .prepare("SELECT payload_json FROM invitations WHERE id = ?")
    .get(id) as { payload_json: string } | undefined;

  return row ? (JSON.parse(row.payload_json) as InvitationData) : null;
}

export function getInvitationBySlug(slug: string): InvitationData | null {
  const db = getDb();
  const row = db
    .prepare("SELECT payload_json FROM invitations WHERE slug = ?")
    .get(slug) as { payload_json: string } | undefined;

  return row ? (JSON.parse(row.payload_json) as InvitationData) : null;
}

export function createInvitation(
  input: Omit<InvitationData, "id" | "createdAt" | "updatedAt"> & {
    id?: string;
  }
): InvitationData {
  const db = getDb();
  const now = new Date().toISOString();
  const id = input.id || `inv_${crypto.randomBytes(5).toString("hex")}`;
  const slug = ensureUniqueSlug(db, input.slug || input.title);

  const record: InvitationData = {
    ...input,
    id,
    slug,
    createdAt: now,
    updatedAt: now,
  };

  db.prepare(`
    INSERT INTO invitations (id, slug, template_id, status, category, title, subtitle, payload_json, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    record.id,
    record.slug,
    record.templateId,
    record.status,
    record.category,
    record.title,
    record.subtitle,
    JSON.stringify(record),
    record.createdAt,
    record.updatedAt
  );

  return record;
}

export function updateInvitation(
  id: string,
  patch: Partial<InvitationData>
): InvitationData | null {
  const db = getDb();
  const existing = getInvitationById(id);
  if (!existing) return null;

  const now = new Date().toISOString();
  const nextSlug =
    patch.slug !== undefined
      ? ensureUniqueSlug(db, patch.slug, id)
      : existing.slug;

  const updated: InvitationData = {
    ...existing,
    ...patch,
    id: existing.id,
    slug: nextSlug,
    createdAt: existing.createdAt,
    updatedAt: now,
  };

  db.prepare(`
    UPDATE invitations
    SET slug = ?, template_id = ?, status = ?, category = ?, title = ?, subtitle = ?, payload_json = ?, updated_at = ?
    WHERE id = ?
  `).run(
    updated.slug,
    updated.templateId,
    updated.status,
    updated.category,
    updated.title,
    updated.subtitle,
    JSON.stringify(updated),
    updated.updatedAt,
    id
  );

  return updated;
}

export function duplicateInvitation(id: string): InvitationData | null {
  const existing = getInvitationById(id);
  if (!existing) return null;

  return createInvitation({
    ...existing,
    title: `${existing.title} (Salinan)`,
    slug: `${existing.slug}-salinan`,
    status: "draft",
  });
}

export function deleteInvitation(id: string): boolean {
  const db = getDb();
  const result = db.prepare("DELETE FROM invitations WHERE id = ?").run(id);
  return Number(result.changes) > 0;
}

export function listRsvps(
  invitationId: string,
  includeHidden = false
): RsvpEntry[] {
  const db = getDb();
  const query = includeHidden
    ? "SELECT * FROM rsvps WHERE invitation_id = ? ORDER BY created_at DESC"
    : "SELECT * FROM rsvps WHERE invitation_id = ? AND is_visible = 1 ORDER BY created_at DESC";

  const rows = db.prepare(query).all(invitationId) as Array<{
    id: string;
    invitation_id: string;
    guest_name: string;
    status: RsvpStatus;
    guest_count: number;
    message: string;
    is_visible: number;
    created_at: string;
  }>;

  return rows.map((r) => ({
    id: r.id,
    invitationId: r.invitation_id,
    guestName: r.guest_name,
    status: r.status,
    guestCount: r.guest_count,
    message: r.message,
    isVisible: Boolean(r.is_visible),
    createdAt: r.created_at,
  }));
}

export function createRsvp(
  invitationId: string,
  input: {
    guestName: string;
    status: RsvpStatus;
    guestCount: number;
    message: string;
  }
): RsvpEntry {
  const db = getDb();
  const id = `rsvp_${crypto.randomBytes(5).toString("hex")}`;
  const now = new Date().toISOString();
  const guestCount = Math.max(1, Math.min(20, Number(input.guestCount) || 1));

  db.prepare(`
    INSERT INTO rsvps (id, invitation_id, guest_name, status, guest_count, message, is_visible, created_at)
    VALUES (?, ?, ?, ?, ?, ?, 1, ?)
  `).run(
    id,
    invitationId,
    input.guestName.trim(),
    input.status,
    guestCount,
    input.message.trim(),
    now
  );

  return {
    id,
    invitationId,
    guestName: input.guestName.trim(),
    status: input.status,
    guestCount,
    message: input.message.trim(),
    isVisible: true,
    createdAt: now,
  };
}

export function toggleRsvpVisibility(
  rsvpId: string,
  isVisible: boolean
): boolean {
  const db = getDb();
  const res = db
    .prepare("UPDATE rsvps SET is_visible = ? WHERE id = ?")
    .run(isVisible ? 1 : 0, rsvpId);
  return Number(res.changes) > 0;
}

export function deleteRsvp(rsvpId: string): boolean {
  const db = getDb();
  const res = db.prepare("DELETE FROM rsvps WHERE id = ?").run(rsvpId);
  return Number(res.changes) > 0;
}
