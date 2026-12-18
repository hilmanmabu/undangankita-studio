"use client";

import { useEffect, useRef, useState } from "react";
import {
  Calendar,
  CalendarPlus,
  Check,
  ChevronsDown,
  Copy,
  Gift,
  Heart,
  Home,
  Image as ImageIcon,
  ImageOff,
  MapPin,
  MessageSquareHeart,
  Music,
  Pause,
  Send,
  Users,
  VolumeX,
} from "lucide-react";
import type { ColorPalette, RsvpEntry, RsvpStatus } from "@/types/invitation";
import type { RsvpSubmissionInput } from "@/templates/types";
import { getGoogleMapsSearchUrl } from "@/lib/format";

export function SafeInvitationImage({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (!src || failedSrc === src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-black/5 text-center p-4 ${className}`}
      >
        <ImageOff className="w-6 h-6 opacity-40 mb-1.5" />
        <span className="text-xs opacity-60">Foto tidak tersedia</span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setFailedSrc(src)}
    />
  );
}

export function InvitationFrame({
  children,
  backdropColor = "#18181b",
}: {
  children: React.ReactNode;
  backdropColor?: string;
}) {
  return (
    <div
      className="min-h-full w-full flex justify-center relative"
      style={{ backgroundColor: backdropColor }}
    >
      <div className="w-full max-w-[440px] min-h-full shadow-2xl relative overflow-x-hidden">
        {children}
      </div>
    </div>
  );
}

export function SplitCalendarCard({
  eventDate,
  palette,
}: {
  eventDate: string;
  palette: ColorPalette;
}) {
  const parsed = eventDate ? new Date(`${eventDate}T00:00:00`) : null;
  const isValid = parsed && !Number.isNaN(parsed.getTime());

  const dayName = isValid
    ? new Intl.DateTimeFormat("id-ID", { weekday: "long" }).format(parsed)
    : "Hari Acara";
  const dayNum = isValid
    ? new Intl.DateTimeFormat("id-ID", { day: "2-digit" }).format(parsed)
    : "--";
  const monthName = isValid
    ? new Intl.DateTimeFormat("id-ID", { month: "long" }).format(parsed)
    : "Bulan";
  const yearNum = isValid ? parsed.getFullYear() : "----";

  return (
    <div
      className="grid grid-cols-3 items-center rounded-2xl border py-3 px-2 text-center"
      style={{
        backgroundColor: palette.background,
        borderColor: `${palette.primary}25`,
      }}
    >
      <div className="border-r px-2" style={{ borderColor: `${palette.primary}20` }}>
        <p className="text-[11px] uppercase tracking-wider" style={{ color: palette.muted }}>
          Hari
        </p>
        <p className="text-xs sm:text-sm font-bold mt-0.5" style={{ color: palette.primary }}>
          {dayName}
        </p>
      </div>
      <div className="px-2">
        <p className="text-[11px] uppercase tracking-wider" style={{ color: palette.accent }}>
          {monthName}
        </p>
        <p className="text-3xl font-extrabold leading-none my-0.5" style={{ color: palette.primary }}>
          {dayNum}
        </p>
      </div>
      <div className="border-l px-2" style={{ borderColor: `${palette.primary}20` }}>
        <p className="text-[11px] uppercase tracking-wider" style={{ color: palette.muted }}>
          Tahun
        </p>
        <p className="text-xs sm:text-sm font-bold mt-0.5" style={{ color: palette.primary }}>
          {yearNum}
        </p>
      </div>
    </div>
  );
}

export function SaveToCalendarButton({
  title,
  eventDate,
  startTime,
  venueName,
  venueAddress,
  palette,
}: {
  title: string;
  eventDate: string;
  startTime: string;
  venueName: string;
  venueAddress: string;
  palette: ColorPalette;
}) {
  const buildGoogleCalendarUrl = () => {
    const cleanDate = (eventDate || "2027-01-24").replace(/-/g, "");
    const cleanStart = (startTime || "09:00").replace(":", "") + "00";
    const startHour = Number((startTime || "09:00").split(":")[0]) || 9;
    const endHour = String((startHour + 3) % 24).padStart(2, "0");
    const cleanEnd = `${endHour}${(startTime || "09:00").split(":")[1] || "00"}00`;

    const params = new URLSearchParams({
      action: "TEMPLATE",
      text: title || "Acara Spesial",
      dates: `${cleanDate}T${cleanStart}/${cleanDate}T${cleanEnd}`,
      location: `${venueName} ${venueAddress}`.trim(),
      details: `Undangan digital: ${title}`,
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  };

  return (
    <a
      href={buildGoogleCalendarUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-semibold transition-colors hover:opacity-90"
      style={{
        borderColor: `${palette.primary}40`,
        color: palette.primary,
        backgroundColor: palette.surface,
      }}
    >
      <CalendarPlus className="w-3.5 h-3.5 shrink-0" />
      <span>Simpan ke Kalender</span>
    </a>
  );
}

export function CountdownWidget({
  eventDate,
  startTime,
  palette,
  variant = "card",
}: {
  eventDate: string;
  startTime: string;
  palette: ColorPalette;
  variant?: "card" | "minimal" | "pill" | "glass";
}) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    passed: false,
  });

  useEffect(() => {
    if (!eventDate) return;

    const compute = () => {
      const target = new Date(
        `${eventDate}T${startTime || "09:00"}:00`
      ).getTime();
      const diff = target - Date.now();
      if (Number.isNaN(diff) || diff <= 0) {
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          passed: true,
        });
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
        passed: false,
      });
    };

    compute();
    const timer = setInterval(compute, 1000);
    return () => clearInterval(timer);
  }, [eventDate, startTime]);

  if (timeLeft.passed) {
    return (
      <div
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium"
        style={{
          backgroundColor: `${palette.primary}18`,
          color: palette.primary,
        }}
      >
        <Calendar className="w-3.5 h-3.5" />
        <span>Acara sedang berlangsung / telah dilaksanakan</span>
      </div>
    );
  }

  const items = [
    { label: "Hari", value: timeLeft.days },
    { label: "Jam", value: timeLeft.hours },
    { label: "Menit", value: timeLeft.minutes },
    { label: "Detik", value: timeLeft.seconds },
  ];

  return (
    <div className="grid grid-cols-4 gap-2 max-w-xs mx-auto">
      {items.map((item) => (
        <div
          key={item.label}
          className={`flex flex-col items-center justify-center py-2.5 px-1.5 ${
            variant === "pill"
              ? "rounded-2xl"
              : variant === "minimal"
              ? "border-b-2 rounded-none"
              : variant === "glass"
              ? "rounded-xl backdrop-blur-sm border"
              : "rounded-xl border shadow-xs"
          }`}
          style={{
            backgroundColor:
              variant === "minimal"
                ? "transparent"
                : variant === "glass"
                ? "rgba(255,255,255,0.16)"
                : palette.surface,
            borderColor:
              variant === "glass"
                ? "rgba(255,255,255,0.28)"
                : `${palette.primary}30`,
          }}
        >
          <span
            className="text-xl font-bold tabular-nums leading-none"
            style={{
              color: variant === "glass" ? "#ffffff" : palette.primary,
            }}
          >
            {String(item.value).padStart(2, "0")}
          </span>
          <span
            className="text-[10px] mt-1 uppercase tracking-wider"
            style={{
              color:
                variant === "glass" ? "rgba(255,255,255,0.85)" : palette.muted,
            }}
          >
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
}

export function CopyAccountButton({
  accountNumber,
  palette,
}: {
  accountNumber: string;
  palette: ColorPalette;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(accountNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-opacity hover:opacity-90 cursor-pointer"
      style={{
        backgroundColor: copied ? "#16a34a" : palette.primary,
        color: "#ffffff",
      }}
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5" />
          <span>Tersalin</span>
        </>
      ) : (
        <>
          <Copy className="w-3.5 h-3.5" />
          <span>Salin Nomor</span>
        </>
      )}
    </button>
  );
}

export function MapsDirectionButton({
  mapsUrl,
  venueName,
  venueAddress,
  palette,
}: {
  mapsUrl: string;
  venueName: string;
  venueAddress: string;
  palette: ColorPalette;
}) {
  const href = getGoogleMapsSearchUrl(mapsUrl, venueName, venueAddress);
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-transform active:scale-95"
      style={{
        backgroundColor: palette.primary,
        color: "#ffffff",
      }}
    >
      <MapPin className="w-3.5 h-3.5 shrink-0" />
      <span>Maps Lokasi Acara</span>
    </a>
  );
}

export function LiveWishToast({
  rsvps,
  palette,
}: {
  rsvps: RsvpEntry[];
  palette: ColorPalette;
}) {
  const [index, setIndex] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  const visibleWithMsg = rsvps.filter((r) => r.message?.trim());

  useEffect(() => {
    if (visibleWithMsg.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % visibleWithMsg.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [visibleWithMsg.length]);

  if (dismissed || visibleWithMsg.length === 0) return null;
  const current = visibleWithMsg[index % visibleWithMsg.length];

  return (
    <div className="sticky top-2.5 z-20 px-3 pointer-events-none">
      <div
        className="inline-flex items-center gap-2 max-w-[300px] px-3 py-1.5 rounded-full shadow-md border text-[11px] pointer-events-auto backdrop-blur-md"
        style={{
          backgroundColor: `${palette.surface}eb`,
          borderColor: `${palette.primary}30`,
          color: palette.text,
        }}
      >
        <Heart
          className="w-3 h-3 shrink-0"
          style={{ color: palette.primary, fill: palette.primary }}
        />
        <span className="truncate">
          <strong>{current.guestName}</strong> · {current.message}
        </span>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          className="opacity-50 hover:opacity-100 ml-1 cursor-pointer"
          aria-label="Tutup notifikasi ucapan"
        >
          ×
        </button>
      </div>
    </div>
  );
}

export function FloatingBottomNav({
  palette,
  sectionIds,
}: {
  palette: ColorPalette;
  sectionIds: {
    home: string;
    couple: string;
    event: string;
    gallery: string;
    rsvp: string;
  };
}) {
  const [autoScroll, setAutoScroll] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!autoScroll) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }

    intervalRef.current = setInterval(() => {
      window.scrollBy({ top: 1, behavior: "auto" });
    }, 30);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [autoScroll]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="sticky bottom-3 z-30 flex justify-center px-3 pb-2 pointer-events-none">
      <nav
        aria-label="Navigasi bagian undangan"
        className="pointer-events-auto inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full shadow-xl border backdrop-blur-md"
        style={{
          backgroundColor: `${palette.primary}f2`,
          borderColor: "rgba(255,255,255,0.22)",
          color: "#ffffff",
        }}
      >
        <button
          type="button"
          onClick={() => scrollTo(sectionIds.home)}
          className="p-2 rounded-full hover:bg-white/20 transition-colors cursor-pointer"
          title="Beranda"
        >
          <Home className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => scrollTo(sectionIds.couple)}
          className="p-2 rounded-full hover:bg-white/20 transition-colors cursor-pointer"
          title="Mempelai / Tuan Rumah"
        >
          <Users className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => scrollTo(sectionIds.event)}
          className="p-2 rounded-full hover:bg-white/20 transition-colors cursor-pointer"
          title="Jadwal & Lokasi"
        >
          <MapPin className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => scrollTo(sectionIds.gallery)}
          className="p-2 rounded-full hover:bg-white/20 transition-colors cursor-pointer"
          title="Galeri"
        >
          <ImageIcon className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => scrollTo(sectionIds.rsvp)}
          className="p-2 rounded-full hover:bg-white/20 transition-colors cursor-pointer"
          title="RSVP & Amplop"
        >
          <Gift className="w-4 h-4" />
        </button>

        <span className="w-px h-4 bg-white/25 mx-0.5" />

        <button
          type="button"
          onClick={() => setAutoScroll((v) => !v)}
          className={`p-2 rounded-full transition-colors cursor-pointer ${
            autoScroll ? "bg-white text-slate-900" : "hover:bg-white/20"
          }`}
          title={autoScroll ? "Hentikan Auto Scroll" : "Auto Scroll"}
        >
          {autoScroll ? (
            <Pause className="w-3.5 h-3.5" />
          ) : (
            <ChevronsDown className="w-4 h-4" />
          )}
        </button>

        <button
          type="button"
          onClick={() => setMusicOn((v) => !v)}
          className={`p-2 rounded-full transition-colors cursor-pointer ${
            musicOn ? "bg-white text-slate-900" : "hover:bg-white/20"
          }`}
          title={musicOn ? "Matikan Musik Latar" : "Putar Musik Latar"}
        >
          {musicOn ? (
            <Music className="w-3.5 h-3.5" />
          ) : (
            <VolumeX className="w-4 h-4" />
          )}
        </button>
      </nav>
    </div>
  );
}

export function RsvpSectionWidget({
  palette,
  rsvps,
  defaultGuestName = "",
  onSubmitRsvp,
  roundedClass = "rounded-2xl",
}: {
  palette: ColorPalette;
  rsvps: RsvpEntry[];
  defaultGuestName?: string;
  onSubmitRsvp?: (entry: RsvpSubmissionInput) => Promise<void>;
  roundedClass?: string;
}) {
  const [guestName, setGuestName] = useState(defaultGuestName);
  const [status, setStatus] = useState<RsvpStatus>("hadir");
  const [guestCount, setGuestCount] = useState(1);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [previewAdditions, setPreviewAdditions] = useState<RsvpEntry[]>([]);

  const displayedRsvps = onSubmitRsvp ? rsvps : [...previewAdditions, ...rsvps];
  const hadirCount = displayedRsvps.filter((r) => r.status === "hadir").length;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) return;

    setSubmitting(true);
    setFeedback(null);
    try {
      if (onSubmitRsvp) {
        await onSubmitRsvp({
          guestName: guestName.trim(),
          status,
          guestCount,
          message: message.trim(),
        });
      } else {
        setPreviewAdditions((prev) => [
          {
            id: `preview_${Date.now()}`,
            invitationId: "preview",
            guestName: guestName.trim(),
            status,
            guestCount,
            message: message.trim(),
            isVisible: true,
            createdAt: new Date().toISOString(),
          },
          ...prev,
        ]);
      }
      setMessage("");
      setFeedback("Terima kasih! Konfirmasi & ucapan Anda telah tersimpan.");
    } catch {
      setFeedback("Gagal mengirim RSVP. Silakan coba lagi.");
    } finally {
      setSubmitting(false);
    }
  };

  const statusBadge = (s: RsvpStatus) => {
    if (s === "hadir") return { label: "Hadir", bg: "#dcfce7", fg: "#166534" };
    if (s === "ragu")
      return { label: "Masih Ragu", bg: "#fef9c3", fg: "#854d0e" };
    return { label: "Berhalangan", bg: "#fee2e2", fg: "#991b1b" };
  };

  return (
    <div className="space-y-5">
      {/* Live Attendance Counters */}
      <div className="grid grid-cols-2 gap-2.5 text-center">
        <div
          className={`p-3 border ${roundedClass}`}
          style={{
            backgroundColor: palette.surface,
            borderColor: `${palette.primary}20`,
          }}
        >
          <p className="text-lg font-extrabold" style={{ color: palette.primary }}>
            {displayedRsvps.length}
          </p>
          <p className="text-[11px]" style={{ color: palette.muted }}>
            Total Ucapan
          </p>
        </div>
        <div
          className={`p-3 border ${roundedClass}`}
          style={{
            backgroundColor: palette.surface,
            borderColor: `${palette.primary}20`,
          }}
        >
          <p className="text-lg font-extrabold" style={{ color: palette.primary }}>
            {hadirCount}
          </p>
          <p className="text-[11px]" style={{ color: palette.muted }}>
            Konfirmasi Hadir
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className={`p-4 border space-y-3.5 text-left ${roundedClass}`}
        style={{
          backgroundColor: palette.surface,
          borderColor: `${palette.primary}25`,
        }}
      >
        <div>
          <label
            className="block text-xs font-medium mb-1"
            style={{ color: palette.text }}
          >
            Nama Tamu *
          </label>
          <input
            type="text"
            required
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            placeholder="Masukkan nama lengkap Anda"
            className="w-full px-3 py-2 rounded-xl border text-sm bg-white/90 text-slate-900 focus:outline-none"
            style={{ borderColor: `${palette.primary}35` }}
          />
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label
              className="block text-xs font-medium mb-1"
              style={{ color: palette.text }}
            >
              Kehadiran
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as RsvpStatus)}
              className="w-full px-3 py-2 rounded-xl border text-xs sm:text-sm bg-white/90 text-slate-900 focus:outline-none"
              style={{ borderColor: `${palette.primary}35` }}
            >
              <option value="hadir">Hadir</option>
              <option value="ragu">Masih Ragu</option>
              <option value="tidak_hadir">Tidak Hadir</option>
            </select>
          </div>

          <div>
            <label
              className="block text-xs font-medium mb-1"
              style={{ color: palette.text }}
            >
              Jumlah Tamu
            </label>
            <div className="relative">
              <Users className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-400" />
              <input
                type="number"
                min={1}
                max={10}
                value={guestCount}
                onChange={(e) => setGuestCount(Number(e.target.value) || 1)}
                className="w-full pl-8 pr-2.5 py-2 rounded-xl border text-xs sm:text-sm bg-white/90 text-slate-900 focus:outline-none"
                style={{ borderColor: `${palette.primary}35` }}
              />
            </div>
          </div>
        </div>

        <div>
          <label
            className="block text-xs font-medium mb-1"
            style={{ color: palette.text }}
          >
            Ucapan & Doa
          </label>
          <textarea
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tulis doa atau ucapan hangat untuk tuan rumah..."
            className="w-full px-3 py-2 rounded-xl border text-sm bg-white/90 text-slate-900 focus:outline-none resize-none"
            style={{ borderColor: `${palette.primary}35` }}
          />
        </div>

        {feedback && (
          <p className="text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
            {feedback}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-95 disabled:opacity-60 cursor-pointer"
          style={{ backgroundColor: palette.primary }}
        >
          <Send className="w-4 h-4" />
          <span>{submitting ? "Mengirim..." : "Kirim Konfirmasi & Ucapan"}</span>
        </button>
      </form>

      <div className="space-y-2.5 text-left">
        <div className="flex items-center gap-2">
          <MessageSquareHeart
            className="w-4 h-4"
            style={{ color: palette.primary }}
          />
          <h4 className="text-xs sm:text-sm font-semibold" style={{ color: palette.text }}>
            Ucapan & Doa Tamu ({displayedRsvps.length})
          </h4>
        </div>

        {displayedRsvps.length === 0 ? (
          <p
            className="text-xs italic py-4 text-center rounded-xl border border-dashed"
            style={{
              color: palette.muted,
              borderColor: `${palette.primary}30`,
            }}
          >
            Belum ada ucapan masuk. Jadilah yang pertama mengirim doa!
          </p>
        ) : (
          <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
            {displayedRsvps.map((item) => {
              const badge = statusBadge(item.status);
              return (
                <div
                  key={item.id}
                  className={`p-3 border ${roundedClass}`}
                  style={{
                    backgroundColor: palette.surface,
                    borderColor: `${palette.primary}20`,
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <span
                      className="text-xs font-semibold"
                      style={{ color: palette.text }}
                    >
                      {item.guestName}
                    </span>
                    <span
                      className="text-[10px] font-medium px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: badge.bg, color: badge.fg }}
                    >
                      {badge.label}
                      {item.status === "hadir" ? ` (${item.guestCount})` : ""}
                    </span>
                  </div>
                  {item.message && (
                    <p
                      className="text-xs leading-relaxed"
                      style={{ color: palette.muted }}
                    >
                      {item.message}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
