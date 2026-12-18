"use client";

import { Clock, Gift, MailOpen, MapPin, Sparkles } from "lucide-react";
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

function JavaneseCornerOrnament({
  color,
  className = "",
}: {
  color: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 80 80"
      className={`w-16 h-16 pointer-events-none opacity-35 ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 76V26C4 13.85 13.85 4 26 4H76"
        stroke={color}
        strokeWidth="1.5"
      />
      <path
        d="M12 76V30C12 20.06 20.06 12 30 12H76"
        stroke={color}
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      <circle cx="24" cy="24" r="4" stroke={color} strokeWidth="1.2" />
    </svg>
  );
}

function JavaneseDivider({ color }: { color: string }) {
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
  const heroPhoto = data.gallery[0]?.url;

  if (!isEnvelopeOpen) {
    return (
      <InvitationFrame backdropColor="#261910">
        <div
          className="min-h-[660px] flex flex-col items-center justify-center p-6 text-center relative"
          style={{
            backgroundColor: palette.background,
            color: palette.text,
            ...serifStyle,
          }}
        >
          <JavaneseCornerOrnament color={palette.accent} className="absolute top-3 left-3" />
          <JavaneseCornerOrnament color={palette.accent} className="absolute top-3 right-3 rotate-90" />
          <JavaneseCornerOrnament color={palette.accent} className="absolute bottom-3 left-3 -rotate-90" />
          <JavaneseCornerOrnament color={palette.accent} className="absolute bottom-3 right-3 rotate-180" />

          <div
            className="w-full border p-6 rounded-2xl shadow-lg relative z-10 space-y-4"
            style={{
              backgroundColor: palette.surface,
              borderColor: `${palette.accent}70`,
            }}
          >
            <p
              className="text-[11px] uppercase tracking-[0.26em]"
              style={{ color: palette.accent }}
            >
              {data.customFields?.adatGreeting || "Sugeng Rawuh"}
            </p>

            {heroPhoto && (
              <div
                className="w-32 h-32 mx-auto rounded-full p-1 border-2 shadow-md"
                style={{ borderColor: palette.accent }}
              >
                <SafeInvitationImage
                  src={heroPhoto}
                  alt={data.title}
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
            )}

            <JavaneseDivider color={palette.accent} />

            <p className="text-[11px] uppercase tracking-[0.18em]" style={{ color: palette.muted }}>
              {data.subtitle || "Undangan Pernikahan"}
            </p>

            <div>
              <h1
                className="text-2xl font-bold leading-snug"
                style={{ color: palette.primary }}
              >
                {data.hosts.primaryName || data.title}
              </h1>
              {data.hosts.secondaryName && (
                <>
                  <p className="text-base italic my-0.5" style={{ color: palette.accent }}>
                    &amp;
                  </p>
                  <h2
                    className="text-2xl font-bold leading-snug"
                    style={{ color: palette.primary }}
                  >
                    {data.hosts.secondaryName}
                  </h2>
                </>
              )}
            </div>

            <div
              className="py-3 px-4 rounded-xl border"
              style={{
                backgroundColor: palette.background,
                borderColor: `${palette.accent}44`,
              }}
            >
              <p className="text-[10px] uppercase tracking-wider mb-0.5" style={{ color: palette.muted }}>
                Kepada Yth. Bapak/Ibu/Saudara/i
              </p>
              <p className="text-sm font-bold" style={{ color: palette.primary }}>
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
              <span>Buka Sampul</span>
            </button>
          </div>
        </div>
      </InvitationFrame>
    );
  }

  return (
    <InvitationFrame backdropColor="#261910">
      <div
        className="w-full pb-4 relative"
        style={{
          backgroundColor: palette.background,
          color: palette.text,
          ...serifStyle,
        }}
      >
        <LiveWishToast rsvps={rsvps} palette={palette} />

        {/* Hero */}
        <section id="jawa-home" className="px-5 pt-8 pb-10 text-center space-y-5">
          <p
            className="text-[11px] uppercase tracking-[0.26em]"
            style={{ color: palette.accent }}
          >
            {data.customFields?.adatGreeting || "Mangayu Bagyo"}
          </p>

          {heroPhoto && (
            <div
              className="w-44 h-44 mx-auto rounded-full p-1.5 border-2 shadow-lg"
              style={{ borderColor: palette.accent }}
            >
              <SafeInvitationImage
                src={heroPhoto}
                alt={data.title}
                className="w-full h-full rounded-full object-cover"
              />
            </div>
          )}

          <div>
            <h1 className="text-3xl font-bold leading-tight" style={{ color: palette.primary }}>
              {data.title}
            </h1>
            <p className="text-xs mt-1.5" style={{ color: palette.muted }}>
              {data.subtitle}
            </p>
          </div>

          <JavaneseDivider color={palette.accent} />

          <CountdownWidget
            eventDate={data.eventDate}
            startTime={data.startTime}
            palette={palette}
          />

          <SaveToCalendarButton
            title={data.title}
            eventDate={data.eventDate}
            startTime={data.startTime}
            venueName={data.venueName}
            venueAddress={data.venueAddress}
            palette={palette}
          />

          {data.openingQuote && (
            <blockquote
              className="text-xs italic leading-relaxed px-4 py-3.5 rounded-xl border"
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

        {/* Mempelai */}
        <section
          id="jawa-couple"
          className="px-5 py-9 border-y text-center space-y-3"
          style={{
            backgroundColor: palette.surface,
            borderColor: `${palette.accent}30`,
          }}
        >
          <p className="text-[11px] uppercase tracking-[0.2em]" style={{ color: palette.accent }}>
            Mempelai / Tuan Rumah
          </p>
          <h2 className="text-2xl font-bold" style={{ color: palette.primary }}>
            {data.hosts.primaryName}
          </h2>
          {data.hosts.secondaryName && (
            <>
              <p className="text-base italic" style={{ color: palette.accent }}>
                &amp;
              </p>
              <h2 className="text-2xl font-bold" style={{ color: palette.primary }}>
                {data.hosts.secondaryName}
              </h2>
            </>
          )}
          {data.hosts.parentsInfo && (
            <p className="text-xs leading-relaxed pt-1" style={{ color: palette.muted }}>
              {data.hosts.parentsInfo}
            </p>
          )}
        </section>

        {/* Detail Acara & Rundown */}
        <section id="jawa-event" className="px-5 py-10 space-y-5 text-center">
          <p className="text-[11px] uppercase tracking-[0.22em]" style={{ color: palette.accent }}>
            Save The Date
          </p>

          <SplitCalendarCard eventDate={data.eventDate} palette={palette} />

          <div
            className="p-5 rounded-2xl border space-y-3.5"
            style={{
              backgroundColor: palette.surface,
              borderColor: `${palette.accent}45`,
            }}
          >
            <div className="flex items-center justify-center gap-2 text-xs font-semibold" style={{ color: palette.primary }}>
              <Clock className="w-4 h-4" />
              <span>{formatTimeRange(data.startTime, data.endTime, data.timezone)}</span>
            </div>

            <div className="pt-2 border-t" style={{ borderColor: `${palette.accent}25` }}>
              <div className="flex items-center justify-center gap-1.5 font-bold text-sm mb-1" style={{ color: palette.primary }}>
                <MapPin className="w-4 h-4 shrink-0" />
                <span>{data.venueName || "Lokasi Acara"}</span>
              </div>
              <p className="text-xs leading-relaxed mb-3.5" style={{ color: palette.muted }}>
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
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px]"
                style={{
                  backgroundColor: `${palette.accent}18`,
                  color: palette.primary,
                }}
              >
                <Sparkles className="w-3 h-3" />
                <span>Busana: {data.customFields.dressCode}</span>
              </div>
            )}
          </div>

          {data.rundown.length > 0 && (
            <div className="space-y-2.5 text-left pt-2">
              <h3 className="text-sm font-bold text-center" style={{ color: palette.primary }}>
                Susunan Acara
              </h3>
              {data.rundown.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-xl border space-y-1"
                  style={{
                    backgroundColor: palette.surface,
                    borderColor: `${palette.accent}35`,
                  }}
                >
                  <span
                    className="inline-block text-[11px] font-bold px-2 py-0.5 rounded"
                    style={{
                      backgroundColor: `${palette.primary}15`,
                      color: palette.primary,
                    }}
                  >
                    {item.time}
                  </span>
                  <p className="text-sm font-semibold" style={{ color: palette.text }}>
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

        {/* Band Galeri Berwarna */}
        {data.gallery.length > 0 && (
          <section
            id="jawa-gallery"
            className="px-5 py-10 text-white"
            style={{ backgroundColor: palette.primary }}
          >
            <h3 className="text-lg font-bold text-center mb-5">Galeri Momen</h3>
            <div className="grid grid-cols-2 gap-2.5">
              {data.gallery.map((img) => (
                <figure
                  key={img.id}
                  className="rounded-xl overflow-hidden bg-white/10 border border-white/20"
                >
                  <SafeInvitationImage
                    src={img.url}
                    alt={img.caption || "Galeri"}
                    className="w-full h-36 object-cover"
                  />
                  {img.caption && (
                    <figcaption className="px-2.5 py-1.5 text-[11px] text-center text-white/90 truncate">
                      {img.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Amplop & RSVP */}
        <section id="jawa-rsvp" className="px-5 py-10 space-y-8 text-center">
          {data.gifts.length > 0 && (
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2" style={{ color: palette.primary }}>
                <Gift className="w-4 h-4" />
                <h3 className="text-base font-bold">Titip Hadiah / Amplop Digital</h3>
              </div>
              <div className="space-y-2.5 text-left">
                {data.gifts.map((gift) => (
                  <div
                    key={gift.id}
                    className="p-4 rounded-xl border space-y-1.5"
                    style={{
                      backgroundColor: palette.surface,
                      borderColor: `${palette.accent}40`,
                    }}
                  >
                    <p className="text-[11px] font-bold uppercase tracking-wider" style={{ color: palette.accent }}>
                      {gift.bankName}
                    </p>
                    <p className="text-base font-bold tracking-wide" style={{ color: palette.primary }}>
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
            <h3 className="text-base font-bold mb-1" style={{ color: palette.primary }}>
              Konfirmasi Kehadiran &amp; Doa
            </h3>
            <p className="text-xs mb-4" style={{ color: palette.muted }}>
              Mohon kesediaan untuk mengisi konfirmasi kehadiran
            </p>
            <RsvpSectionWidget
              palette={palette}
              rsvps={rsvps}
              defaultGuestName={guestName}
              onSubmitRsvp={onSubmitRsvp}
            />
          </div>
        </section>

        {/* Penutup */}
        <footer
          className="px-5 py-8 text-center border-t space-y-3"
          style={{
            backgroundColor: palette.surface,
            borderColor: `${palette.accent}30`,
          }}
        >
          {data.closingQuote && (
            <p className="text-xs leading-relaxed" style={{ color: palette.muted }}>
              {data.closingQuote}
            </p>
          )}
          <JavaneseDivider color={palette.accent} />
          <p className="text-xs font-semibold" style={{ color: palette.primary }}>
            {data.title}
          </p>
        </footer>

        <FloatingBottomNav
          palette={palette}
          sectionIds={{
            home: "jawa-home",
            couple: "jawa-couple",
            event: "jawa-event",
            gallery: "jawa-gallery",
            rsvp: "jawa-rsvp",
          }}
        />
      </div>
    </InvitationFrame>
  );
}
