"use client";

import { Calendar, Clock, Gift, MailOpen, MapPin, Sparkles } from "lucide-react";
import type { TemplateProps } from "@/templates/types";
import { formatIndonesianDate, formatTimeRange } from "@/lib/format";
import {
  CopyAccountButton,
  CountdownWidget,
  MapsDirectionButton,
  RsvpSectionWidget,
  SafeInvitationImage,
} from "@/templates/shared/TemplatePrimitives";

function JavaneseOrnament({ color }: { color: string }) {
  return (
    <svg
      viewBox="0 0 180 28"
      className="w-36 h-7 mx-auto opacity-80"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M10 14H66M114 14H170"
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M90 3L99 14L90 25L81 14L90 3Z"
        stroke={color}
        strokeWidth="1.4"
        fill={`${color}22`}
      />
      <circle cx="72" cy="14" r="2.2" fill={color} />
      <circle cx="108" cy="14" r="2.2" fill={color} />
    </svg>
  );
}

export default function AdatKlasikJawaTemplate({
  data,
  palette,
  guestName,
  isEnvelopeOpen,
  onOpenEnvelope,
  rsvps,
  onSubmitRsvp,
}: TemplateProps) {
  const serifStyle = { fontFamily: "Georgia, 'Times New Roman', serif" };

  if (!isEnvelopeOpen) {
    return (
      <div
        className="min-h-[620px] flex flex-col items-center justify-center p-6 sm:p-10 text-center relative overflow-hidden"
        style={{
          backgroundColor: palette.background,
          color: palette.text,
          ...serifStyle,
        }}
      >
        <div
          className="w-full max-w-md border-2 p-6 sm:p-9 rounded-2xl shadow-lg relative"
          style={{
            backgroundColor: palette.surface,
            borderColor: `${palette.accent}88`,
          }}
        >
          <p
            className="text-[11px] uppercase tracking-[0.28em] mb-3"
            style={{ color: palette.accent }}
          >
            {data.customFields?.adatGreeting || "Sugeng Rawuh"}
          </p>
          <JavaneseOrnament color={palette.accent} />

          <p
            className="text-xs uppercase tracking-[0.2em] mt-4 mb-2"
            style={{ color: palette.muted }}
          >
            {data.subtitle || "Undangan Pernikahan"}
          </p>

          <h1
            className="text-2xl sm:text-3xl font-bold leading-snug mb-2"
            style={{ color: palette.primary }}
          >
            {data.hosts.primaryName || data.title}
          </h1>
          {data.hosts.secondaryName && (
            <>
              <p className="text-lg italic my-1" style={{ color: palette.accent }}>
                &amp;
              </p>
              <h2
                className="text-2xl sm:text-3xl font-bold leading-snug mb-4"
                style={{ color: palette.primary }}
              >
                {data.hosts.secondaryName}
              </h2>
            </>
          )}

          <p className="text-xs sm:text-sm mb-6" style={{ color: palette.muted }}>
            {formatIndonesianDate(data.eventDate)}
          </p>

          <div
            className="py-3.5 px-4 rounded-xl border mb-6"
            style={{
              backgroundColor: palette.background,
              borderColor: `${palette.accent}44`,
            }}
          >
            <p className="text-[11px] uppercase tracking-wider mb-1" style={{ color: palette.muted }}>
              Kepada Yth. Bapak/Ibu/Saudara/i
            </p>
            <p className="text-sm sm:text-base font-semibold" style={{ color: palette.primary }}>
              {guestName || "Tamu Undangan"}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenEnvelope}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white shadow-md transition-transform active:scale-95 cursor-pointer"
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
      style={{
        backgroundColor: palette.background,
        color: palette.text,
        ...serifStyle,
      }}
    >
      {/* Hero */}
      <section className="px-5 py-12 sm:py-16 text-center max-w-2xl mx-auto">
        <p
          className="text-[11px] uppercase tracking-[0.26em] mb-2"
          style={{ color: palette.accent }}
        >
          {data.customFields?.adatGreeting || "Mangayu Bagyo"}
        </p>
        <h1
          className="text-3xl sm:text-4xl font-bold leading-tight mb-2"
          style={{ color: palette.primary }}
        >
          {data.title}
        </h1>
        <p className="text-sm mb-5" style={{ color: palette.muted }}>
          {data.subtitle}
        </p>
        <JavaneseOrnament color={palette.accent} />

        {guestName && (
          <p className="text-xs mt-5" style={{ color: palette.muted }}>
            Tamu Kehormatan:{" "}
            <strong style={{ color: palette.primary }}>{guestName}</strong>
          </p>
        )}

        {data.openingQuote && (
          <blockquote
            className="mt-6 text-xs sm:text-sm italic leading-relaxed px-4 py-4 rounded-xl border"
            style={{
              backgroundColor: palette.surface,
              borderColor: `${palette.accent}35`,
              color: palette.muted,
            }}
          >
            {data.openingQuote}
          </blockquote>
        )}
      </section>

      {/* Mempelai / Tuan Rumah */}
      <section
        className="px-5 py-10 border-y"
        style={{
          backgroundColor: palette.surface,
          borderColor: `${palette.accent}30`,
        }}
      >
        <div className="max-w-xl mx-auto text-center space-y-3">
          <p
            className="text-[11px] uppercase tracking-[0.2em]"
            style={{ color: palette.accent }}
          >
            Mempelai / Tuan Rumah
          </p>
          <h2
            className="text-2xl sm:text-3xl font-bold"
            style={{ color: palette.primary }}
          >
            {data.hosts.primaryName}
          </h2>
          {data.hosts.secondaryName && (
            <>
              <p className="text-base italic" style={{ color: palette.accent }}>
                &amp;
              </p>
              <h2
                className="text-2xl sm:text-3xl font-bold"
                style={{ color: palette.primary }}
              >
                {data.hosts.secondaryName}
              </h2>
            </>
          )}
          {data.hosts.parentsInfo && (
            <p className="text-xs sm:text-sm leading-relaxed pt-2" style={{ color: palette.muted }}>
              {data.hosts.parentsInfo}
            </p>
          )}
        </div>
      </section>

      {/* Countdown & Detail Acara */}
      <section className="px-5 py-12 max-w-2xl mx-auto text-center space-y-6">
        <div>
          <p
            className="text-[11px] uppercase tracking-[0.2em] mb-2"
            style={{ color: palette.accent }}
          >
            Menuju Hari Bahagia
          </p>
          <CountdownWidget
            eventDate={data.eventDate}
            startTime={data.startTime}
            palette={palette}
          />
        </div>

        <div
          className="p-6 rounded-2xl border space-y-4 text-center"
          style={{
            backgroundColor: palette.surface,
            borderColor: `${palette.accent}45`,
          }}
        >
          <div className="flex items-center justify-center gap-2 text-sm font-semibold" style={{ color: palette.primary }}>
            <Calendar className="w-4 h-4" />
            <span>{formatIndonesianDate(data.eventDate)}</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-xs sm:text-sm" style={{ color: palette.muted }}>
            <Clock className="w-4 h-4" />
            <span>{formatTimeRange(data.startTime, data.endTime, data.timezone)}</span>
          </div>
          <div className="pt-2 border-t" style={{ borderColor: `${palette.accent}25` }}>
            <div className="flex items-center justify-center gap-1.5 font-semibold text-sm mb-1" style={{ color: palette.primary }}>
              <MapPin className="w-4 h-4 shrink-0" />
              <span>{data.venueName || "Lokasi Acara"}</span>
            </div>
            <p className="text-xs leading-relaxed mb-4" style={{ color: palette.muted }}>
              {data.venueAddress}
            </p>
            <MapsDirectionButton
              mapsUrl={data.mapsUrl}
              venueName={data.venueName}
              venueAddress={data.venueAddress}
              palette={palette}
            />
          </div>

          {data.customFields?.dressCode && (
            <div
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs"
              style={{
                backgroundColor: `${palette.accent}18`,
                color: palette.primary,
              }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Busana: {data.customFields.dressCode}</span>
            </div>
          )}
        </div>
      </section>

      {/* Rundown */}
      {data.rundown.length > 0 && (
        <section
          className="px-5 py-10 border-y"
          style={{
            backgroundColor: palette.surface,
            borderColor: `${palette.accent}25`,
          }}
        >
          <div className="max-w-xl mx-auto">
            <h3
              className="text-lg font-bold text-center mb-6"
              style={{ color: palette.primary }}
            >
              Susunan Acara
            </h3>
            <div className="space-y-3">
              {data.rundown.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4"
                  style={{
                    backgroundColor: palette.background,
                    borderColor: `${palette.accent}35`,
                  }}
                >
                  <span
                    className="text-xs font-bold px-2.5 py-1 rounded-md self-start shrink-0"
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
          </div>
        </section>
      )}

      {/* Galeri */}
      {data.gallery.length > 0 && (
        <section className="px-5 py-12 max-w-2xl mx-auto">
          <h3
            className="text-lg font-bold text-center mb-6"
            style={{ color: palette.primary }}
          >
            Galeri Momen
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {data.gallery.map((img) => (
              <figure
                key={img.id}
                className="rounded-xl overflow-hidden border"
                style={{
                  backgroundColor: palette.surface,
                  borderColor: `${palette.accent}30`,
                }}
              >
                <SafeInvitationImage
                  src={img.url}
                  alt={img.caption || "Foto galeri"}
                  className="w-full h-48 object-cover"
                />
                {img.caption && (
                  <figcaption
                    className="px-3 py-2 text-xs text-center"
                    style={{ color: palette.muted }}
                  >
                    {img.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* Amplop Digital */}
      {data.gifts.length > 0 && (
        <section
          className="px-5 py-10 border-t"
          style={{
            backgroundColor: palette.surface,
            borderColor: `${palette.accent}25`,
          }}
        >
          <div className="max-w-xl mx-auto text-center space-y-4">
            <div className="inline-flex items-center gap-2" style={{ color: palette.primary }}>
              <Gift className="w-4 h-4" />
              <h3 className="text-lg font-bold">Tanda Kasih / Amplop Digital</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
              {data.gifts.map((gift) => (
                <div
                  key={gift.id}
                  className="p-4 rounded-xl border space-y-2"
                  style={{
                    backgroundColor: palette.background,
                    borderColor: `${palette.accent}40`,
                  }}
                >
                  <p className="text-xs font-bold uppercase tracking-wider" style={{ color: palette.accent }}>
                    {gift.bankName}
                  </p>
                  <p className="text-base font-bold tracking-wide" style={{ color: palette.primary }}>
                    {gift.accountNumber}
                  </p>
                  <p className="text-xs" style={{ color: palette.muted }}>
                    a.n. {gift.accountHolder}
                  </p>
                  <CopyAccountButton
                    accountNumber={gift.accountNumber}
                    palette={palette}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* RSVP */}
      <section className="px-5 py-12 max-w-xl mx-auto text-center">
        <h3
          className="text-lg font-bold mb-2"
          style={{ color: palette.primary }}
        >
          Konfirmasi Kehadiran &amp; Doa Restu
        </h3>
        <p className="text-xs mb-6" style={{ color: palette.muted }}>
          Mohon kesediaan Bapak/Ibu/Saudara/i untuk mengisi konfirmasi kehadiran
        </p>
        <RsvpSectionWidget
          palette={palette}
          rsvps={rsvps}
          defaultGuestName={guestName}
          onSubmitRsvp={onSubmitRsvp}
        />
      </section>

      {/* Penutup */}
      <footer
        className="px-5 py-10 text-center border-t"
        style={{
          backgroundColor: palette.surface,
          borderColor: `${palette.accent}30`,
        }}
      >
        <div className="max-w-lg mx-auto space-y-4">
          {data.closingQuote && (
            <p className="text-xs sm:text-sm leading-relaxed" style={{ color: palette.muted }}>
              {data.closingQuote}
            </p>
          )}
          <JavaneseOrnament color={palette.accent} />
          <p className="text-xs font-semibold" style={{ color: palette.primary }}>
            {data.title}
          </p>
        </div>
      </footer>
    </div>
  );
}
