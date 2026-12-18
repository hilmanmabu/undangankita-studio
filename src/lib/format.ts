import type { RsvpEntry, TimezoneOption } from "@/types/invitation";

export function formatIndonesianDate(dateStr: string): string {
  if (!dateStr) return "Tanggal belum ditentukan";
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;

  return new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(parsed);
}

export function formatTimeRange(
  startTime: string,
  endTime: string,
  timezone: TimezoneOption
): string {
  const start = startTime || "09:00";
  const end = endTime ? endTime : "Selesai";
  return `${start} – ${end} ${timezone}`;
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 60);
}

export function getGoogleMapsSearchUrl(
  mapsUrl: string,
  venueName: string,
  venueAddress: string
): string {
  const trimmed = mapsUrl.trim();
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  const query = encodeURIComponent(`${venueName} ${venueAddress}`.trim());
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

export function buildRsvpCsv(rsvps: RsvpEntry[], title: string): string {
  const header = [
    "Nama Tamu",
    "Status Kehadiran",
    "Jumlah Tamu",
    "Ucapan & Doa",
    "Ditampilkan",
    "Waktu Konfirmasi",
  ];

  const statusMap: Record<RsvpEntry["status"], string> = {
    hadir: "Hadir",
    ragu: "Masih Ragu",
    tidak_hadir: "Tidak Hadir",
  };

  const escapeCsv = (val: string | number) => {
    const str = String(val ?? "");
    if (/[",\n\r]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const rows = rsvps.map((r) => [
    escapeCsv(r.guestName),
    escapeCsv(statusMap[r.status] ?? r.status),
    escapeCsv(r.guestCount),
    escapeCsv(r.message),
    escapeCsv(r.isVisible ? "Ya" : "Disembunyikan"),
    escapeCsv(r.createdAt),
  ]);

  const titleComment = `# Rekap RSVP - ${title}`;
  return [titleComment, header.join(","), ...rows.map((r) => r.join(","))].join(
    "\r\n"
  );
}
