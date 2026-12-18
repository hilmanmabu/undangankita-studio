"use client";

import {
  Clock,
  Gift,
  MailOpen,
  MapPin,
  PartyPopper,
  Shirt,
  Sparkles,
} from "lucide-react";
import type { TemplateProps } from "@/templates/types";
import { formatTimeRange } from "@/lib/format";
import {
  CopyAccountButton,
  CountdownWidget,
  FloatingBottomNav,
  InvitationFrame,
  LiveWishToast,
  MapsDirectionButton,
  RsvpSectionWidget,
  SafeInvitationImage,
  SaveToCalendarButton,
  SplitCalendarCard,
} from "@/templates/shared/TemplatePrimitives";

function ConfettiHeader({
  primary,
  secondary,
  accent,
}: {
  primary: string;
  secondary: string;
  accent: string;
}) {
  return (
    <svg viewBox="0 0 360 34" className="w-full h-8 pointer-events-none" fill="none" aria-hidden="true">
      <polygon points="10,0 32,0 21,24" fill={primary} opacity="0.85" />
      <polygon points="40,0 62,0 51,20" fill={secondary} />
      <polygon points="70,0 92,0 81,24" fill={accent} opacity="0.85" />
      <polygon points="268,0 290,0 279,24" fill={accent} opacity="0.85" />
      <polygon points="298,0 320,0 309,20" fill={secondary} />
      <polygon points="328,0 350,0 339,24" fill={primary} opacity="0.85" />
    </svg>
  );
}

