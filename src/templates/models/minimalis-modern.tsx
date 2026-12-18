"use client";

import { Clock, Gift, MailOpen, MapPin } from "lucide-react";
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

export default function MinimalisModernTemplate({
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
      <InvitationFrame backdropColor="#111113">
        <div
          className="min-h-[660px] flex flex-col justify-between p-7 relative overflow-hidden text-white"
          style={{ backgroundColor: "#1f1f23" }}
        >
          {heroPhoto && (
            <>
              <SafeInvitationImage
                src={heroPhoto}
                alt={data.title}
                className="absolute inset-0 w-full h-full object-cover opacity-45"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/35" />
            </>
          )}

          <div className="relative z-10 flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-white/75">
            <span>{data.subtitle || "The Invitation"}</span>
            <span>{data.eventDate}</span>
          </div>

          <div className="relative z-10 my-auto py-8 space-y-5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-white/75">
              Save The Date
            </p>
            <h1 className="text-4xl font-semibold tracking-tight leading-[1.1]">
              {data.hosts.primaryName || data.title}
              {data.hosts.secondaryName ? ` & ${data.hosts.secondaryName}` : ""}
            </h1>

            <div className="border-l-2 border-white/60 pl-3.5 py-0.5">
              <p className="text-[10px] uppercase tracking-wider text-white/70">
                Kepada Yth.
              </p>
              <p className="text-sm font-semibold text-white">
                {guestName || "Tamu Undangan"}
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenEnvelope}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white shadow-lg transition-transform active:scale-95 cursor-pointer"
              style={{ backgroundColor: palette.accent || "#52525B" }}
            >
              <MailOpen className="w-4 h-4" />
              <span>Buka Undangan</span>
            </button>
          </div>

          <p className="relative z-10 text-[10px] uppercase tracking-widest text-white/60">
            {data.venueName}
          </p>
        </div>
      </InvitationFrame>
    );
  }

  return (
    <InvitationFrame backdropColor="#111113">
      <div
        className="w-full pb-4"
        style={{ backgroundColor: palette.background, color: palette.text }}
      >
        <LiveWishToast rsvps={rsvps} palette={palette} />

        {/* Full-bleed Hero with Glass Countdown */}
        <section
          id="mod-home"
          className="relative px-6 py-12 text-center text-white overflow-hidden"
          style={{ backgroundColor: "#1f1f23" }}
        >
          {heroPhoto && (
            <>
              <SafeInvitationImage
                src={heroPhoto}
                alt={data.title}
                className="absolute inset-0 w-full h-full object-cover opacity-40"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/55 to-black/80" />
            </>
          )}
          <div className="relative z-10 space-y-5">
            <p className="text-[10px] uppercase tracking-[0.26em] text-white/75">
              {data.subtitle || "The Invitation"}
            </p>
            <h1 className="text-3xl font-semibold tracking-tight leading-tight">
              {data.title}
            </h1>
            <CountdownWidget
              eventDate={data.eventDate}
              startTime={data.startTime}
              palette={palette}
              variant="glass"
            />
            <div className="pt-1">
              <SaveToCalendarButton
                title={data.title}
                eventDate={data.eventDate}
                startTime={data.startTime}
                venueName={data.venueName}
                venueAddress={data.venueAddress}
                palette={palette}
              />
            </div>
          </div>
        </section>

        {/* Quote & Hosts */}
        <section id="mod-couple" className="px-6 py-10 space-y-6 text-center">
          {data.openingQuote && (
            <p className="text-xs leading-relaxed italic" style={{ color: palette.muted }}>
              &ldquo;{data.openingQuote}&rdquo;
            </p>
          )}

          <div
            className="p-6 rounded-2xl border space-y-3"
            style={{
              backgroundColor: palette.surface,
              borderColor: `${palette.primary}15`,
            }}
          >
            <p className="text-[10px] uppercase tracking-[0.22em]" style={{ color: palette.muted }}>
              Yang Berbahagia
            </p>
            <h2 className="text-2xl font-semibold tracking-tight" style={{ color: palette.primary }}>
              {data.hosts.primaryName}
            </h2>
            {data.hosts.secondaryName && (
              <h2 className="text-2xl font-semibold tracking-tight" style={{ color: palette.primary }}>
                &amp; {data.hosts.secondaryName}
              </h2>
            )}
            {data.hosts.parentsInfo && (
              <p className="text-xs leading-relaxed pt-1" style={{ color: palette.muted }}>
                {data.hosts.parentsInfo}
              </p>
            )}
          </div>
        </section>

        {/* Event & Rundown */}
        <section id="mod-event" className="px-6 py-6 space-y-5">
          <p className="text-[10px] uppercase tracking-[0.22em] text-center" style={{ color: palette.muted }}>
            Save The Date
          </p>

          <SplitCalendarCard eventDate={data.eventDate} palette={palette} />

          <div
            className="p-5 rounded-2xl border space-y-3 text-center"
            style={{
              backgroundColor: palette.surface,
              borderColor: `${palette.primary}15`,
            }}
          >
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold" style={{ color: palette.primary }}>
              <Clock className="w-3.5 h-3.5" />
              <span>{formatTimeRange(data.startTime, data.endTime, data.timezone)}</span>
            </div>
            <div>
              <p className="text-sm font-semibold flex items-center justify-center gap-1.5" style={{ color: palette.primary }}>
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span>{data.venueName}</span>
              </p>
              <p className="text-xs leading-relaxed mt-1" style={{ color: palette.muted }}>
                {data.venueAddress}
              </p>
            </div>
            <MapsDirectionButton
              mapsUrl={data.mapsUrl}
              venueName={data.venueName}
              venueAddress={data.venueAddress}
              palette={palette}
            />
            {data.customFields?.dressCode && (
              <p className="text-[11px] pt-1" style={{ color: palette.muted }}>
                Dress Code: <strong style={{ color: palette.primary }}>{data.customFields.dressCode}</strong>
              </p>
            )}
          </div>

          {data.rundown.length > 0 && (
            <div className="pt-2">
              <p className="text-[10px] uppercase tracking-[0.22em] mb-3" style={{ color: palette.muted }}>
                Susunan Acara
              </p>
              <div className="divide-y border-y" style={{ borderColor: `${palette.primary}15` }}>
                {data.rundown.map((item) => (
                  <div key={item.id} className="py-3 space-y-0.5">
                    <span className="text-[11px] font-mono" style={{ color: palette.accent }}>
                      {item.time}
                    </span>
                    <p className="text-sm font-medium" style={{ color: palette.primary }}>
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
            </div>
          )}
        </section>

        {/* Gallery */}
        {data.gallery.length > 0 && (
          <section id="mod-gallery" className="px-6 py-8 space-y-3">
            <p className="text-[10px] uppercase tracking-[0.22em] text-center" style={{ color: palette.muted }}>
              Galeri
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {data.gallery.map((img) => (
                <figure key={img.id} className="space-y-1">
                  <SafeInvitationImage
                    src={img.url}
                    alt={img.caption || "Galeri"}
                    className="w-full h-36 object-cover rounded-xl"
                  />
                  {img.caption && (
                    <figcaption className="text-[11px] truncate" style={{ color: palette.muted }}>
                      {img.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Gifts & RSVP */}
        <section id="mod-rsvp" className="px-6 py-8 space-y-8">
          {data.gifts.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-center gap-1.5">
                <Gift className="w-4 h-4" style={{ color: palette.primary }} />
                <p className="text-[10px] uppercase tracking-[0.22em]" style={{ color: palette.muted }}>
                  Titip Hadiah
                </p>
              </div>
              <div className="space-y-2.5">
                {data.gifts.map((gift) => (
                  <div
                    key={gift.id}
                    className="p-4 rounded-xl border space-y-1"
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
                    <div className="flex items-center justify-between gap-2 pt-1">
                      <p className="text-xs" style={{ color: palette.muted }}>
                        {gift.accountHolder}
                      </p>
                      <CopyAccountButton accountNumber={gift.accountNumber} palette={palette} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-center mb-4" style={{ color: palette.muted }}>
              RSVP &amp; Ucapan
            </p>
            <RsvpSectionWidget
              palette={palette}
              rsvps={rsvps}
              defaultGuestName={guestName}
              onSubmitRsvp={onSubmitRsvp}
              roundedClass="rounded-xl"
            />
          </div>
        </section>

        <footer className="px-6 py-8 border-t text-center text-xs" style={{ borderColor: `${palette.primary}15`, color: palette.muted }}>
          {data.closingQuote && <p className="mb-2 leading-relaxed">{data.closingQuote}</p>}
          <p className="font-semibold" style={{ color: palette.primary }}>{data.title}</p>
        </footer>

        <FloatingBottomNav
          palette={palette}
          sectionIds={{
            home: "mod-home",
            couple: "mod-couple",
            event: "mod-event",
            gallery: "mod-gallery",
            rsvp: "mod-rsvp",
          }}
        />
      </div>
    </InvitationFrame>
  );
}
