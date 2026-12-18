"use client";

import { ArrowUpRight, Calendar, Clock, Gift, MailOpen, MapPin } from "lucide-react";
import type { TemplateProps } from "@/templates/types";
import { formatIndonesianDate, formatTimeRange } from "@/lib/format";
import {
  CopyAccountButton,
  CountdownWidget,
  MapsDirectionButton,
  RsvpSectionWidget,
  SafeInvitationImage,
} from "@/templates/shared/TemplatePrimitives";

export default function MinimalisModernTemplate({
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
        className="min-h-[620px] flex flex-col justify-between p-6 sm:p-12"
        style={{
          backgroundColor: palette.background,
          color: palette.text,
        }}
      >
        <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.22em]" style={{ color: palette.muted }}>
          <span>{data.subtitle || "Undangan Digital"}</span>
          <span>{data.eventDate}</span>
        </div>

        <div className="my-auto py-10 max-w-md">
          <p className="text-xs uppercase tracking-[0.2em] mb-3" style={{ color: palette.accent }}>
            Save The Date
          </p>
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.1] mb-4" style={{ color: palette.primary }}>
            {data.hosts.primaryName || data.title}
            {data.hosts.secondaryName ? ` & ${data.hosts.secondaryName}` : ""}
          </h1>
          <p className="text-sm leading-relaxed mb-8" style={{ color: palette.muted }}>
            {formatIndonesianDate(data.eventDate)} • {data.venueName}
          </p>

          <div
            className="border-l-2 pl-4 py-1 mb-8"
            style={{ borderColor: palette.primary }}
          >
            <p className="text-[11px] uppercase tracking-wider" style={{ color: palette.muted }}>
              Dipersembahkan Untuk
            </p>
            <p className="text-base font-medium mt-0.5" style={{ color: palette.primary }}>
              {guestName || "Tamu Undangan"}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenEnvelope}
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-sm font-medium text-white transition-opacity hover:opacity-90 cursor-pointer"
            style={{ backgroundColor: palette.primary }}
          >
            <MailOpen className="w-4 h-4" />
            <span>Buka Undangan</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        <div className="text-[11px] tracking-wider uppercase" style={{ color: palette.muted }}>
          UndanganKita Studio • Edisi Minimalis
        </div>
      </div>
    );
  }

  return (
    <div
      className="w-full overflow-x-hidden"
      style={{ backgroundColor: palette.background, color: palette.text }}
    >
      {/* Editorial Header */}
      <section className="px-6 py-14 sm:py-20 max-w-2xl mx-auto border-b" style={{ borderColor: `${palette.primary}15` }}>
        <p className="text-[11px] uppercase tracking-[0.25em] mb-4" style={{ color: palette.muted }}>
          {data.subtitle || "The Invitation"}
        </p>
        <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-tight mb-4" style={{ color: palette.primary }}>
          {data.title}
        </h1>
        {guestName && (
          <p className="text-xs sm:text-sm mb-6" style={{ color: palette.muted }}>
            Kepada Yth. <strong style={{ color: palette.primary }}>{guestName}</strong>
          </p>
        )}
        {data.openingQuote && (
          <p className="text-sm sm:text-base leading-relaxed max-w-xl" style={{ color: palette.muted }}>
            {data.openingQuote}
          </p>
        )}
      </section>

      {/* Hosts */}
      <section className="px-6 py-12 max-w-2xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] mb-2" style={{ color: palette.muted }}>
              Tuan Rumah / Mempelai
            </p>
            <h2 className="text-2xl font-semibold tracking-tight" style={{ color: palette.primary }}>
              {data.hosts.primaryName}
            </h2>
            {data.hosts.secondaryName && (
              <h2 className="text-2xl font-semibold tracking-tight mt-1" style={{ color: palette.primary }}>
                &amp; {data.hosts.secondaryName}
              </h2>
            )}
          </div>
          {data.hosts.parentsInfo && (
            <p className="text-xs sm:text-sm leading-relaxed" style={{ color: palette.muted }}>
              {data.hosts.parentsInfo}
            </p>
          )}
        </div>
      </section>

      {/* Countdown & Event */}
      <section className="px-6 py-10 max-w-2xl mx-auto space-y-8">
        <CountdownWidget
          eventDate={data.eventDate}
          startTime={data.startTime}
          palette={palette}
          variant="minimal"
        />

        <div
          className="p-6 sm:p-8 rounded-2xl border space-y-5"
          style={{
            backgroundColor: palette.surface,
            borderColor: `${palette.primary}18`,
          }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs uppercase tracking-wider" style={{ color: palette.muted }}>
                <Calendar className="w-3.5 h-3.5" />
                <span>Tanggal</span>
              </div>
              <p className="text-sm font-semibold" style={{ color: palette.primary }}>
                {formatIndonesianDate(data.eventDate)}
              </p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs uppercase tracking-wider" style={{ color: palette.muted }}>
                <Clock className="w-3.5 h-3.5" />
                <span>Waktu</span>
              </div>
              <p className="text-sm font-semibold" style={{ color: palette.primary }}>
                {formatTimeRange(data.startTime, data.endTime, data.timezone)}
              </p>
            </div>
          </div>

          <div className="pt-4 border-t space-y-3" style={{ borderColor: `${palette.primary}12` }}>
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0" style={{ color: palette.primary }} />
              <div>
                <p className="text-sm font-semibold" style={{ color: palette.primary }}>
                  {data.venueName}
                </p>
                <p className="text-xs leading-relaxed mt-0.5" style={{ color: palette.muted }}>
                  {data.venueAddress}
                </p>
              </div>
            </div>
            <MapsDirectionButton
              mapsUrl={data.mapsUrl}
              venueName={data.venueName}
              venueAddress={data.venueAddress}
              palette={palette}
            />
          </div>

          {data.customFields?.dressCode && (
            <p className="text-xs pt-2" style={{ color: palette.muted }}>
              Dress Code: <strong style={{ color: palette.primary }}>{data.customFields.dressCode}</strong>
            </p>
          )}
        </div>
      </section>

      {/* Rundown */}
      {data.rundown.length > 0 && (
        <section className="px-6 py-10 max-w-2xl mx-auto">
          <p className="text-[11px] uppercase tracking-[0.2em] mb-5" style={{ color: palette.muted }}>
            Susunan Acara
          </p>
          <div className="divide-y border-y" style={{ borderColor: `${palette.primary}15` }}>
            {data.rundown.map((item) => (
              <div key={item.id} className="py-4 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6">
                <span className="text-xs font-mono shrink-0 w-28" style={{ color: palette.accent }}>
                  {item.time}
                </span>
                <div>
                  <p className="text-sm font-medium" style={{ color: palette.primary }}>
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
        <section className="px-6 py-10 max-w-2xl mx-auto">
          <p className="text-[11px] uppercase tracking-[0.2em] mb-5" style={{ color: palette.muted }}>
            Galeri
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {data.gallery.map((img) => (
              <figure key={img.id} className="space-y-2">
                <SafeInvitationImage
                  src={img.url}
                  alt={img.caption || "Galeri"}
                  className="w-full h-52 object-cover rounded-lg"
                />
                {img.caption && (
                  <figcaption className="text-xs" style={{ color: palette.muted }}>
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
        <section className="px-6 py-10 max-w-2xl mx-auto">
          <div className="flex items-center gap-2 mb-4">
            <Gift className="w-4 h-4" style={{ color: palette.primary }} />
            <p className="text-[11px] uppercase tracking-[0.2em]" style={{ color: palette.muted }}>
              Amplop Digital
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {data.gifts.map((gift) => (
              <div
                key={gift.id}
                className="p-4 rounded-xl border space-y-2"
                style={{
                  backgroundColor: palette.surface,
                  borderColor: `${palette.primary}15`,
                }}
              >
                <p className="text-xs font-medium" style={{ color: palette.muted }}>
                  {gift.bankName}
                </p>
                <p className="text-base font-mono font-semibold" style={{ color: palette.primary }}>
                  {gift.accountNumber}
                </p>
                <p className="text-xs" style={{ color: palette.muted }}>
                  {gift.accountHolder}
                </p>
                <CopyAccountButton accountNumber={gift.accountNumber} palette={palette} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* RSVP */}
      <section className="px-6 py-12 max-w-2xl mx-auto">
        <p className="text-[11px] uppercase tracking-[0.2em] mb-4" style={{ color: palette.muted }}>
          RSVP &amp; Ucapan
        </p>
        <RsvpSectionWidget
          palette={palette}
          rsvps={rsvps}
          defaultGuestName={guestName}
          onSubmitRsvp={onSubmitRsvp}
          roundedClass="rounded-xl"
        />
      </section>

      <footer className="px-6 py-10 max-w-2xl mx-auto border-t text-xs" style={{ borderColor: `${palette.primary}15`, color: palette.muted }}>
        {data.closingQuote && <p className="mb-3 leading-relaxed">{data.closingQuote}</p>}
        <p className="font-medium" style={{ color: palette.primary }}>{data.title}</p>
      </footer>
    </div>
  );
}