export default function UlangTahunAnakCeriaTemplate({
  data,
  palette,
  guestName,
  isEnvelopeOpen,
  onOpenEnvelope,
  rsvps,
  onSubmitRsvp,
}: TemplateProps) {
  const heroPhoto = data.gallery[0]?.url;

  if (!isEnvelopeOpen) {
    return (
      <InvitationFrame backdropColor="#1e293b">
        <div
          className="min-h-[660px] flex flex-col justify-between pb-6 text-center relative"
          style={{
            background: `radial-gradient(circle at top, ${palette.secondary}45, ${palette.background} 65%)`,
            color: palette.text,
          }}
        >
          <ConfettiHeader
            primary={palette.primary}
            secondary={palette.secondary}
            accent={palette.accent}
          />

          <div className="px-6 my-auto">
            <div
              className="w-full rounded-3xl p-6 shadow-xl border-4 space-y-4"
              style={{
                backgroundColor: palette.surface,
                borderColor: palette.secondary,
              }}
            >
              {heroPhoto ? (
                <div
                  className="w-32 h-32 mx-auto rounded-3xl p-1 border-4 shadow-md rotate-2"
                  style={{ borderColor: palette.primary }}
                >
                  <SafeInvitationImage
                    src={heroPhoto}
                    alt={data.title}
                    className="w-full h-full rounded-2xl object-cover"
                  />
                </div>
              ) : (
                <div
                  className="w-14 h-14 rounded-2xl mx-auto flex items-center justify-center rotate-3"
                  style={{ backgroundColor: palette.primary, color: "#ffffff" }}
                >
                  <PartyPopper className="w-7 h-7" />
                </div>
              )}

              <span
                className="inline-block px-3 py-1 rounded-full text-xs font-bold"
                style={{ backgroundColor: `${palette.secondary}55`, color: palette.text }}
              >
                {data.subtitle || "Pesta Ulang Tahun!"}
              </span>

              <h1
                className="text-3xl font-extrabold leading-tight"
                style={{ color: palette.primary }}
              >
                {data.title}
              </h1>

              <div
                className="rounded-2xl p-3.5 border-2 border-dashed"
                style={{
                  backgroundColor: palette.background,
                  borderColor: palette.accent,
                }}
              >
                <p className="text-[11px] font-semibold" style={{ color: palette.muted }}>
                  Undangan Spesial Untuk:
                </p>
                <p className="text-base font-extrabold mt-0.5" style={{ color: palette.primary }}>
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

          <p className="text-[11px] font-semibold" style={{ color: palette.muted }}>
            Ayo Rayakan Bersama!
          </p>
        </div>
      </InvitationFrame>
    );
  }

  return (
    <InvitationFrame backdropColor="#1e293b">
      <div
        className="w-full pb-4"
        style={{ backgroundColor: palette.background, color: palette.text }}
      >
        <LiveWishToast rsvps={rsvps} palette={palette} />
        <ConfettiHeader
          primary={palette.primary}
          secondary={palette.secondary}
          accent={palette.accent}
        />

        {/* Hero */}
        <section id="bday-home" className="px-5 pt-4 pb-8 text-center space-y-4">
          <div
            className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold"
            style={{ backgroundColor: `${palette.secondary}55`, color: palette.text }}
          >
            <PartyPopper className="w-4 h-4" style={{ color: palette.primary }} />
            <span>{data.subtitle || "Ayo Rayakan Bersama!"}</span>
          </div>

          {heroPhoto && (
            <div
              className="w-36 h-36 mx-auto rounded-3xl p-1 border-4 shadow-md"
              style={{ borderColor: palette.secondary }}
            >
              <SafeInvitationImage
                src={heroPhoto}
                alt={data.title}
                className="w-full h-full rounded-2xl object-cover"
              />
            </div>
          )}

          <h1 className="text-3xl font-extrabold tracking-tight" style={{ color: palette.primary }}>
            {data.title}
          </h1>

          <CountdownWidget
            eventDate={data.eventDate}
            startTime={data.startTime}
            palette={palette}
            variant="pill"
          />

          <SaveToCalendarButton
            title={data.title}
            eventDate={data.eventDate}
            startTime={data.startTime}
            venueName={data.venueName}
            venueAddress={data.venueAddress}
            palette={palette}
          />
        </section>

        {/* Tuan Rumah & Dress Code */}
        <section id="bday-couple" className="px-5 py-4 space-y-3 text-center">
          <div
            className="p-5 rounded-3xl border-2 space-y-1.5"
            style={{
              backgroundColor: palette.surface,
              borderColor: `${palette.secondary}88`,
            }}
          >
            <p className="text-[11px] font-bold uppercase tracking-wider" style={{ color: palette.muted }}>
              Yang Berulang Tahun
            </p>
            <h2 className="text-xl font-extrabold" style={{ color: palette.primary }}>
              {data.hosts.primaryName}
            </h2>
            {data.hosts.parentsInfo && (
              <p className="text-xs" style={{ color: palette.muted }}>
                {data.hosts.parentsInfo}
              </p>
            )}
            {data.openingQuote && (
              <p className="text-xs leading-relaxed pt-2" style={{ color: palette.text }}>
                {data.openingQuote}
              </p>
            )}
          </div>

          {(data.customFields?.dressCode || data.customFields?.themeNote) && (
            <div className="grid grid-cols-1 gap-2.5 text-left">
              {data.customFields?.dressCode && (
                <div
                  className="p-3.5 rounded-2xl border-2 flex items-center gap-3"
                  style={{
                    backgroundColor: palette.surface,
                    borderColor: `${palette.primary}35`,
                  }}
                >
                  <div
                    className="p-2 rounded-xl shrink-0"
                    style={{ backgroundColor: `${palette.primary}15`, color: palette.primary }}
                  >
                    <Shirt className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider" style={{ color: palette.muted }}>
                      Dress Code
                    </p>
                    <p className="text-xs font-bold" style={{ color: palette.text }}>
                      {data.customFields.dressCode}
                    </p>
                  </div>
                </div>
              )}

              {data.customFields?.themeNote && (
                <div
                  className="p-3.5 rounded-2xl border-2 flex items-center gap-3"
                  style={{
                    backgroundColor: palette.surface,
                    borderColor: `${palette.accent}45`,
                  }}
                >
                  <div
                    className="p-2 rounded-xl shrink-0"
                    style={{ backgroundColor: `${palette.accent}20`, color: palette.accent }}
                  >
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider" style={{ color: palette.muted }}>
                      Tema Pesta
                    </p>
                    <p className="text-xs font-bold" style={{ color: palette.text }}>
                      {data.customFields.themeNote}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </section>

        {/* Acara & Rundown */}
        <section id="bday-event" className="px-5 py-6 text-center space-y-4">
          <SplitCalendarCard eventDate={data.eventDate} palette={palette} />

          <div
            className="p-5 rounded-3xl border-2 space-y-3"
            style={{
              backgroundColor: palette.surface,
              borderColor: `${palette.primary}30`,
            }}
          >
            <div className="inline-flex items-center gap-1.5 text-xs font-bold" style={{ color: palette.primary }}>
              <Clock className="w-4 h-4" />
              <span>{formatTimeRange(data.startTime, data.endTime, data.timezone)}</span>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-bold flex items-center justify-center gap-1.5" style={{ color: palette.text }}>
                <MapPin className="w-4 h-4 shrink-0" style={{ color: palette.primary }} />
                <span>{data.venueName}</span>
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

          {data.rundown.length > 0 && (
            <div className="space-y-2.5 text-left pt-2">
              <h3 className="text-base font-extrabold text-center" style={{ color: palette.primary }}>
                Jadwal Acara Seru
              </h3>
              {data.rundown.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-2xl border-2 space-y-1"
                  style={{
                    backgroundColor: palette.surface,
                    borderColor: `${palette.secondary}70`,
                  }}
                >
                  <span
                    className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-xl"
                    style={{ backgroundColor: palette.primary, color: "#ffffff" }}
                  >
                    {item.time}
                  </span>
                  <p className="text-sm font-bold" style={{ color: palette.text }}>
                    {item.title}
                  </p>
                  {item.description && (
                    <p className="text-xs" style={{ color: palette.muted }}>
                      {item.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Gallery */}
        {data.gallery.length > 0 && (
          <section
            id="bday-gallery"
            className="px-5 py-8"
            style={{ backgroundColor: `${palette.secondary}55` }}
          >
            <h3 className="text-lg font-extrabold text-center mb-4" style={{ color: palette.primary }}>
              Galeri Foto
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              {data.gallery.map((img) => (
                <figure
                  key={img.id}
                  className="rounded-2xl overflow-hidden border-2 bg-white"
                  style={{ borderColor: `${palette.primary}30` }}
                >
                  <SafeInvitationImage
                    src={img.url}
                    alt={img.caption || "Galeri Pesta"}
                    className="w-full h-36 object-cover"
                  />
                  {img.caption && (
                    <figcaption className="px-2.5 py-1.5 text-[11px] font-medium text-center truncate" style={{ color: palette.muted }}>
                      {img.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Gifts & RSVP */}
        <section id="bday-rsvp" className="px-5 py-8 space-y-8 text-center">
          {data.gifts.length > 0 && (
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2" style={{ color: palette.primary }}>
                <Gift className="w-4 h-4" />
                <h3 className="text-base font-extrabold">Titip Kado Digital</h3>
              </div>
              <div className="space-y-2.5 text-left">
                {data.gifts.map((gift) => (
                  <div
                    key={gift.id}
                    className="p-4 rounded-2xl border-2 space-y-1.5"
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
                    <div className="flex items-center justify-between gap-2 pt-1">
                      <p className="text-xs" style={{ color: palette.muted }}>
                        a.n. {gift.accountHolder}
                      </p>
                      <CopyAccountButton accountNumber={gift.accountNumber} palette={palette} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div>
            <h3 className="text-base font-extrabold mb-3" style={{ color: palette.primary }}>
              Konfirmasi Kehadiran &amp; Ucapan
            </h3>
            <RsvpSectionWidget
              palette={palette}
              rsvps={rsvps}
              defaultGuestName={guestName}
              onSubmitRsvp={onSubmitRsvp}
              roundedClass="rounded-2xl"
            />
          </div>
        </section>

        <footer className="px-5 py-7 text-center text-xs" style={{ color: palette.muted }}>
          {data.closingQuote && <p className="mb-2">{data.closingQuote}</p>}
          <p className="font-bold" style={{ color: palette.primary }}>{data.title}</p>
        </footer>

        <FloatingBottomNav
          palette={palette}
          sectionIds={{
            home: "bday-home",
            couple: "bday-couple",
            event: "bday-event",
            gallery: "bday-gallery",
            rsvp: "bday-rsvp",
          }}
        />
      </div>
    </InvitationFrame>
  );
}
