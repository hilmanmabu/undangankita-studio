"use client";

import { Calendar, Clock, Flower2, Gift, MailOpen, MapPin } from "lucide-react";
import type { TemplateProps } from "@/templates/types";
import { formatIndonesianDate, formatTimeRange } from "@/lib/format";
import {
  CopyAccountButton,
  CountdownWidget,
  MapsDirectionButton,
  RsvpSectionWidget,
  SafeInvitationImage,
} from "@/templates/shared/TemplatePrimitives";

export default function FloralGardenRomantisTemplate({
  data,
  palette,
  guestName,
  isEnvelopeOpen,
  onOpenEnvelope,
  rsvps,
  onSubmitRsvp,
}: TemplateProps) {
  const displayFont = { fontFamily: "Georgia, 'Palatino Linotype', serif" };

  if (!isEnvelopeOpen) {
    return (
      <div
        className="min-h-[620px] flex items-center justify-center p-6 sm:p-10 text-center"
        style={{
          background: `linear-gradient(160deg, ${palette.background} 0%, ${palette.surface} 100%)`,
          color: palette.text,
        }}
      >
        <div
          className="w-full max-w-md rounded-[2rem] p-7 sm:p-10 shadow-xl border"
          style={{
            backgroundColor: palette.surface,
            borderColor: `${palette.accent}55`,
          }}
        >
          <div
            className="w-12 h-12 rounded-full mx-auto flex items-center justify-center mb-4"
            style={{ backgroundColor: `${palette.accent}25`, color: palette.primary }}
          >
            <Flower2 className="w-6 h-6" />
          </div>

          <p className="text-xs uppercase tracking-[0.22em] mb-2" style={{ color: palette.muted }}>
            {data.subtitle || "Garden Celebration"}
          </p>

          <h1
            className="text-3xl sm:text-4xl font-normal italic leading-snug mb-3"
            style={{ color: palette.primary, ...displayFont }}
          >
            {data.hosts.primaryName || data.title}
            {data.hosts.secondaryName ? ` & ${data.hosts.secondaryName}` : ""}
          </h1>

          <p className="text-xs sm:text-sm mb-6" style={{ color: palette.muted }}>
            {formatIndonesianDate(data.eventDate)}
          </p>

          <div
            className="rounded-2xl py-3.5 px-4 mb-6"
            style={{ backgroundColor: `${palette.primary}10` }}
          >
            <p className="text-[11px] uppercase tracking-wider mb-0.5" style={{ color: palette.muted }}>
              Turut Mengundang
            </p>
            <p className="text-sm font-semibold" style={{ color: palette.primary }}>
              {guestName || "Sahabat & Keluarga"}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenEnvelope}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold text-white shadow-md transition-transform active:scale-95 cursor-pointer"
            style={{ backgroundColor: palette.primary }}
          >
            <MailOpen className="w-4 h-4" />
            <span>Buka Undangan</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="w-full overflow-x-hidden"
      style={{ backgroundColor: palette.background, color: palette.text }}
    >
      {/* Hero */}
      <section className="px-5 py-14 text-center max-w-2xl mx-auto">
        <div
          className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs mb-4"
          style={{ backgroundColor: `${palette.accent}25`, color: palette.primary }}
        >
          <Flower2 className="w-3.5 h-3.5" />
          <span>{data.subtitle || "Floral & Garden"}</span>
        </div>

        <h1
          className="text-3xl sm:text-5xl italic leading-tight mb-3"
          style={{ color: palette.primary, ...displayFont }}
        >
          {data.title}
        </h1>

        {guestName && (
          <p className="text-xs sm:text-sm mb-4" style={{ color: palette.muted }}>
            Dengan penuh sukacita kami mengundang{" "}
            <strong style={{ color: palette.primary }}>{guestName}</strong>
          </p>
        )}

        {data.openingQuote && (
          <p
            className="text-xs sm:text-sm italic leading-relaxed max-w-lg mx-auto mt-4 px-5 py-4 rounded-3xl"
            style={{ backgroundColor: palette.surface, color: palette.muted }}
          >
            {data.openingQuote}
          </p>
        )}
      </section>

      {/* Mempelai */}
      <section className="px-5 py-8 max-w-xl mx-auto text-center">
        <div
          className="p-6 sm:p-8 rounded-[2rem] border shadow-sm space-y-3"
          style={{
            backgroundColor: palette.surface,
            borderColor: `${palette.accent}40`,
          }}
        >
          <h2
            className="text-2xl sm:text-3xl italic"
            style={{ color: palette.primary, ...displayFont }}
          >
            {data.hosts.primaryName}
          </h2>
          {data.hosts.secondaryName && (
            <>
              <p className="text-sm italic" style={{ color: palette.accent }}>
                dengan
              </p>
              <h2
                className="text-2xl sm:text-3xl italic"
                style={{ color: palette.primary, ...displayFont }}
              >
                {data.hosts.secondaryName}
              </h2>
            </>
          )}
          {data.hosts.parentsInfo && (
            <p className="text-xs leading-relaxed pt-2" style={{ color: palette.muted }}>
              {data.hosts.parentsInfo}
            </p>
          )}
        </div>
      </section>

      {/* Countdown & Venue */}
      <section className="px-5 py-10 max-w-xl mx-auto text-center space-y-6">
        <CountdownWidget
          eventDate={data.eventDate}
          startTime={data.startTime}
          palette={palette}
          variant="pill"
        />

        <div
          className="p-6 rounded-[2rem] border space-y-4"
          style={{
            backgroundColor: palette.surface,
            borderColor: `${palette.primary}25`,
          }}
        >
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm" style={{ color: palette.primary }}>
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <Calendar className="w-4 h-4" />
              {formatIndonesianDate(data.eventDate)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              {formatTimeRange(data.startTime, data.endTime, data.timezone)}
            </span>
          </div>

          <div className="space-y-1.5">
            <p className="text-sm font-semibold flex items-center justify-center gap-1.5" style={{ color: palette.text }}>
              <MapPin className="w-4 h-4" style={{ color: palette.primary }} />
              {data.venueName}
            </p>
            <p className="text-xs leading-relaxed" style={{ color: palette.muted }}>
              {data.venueAddress}
            </p>
          </div>

          <MapsDirectionButton
            mapsUrl={data.mapsUrl}
            venueName={data.venueName}
            venueAddress={data.venueAddress}
            palette={palette}
          />
        </div>
      </section>

      {/* Rundown */}
      {data.rundown.length > 0 && (
        <section className="px-5 py-10 max-w-xl mx-auto">
          <h3
            className="text-xl italic text-center mb-5"
            style={{ color: palette.primary, ...displayFont }}
          >
            Rangkaian Acara
          </h3>
          <div className="space-y-3">
            {data.rundown.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-2xl border flex items-start gap-3"
                style={{
                  backgroundColor: palette.surface,
                  borderColor: `${palette.accent}35`,
                }}
              >
                <span
                  className="text-xs font-semibold px-3 py-1 rounded-full shrink-0"
                  style={{
                    backgroundColor: `${palette.primary}15`,
                    color: palette.primary,
                  }}
                >
                  {item.time}
                </span>
                <div>
                  <p className="text-sm font-semibold" style={{ color: palette.text }}>
                    {item.title}
                  </p>
                  {item.description && (
                    <p className="text-xs mt-0.5" style={{ color: palette.muted }}>
                      {item.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Gallery */}
      {data.gallery.length > 0 && (
        <section className="px-5 py-10 max-w-2xl mx-auto">
          <h3
            className="text-xl italic text-center mb-5"
            style={{ color: palette.primary, ...displayFont }}
          >
            Galeri Kenangan
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {data.gallery.map((img) => (
              <figure
                key={img.id}
                className="rounded-3xl overflow-hidden border"
                style={{
                  backgroundColor: palette.surface,
                  borderColor: `${palette.accent}35`,
                }}
              >
                <SafeInvitationImage
                  src={img.url}
                  alt={img.caption || "Galeri"}
                  className="w-full h-48 object-cover"
                />
                {img.caption && (
                  <figcaption className="px-4 py-2.5 text-xs text-center" style={{ color: palette.muted }}>
                    {img.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* Gifts */}
      {data.gifts.length > 0 && (
        <section className="px-5 py-10 max-w-xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 mb-4" style={{ color: palette.primary }}>
            <Gift className="w-4 h-4" />
            <h3 className="text-xl italic" style={displayFont}>
              Kirim Tanda Kasih
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
            {data.gifts.map((gift) => (
              <div
                key={gift.id}
                className="p-4 rounded-2xl border space-y-2"
                style={{
                  backgroundColor: palette.surface,
                  borderColor: `${palette.accent}40`,
                }}
              >
                <p className="text-xs font-semibold" style={{ color: palette.primary }}>
                  {gift.bankName}
                </p>
                <p className="text-base font-bold" style={{ color: palette.text }}>
                  {gift.accountNumber}
                </p>
                <p className="text-xs" style={{ color: palette.muted }}>
                  a.n. {gift.accountHolder}
                </p>
                <CopyAccountButton accountNumber={gift.accountNumber} palette={palette} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* RSVP */}
      <section className="px-5 py-12 max-w-xl mx-auto text-center">
        <h3
          className="text-xl italic mb-5"
          style={{ color: palette.primary, ...displayFont }}
        >
          Konfirmasi Kehadiran &amp; Ucapan
        </h3>
        <RsvpSectionWidget
          palette={palette}
          rsvps={rsvps}
          defaultGuestName={guestName}
          onSubmitRsvp={onSubmitRsvp}
          roundedClass="rounded-3xl"
        />
      </section>

      <footer className="px-5 py-10 text-center text-xs" style={{ color: palette.muted }}>
        {data.closingQuote && <p className="max-w-md mx-auto mb-3 leading-relaxed">{data.closingQuote}</p>}
        <p className="font-semibold" style={{ color: palette.primary }}>{data.title}</p>
      </footer>
    </div>
  );
}
