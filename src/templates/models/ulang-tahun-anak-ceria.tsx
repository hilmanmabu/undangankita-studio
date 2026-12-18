"use client";

import {
  Calendar,
  Clock,
  Gift,
  MailOpen,
  MapPin,
  PartyPopper,
  Shirt,
  Sparkles,
} from "lucide-react";
import type { TemplateProps } from "@/templates/types";
import { formatIndonesianDate, formatTimeRange } from "@/lib/format";
import {
  CopyAccountButton,
  CountdownWidget,
  MapsDirectionButton,
  RsvpSectionWidget,
  SafeInvitationImage,
} from "@/templates/shared/TemplatePrimitives";

export default function UlangTahunAnakCeriaTemplate({
  data,
  palette,
  guestName,
  isEnvelopeOpen,
  onOpenEnvelope,
  rsvps,
  onSubmitRsvp,
}: TemplateProps) {
  if (!isEnvelopeOpen) {
    return (
      <div
        className="min-h-[620px] flex items-center justify-center p-5 sm:p-10 text-center"
        style={{
          background: `radial-gradient(circle at top, ${palette.secondary}33, ${palette.background} 65%)`,
          color: palette.text,
        }}
      >
        <div
          className="w-full max-w-md rounded-3xl p-7 sm:p-9 shadow-xl border-4"
          style={{
            backgroundColor: palette.surface,
            borderColor: palette.secondary,
          }}
        >
          <div
            className="w-14 h-14 rounded-2xl mx-auto flex items-center justify-center mb-4 rotate-3"
            style={{ backgroundColor: palette.primary, color: "#ffffff" }}
          >
            <PartyPopper className="w-7 h-7" />
          </div>

          <span
            className="inline-block px-3 py-1 rounded-full text-xs font-bold mb-3"
            style={{ backgroundColor: `${palette.secondary}40`, color: palette.text }}
          >
            {data.subtitle || "Pesta Ulang Tahun!"}
          </span>

          <h1
            className="text-3xl sm:text-4xl font-extrabold leading-tight mb-2"
            style={{ color: palette.primary }}
          >
            {data.title}
          </h1>

          <p className="text-sm font-medium mb-5" style={{ color: palette.muted }}>
            {formatIndonesianDate(data.eventDate)}
          </p>

          <div
            className="rounded-2xl p-4 mb-6 border-2 border-dashed"
            style={{
              backgroundColor: palette.background,
              borderColor: palette.accent,
            }}
          >
            <p className="text-xs font-medium" style={{ color: palette.muted }}>
              Undangan Spesial Untuk:
            </p>
            <p className="text-base font-bold mt-0.5" style={{ color: palette.primary }}>
              {guestName || "Teman Tersayang"}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenEnvelope}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl text-sm font-bold text-white shadow-md transition-transform active:scale-95 cursor-pointer"
            style={{ backgroundColor: palette.primary }}
          >
            <MailOpen className="w-4 h-4" />
            <span>Yuk Buka Undangannya!</span>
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
      <section className="px-5 py-12 text-center max-w-2xl mx-auto">
        <div
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold mb-4"
          style={{ backgroundColor: `${palette.secondary}45`, color: palette.text }}
        >
          <PartyPopper className="w-4 h-4" style={{ color: palette.primary }} />
          <span>{data.subtitle || "Ayo Rayakan Bersama!"}</span>
        </div>

        <h1
          className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-3"
          style={{ color: palette.primary }}
        >
          {data.title}
        </h1>

        <p className="text-base font-bold mb-2" style={{ color: palette.accent }}>
          {data.hosts.primaryName}
        </p>
        {data.hosts.parentsInfo && (
          <p className="text-xs sm:text-sm mb-4" style={{ color: palette.muted }}>
            {data.hosts.parentsInfo}
          </p>
        )}

        {guestName && (
          <p className="text-xs sm:text-sm mb-4" style={{ color: palette.text }}>
            Halo <strong>{guestName}</strong>, kamu diundang!
          </p>
        )}

        {data.openingQuote && (
          <div
            className="mt-4 p-4 rounded-2xl border-2 text-xs sm:text-sm leading-relaxed max-w-lg mx-auto"
            style={{
              backgroundColor: palette.surface,
              borderColor: `${palette.secondary}88`,
            }}
          >
            {data.openingQuote}
          </div>
        )}
      </section>

      {/* Dresscode & Tema Cards */}
      {(data.customFields?.dressCode || data.customFields?.themeNote) && (
        <section className="px-5 pb-8 max-w-xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {data.customFields?.dressCode && (
              <div
                className="p-4 rounded-2xl border-2 flex items-start gap-3"
                style={{
                  backgroundColor: palette.surface,
                  borderColor: `${palette.primary}35`,
                }}
              >
                <div
                  className="p-2 rounded-xl shrink-0"
                  style={{ backgroundColor: `${palette.primary}15`, color: palette.primary }}
                >
                  <Shirt className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider" style={{ color: palette.muted }}>
                    Dress Code
                  </p>
                  <p className="text-sm font-bold" style={{ color: palette.text }}>
                    {data.customFields.dressCode}
                  </p>
                </div>
              </div>
            )}

            {data.customFields?.themeNote && (
              <div
                className="p-4 rounded-2xl border-2 flex items-start gap-3"
                style={{
                  backgroundColor: palette.surface,
                  borderColor: `${palette.accent}45`,
                }}
              >
                <div
                  className="p-2 rounded-xl shrink-0"
                  style={{ backgroundColor: `${palette.accent}20`, color: palette.accent }}
                >
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider" style={{ color: palette.muted }}>
                    Tema Pesta
                  </p>
                  <p className="text-sm font-bold" style={{ color: palette.text }}>
                    {data.customFields.themeNote}
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Countdown & Info Acara */}
      <section className="px-5 py-6 max-w-xl mx-auto text-center space-y-6">
        <CountdownWidget
          eventDate={data.eventDate}
          startTime={data.startTime}
          palette={palette}
          variant="pill"
        />

        <div
          className="p-6 rounded-3xl border-2 space-y-4"
          style={{
            backgroundColor: palette.surface,
            borderColor: `${palette.primary}30`,
          }}
        >
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm font-bold" style={{ color: palette.primary }}>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              {formatIndonesianDate(data.eventDate)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              {formatTimeRange(data.startTime, data.endTime, data.timezone)}
            </span>
          </div>

          <div className="space-y-1">
            <p className="text-sm font-bold flex items-center justify-center gap-1.5" style={{ color: palette.text }}>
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

      {/* Rundown Seru */}
      {data.rundown.length > 0 && (
        <section className="px-5 py-8 max-w-xl mx-auto">
          <h3 className="text-lg font-extrabold text-center mb-4" style={{ color: palette.primary }}>
            Jadwal Acara Seru
          </h3>
          <div className="space-y-2.5">
            {data.rundown.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-2xl border-2 flex items-start gap-3"
                style={{
                  backgroundColor: palette.surface,
                  borderColor: `${palette.secondary}66`,
                }}
              >
                <span
                  className="text-xs font-bold px-2.5 py-1 rounded-xl shrink-0"
                  style={{ backgroundColor: palette.primary, color: "#ffffff" }}
                >
                  {item.time}
                </span>
                <div>
                  <p className="text-sm font-bold" style={{ color: palette.text }}>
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
        <section className="px-5 py-8 max-w-2xl mx-auto">
          <h3 className="text-lg font-extrabold text-center mb-4" style={{ color: palette.primary }}>
            Galeri Foto
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {data.gallery.map((img) => (
              <figure
                key={img.id}
                className="rounded-3xl overflow-hidden border-2"
                style={{
                  backgroundColor: palette.surface,
                  borderColor: `${palette.accent}40`,
                }}
              >
                <SafeInvitationImage
                  src={img.url}
                  alt={img.caption || "Galeri Pesta"}
                  className="w-full h-48 object-cover"
                />
                {img.caption && (
                  <figcaption className="px-3 py-2 text-xs font-medium text-center" style={{ color: palette.muted }}>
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
        <section className="px-5 py-8 max-w-xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 mb-3" style={{ color: palette.primary }}>
            <Gift className="w-4 h-4" />
            <h3 className="text-lg font-extrabold">Kado Digital</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
            {data.gifts.map((gift) => (
              <div
                key={gift.id}
                className="p-4 rounded-2xl border-2 space-y-2"
                style={{
                  backgroundColor: palette.surface,
                  borderColor: `${palette.primary}30`,
                }}
              >
                <p className="text-xs font-bold" style={{ color: palette.accent }}>
                  {gift.bankName}
                </p>
                <p className="text-base font-extrabold" style={{ color: palette.primary }}>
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
      <section className="px-5 py-10 max-w-xl mx-auto text-center">
        <h3 className="text-lg font-extrabold mb-4" style={{ color: palette.primary }}>
          Konfirmasi Kehadiran &amp; Ucapan
        </h3>
        <RsvpSectionWidget
          palette={palette}
          rsvps={rsvps}
          defaultGuestName={guestName}
          onSubmitRsvp={onSubmitRsvp}
          roundedClass="rounded-2xl"
        />
      </section>

      <footer className="px-5 py-8 text-center text-xs" style={{ color: palette.muted }}>
        {data.closingQuote && <p className="max-w-md mx-auto mb-2">{data.closingQuote}</p>}
        <p className="font-bold" style={{ color: palette.primary }}>{data.title}</p>
      </footer>
    </div>
  );
}
