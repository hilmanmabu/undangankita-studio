"use client";

import { useEffect, useState } from "react";
import {
  Calendar,
  Check,
  Copy,
  ImageOff,
  MapPin,
  MessageSquareHeart,
  Send,
  Users,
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

export function CountdownWidget({
  eventDate,
  startTime,
  palette,
  variant = "card",
}: {
  eventDate: string;
  startTime: string;
  palette: ColorPalette;
  variant?: "card" | "minimal" | "pill";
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
    <div className="grid grid-cols-4 gap-2 sm:gap-3 max-w-sm mx-auto">
      {items.map((item) => (
        <div
          key={item.label}
          className={`flex flex-col items-center justify-center py-2.5 px-1.5 ${
            variant === "pill"
              ? "rounded-2xl"
              : variant === "minimal"
              ? "border-b-2 rounded-none"
              : "rounded-xl border"
          }`}
          style={{
            backgroundColor:
              variant === "minimal" ? "transparent" : palette.surface,
            borderColor: `${palette.primary}30`,
          }}
        >
          <span
            className="text-xl sm:text-2xl font-bold tabular-nums leading-none"
            style={{ color: palette.primary }}
          >
            {String(item.value).padStart(2, "0")}
          </span>
          <span
            className="text-[11px] mt-1 uppercase tracking-wider"
            style={{ color: palette.muted }}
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
      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-transform active:scale-95"
      style={{
        backgroundColor: palette.primary,
        color: "#ffffff",
      }}
    >
      <MapPin className="w-4 h-4 shrink-0" />
      <span>Arahkan ke Google Maps</span>
    </a>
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
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        className={`p-4 sm:p-6 border space-y-4 text-left ${roundedClass}`}
        style={{
          backgroundColor: palette.surface,
          borderColor: `${palette.primary}25`,
        }}
      >
        <div>
          <label
            className="block text-xs font-medium mb-1.5"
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
            className="w-full px-3.5 py-2.5 rounded-xl border text-sm bg-white/90 text-slate-900 focus:outline-none"
            style={{ borderColor: `${palette.primary}35` }}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label
              className="block text-xs font-medium mb-1.5"
              style={{ color: palette.text }}
            >
              Konfirmasi Kehadiran
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as RsvpStatus)}
              className="w-full px-3.5 py-2.5 rounded-xl border text-sm bg-white/90 text-slate-900 focus:outline-none"
              style={{ borderColor: `${palette.primary}35` }}
            >
              <option value="hadir">Hadir</option>
              <option value="ragu">Masih Ragu</option>
              <option value="tidak_hadir">Tidak Hadir</option>
            </select>
          </div>

          <div>
            <label
              className="block text-xs font-medium mb-1.5"
              style={{ color: palette.text }}
            >
              Jumlah Tamu
            </label>
            <div className="relative">
              <Users className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
              <input
                type="number"
                min={1}
                max={10}
                value={guestCount}
                onChange={(e) => setGuestCount(Number(e.target.value) || 1)}
                className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border text-sm bg-white/90 text-slate-900 focus:outline-none"
                style={{ borderColor: `${palette.primary}35` }}
              />
            </div>
          </div>
        </div>

        <div>
          <label
            className="block text-xs font-medium mb-1.5"
            style={{ color: palette.text }}
          >
            Ucapan & Doa
          </label>
          <textarea
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tulis doa atau ucapan hangat untuk tuan rumah..."
            className="w-full px-3.5 py-2.5 rounded-xl border text-sm bg-white/90 text-slate-900 focus:outline-none resize-none"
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

      <div className="space-y-3 text-left">
        <div className="flex items-center gap-2">
          <MessageSquareHeart
            className="w-4 h-4"
            style={{ color: palette.primary }}
          />
          <h4 className="text-sm font-semibold" style={{ color: palette.text }}>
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
          <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
            {displayedRsvps.map((item) => {
              const badge = statusBadge(item.status);
              return (
                <div
                  key={item.id}
                  className={`p-3.5 border ${roundedClass}`}
                  style={{
                    backgroundColor: palette.surface,
                    borderColor: `${palette.primary}20`,
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <span
                      className="text-xs sm:text-sm font-semibold"
                      style={{ color: palette.text }}
                    >
                      {item.guestName}
                    </span>
                    <span
                      className="text-[11px] font-medium px-2 py-0.5 rounded-full"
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
