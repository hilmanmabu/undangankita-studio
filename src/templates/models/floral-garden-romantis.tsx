"use client";

import { Clock, Flower2, Gift, MailOpen, MapPin } from "lucide-react";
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

function BotanicalSprig({
  color,
  className = "",
}: {
  color: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 90 90"
      className={`w-20 h-20 pointer-events-none opacity-30 ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M8 80C22 58 42 36 74 16"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <ellipse cx="28" cy="48" rx="9" ry="4.5" transform="rotate(-35 28 48)" fill={color} />
      <ellipse cx="46" cy="34" rx="8" ry="4" transform="rotate(-25 46 34)" fill={color} />
      <ellipse cx="38" cy="60" rx="8" ry="4" transform="rotate(20 38 60)" fill={color} />
      <ellipse cx="56" cy="45" rx="7" ry="3.5" transform="rotate(25 56 45)" fill={color} />
    </svg>
  );
}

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
  const heroPhoto = data.gallery[0]?.url;

  if (!isEnvelopeOpen) {
    return (
      <InvitationFrame backdropColor="#1f2e28">
        <div
          className="min-h-[660px] flex items-center justify-center p-6 text-center relative"
          style={{
            background: `linear-gradient(160deg, ${palette.background} 0%, ${palette.secondary}45 100%)`,
            color: palette.text,
          }}
        >
          <BotanicalSprig color={palette.primary} className="absolute top-2 left-2" />
          <BotanicalSprig color={palette.accent} className="absolute bottom-2 right-2 rotate-180" />

          <div
            className="w-full rounded-[2rem] p-6 shadow-xl border relative z-10 space-y-4"
            style={{
              backgroundColor: palette.surface,
              borderColor: `${palette.accent}55`,
            }}
          >
            {heroPhoto ? (
              <div
                className="w-32 h-32 mx-auto rounded-full p-1.5 border-2 shadow-sm"
                style={{ borderColor: palette.accent }}
              >
                <SafeInvitationImage
                  src={heroPhoto}
                  alt={data.title}
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
            ) : (
              <div
                className="w-12 h-12 rounded-full mx-auto flex items-center justify-center"
                style={{ backgroundColor: `${palette.accent}25`, color: palette.primary }}
              >
                <Flower2 className="w-6 h-6" />
              </div>
            )}

            <p className="text-[11px] uppercase tracking-[0.22em]" style={{ color: palette.muted }}>
              {data.subtitle || "Garden Celebration"}
            </p>

            <h1
              className="text-3xl italic leading-snug"
              style={{ color: palette.primary, ...displayFont }}
            >
              {data.hosts.primaryName || data.title}
              {data.hosts.secondaryName ? ` & ${data.hosts.secondaryName}` : ""}
            </h1>

            <div
              className="rounded-2xl py-3 px-4"
              style={{ backgroundColor: `${palette.primary}10` }}
            >
              <p className="text-[10px] uppercase tracking-wider" style={{ color: palette.muted }}>
                Turut Mengundang
              </p>
              <p className="text-sm font-semibold mt-0.5" style={{ color: palette.primary }}>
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
      </InvitationFrame>
    );
  }

  return (
    <InvitationFrame backdropColor="#1f2e28">
      <div
        className="w-full pb-4"
        style={{ backgroundColor: palette.background, color: palette.text }}
      >
        <LiveWishToast rsvps={rsvps} palette={palette} />

        {/* Hero */}
        <section id="floral-home" className="px-5 pt-8 pb-10 text-center space-y-4">
          <div
            className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px]"
            style={{ backgroundColor: `${palette.accent}22`, color: palette.primary }}
          >
            <Flower2 className="w-3.5 h-3.5" />
            <span>{data.subtitle || "Floral & Garden"}</span>
          </div>

          {heroPhoto && (
            <div
              className="w-40 h-40 mx-auto rounded-full p-1.5 border-2 shadow-md"
              style={{ borderColor: palette.accent }}
            >
              <SafeInvitationImage
                src={heroPhoto}
                alt={data.title}
                className="w-full h-full rounded-full object-cover"
              />
            </div>
          )}

          <h1
            className="text-3xl italic leading-tight"
            style={{ color: palette.primary, ...displayFont }}
          >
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

          {data.openingQuote && (
            <p
              className="text-xs italic leading-relaxed px-5 py-4 rounded-3xl"
              style={{ backgroundColor: palette.surface, color: palette.muted }}
            >
              {data.openingQuote}
            </p>
          )}
        </section>

        {/* Mempelai */}
        <section id="floral-couple" className="px-5 py-6 text-center">
          <div
            className="p-6 rounded-[2rem] border shadow-sm space-y-2.5"
            style={{
              backgroundColor: palette.surface,
              borderColor: `${palette.accent}40`,
            }}
          >
            <h2 className="text-2xl italic" style={{ color: palette.primary, ...displayFont }}>
              {data.hosts.primaryName}
            </h2>
            {data.hosts.secondaryName && (
              <>
                <p className="text-xs italic" style={{ color: palette.accent }}>
                  dengan
                </p>
                <h2 className="text-2xl italic" style={{ color: palette.primary, ...displayFont }}>
                  {data.hosts.secondaryName}
                </h2>
              </>
            )}
            {data.hosts.parentsInfo && (
              <p className="text-xs leading-relaxed pt-1" style={{ color: palette.muted }}>
                {data.hosts.parentsInfo}
              </p>
            )}
          </div>
        </section>

        {/* Acara & Rundown */}
        <section id="floral-event" className="px-5 py-8 text-center space-y-5">
          <SplitCalendarCard eventDate={data.eventDate} palette={palette} />

          <div
            className="p-5 rounded-[2rem] border space-y-3"
            style={{
              backgroundColor: palette.surface,
              borderColor: `${palette.primary}25`,
            }}
          >
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold" style={{ color: palette.primary }}>
              <Clock className="w-3.5 h-3.5" />
              <span>{formatTimeRange(data.startTime, data.endTime, data.timezone)}</span>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-semibold flex items-center justify-center gap-1.5" style={{ color: palette.text }}>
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
              <h3 className="text-lg italic text-center" style={{ color: palette.primary, ...displayFont }}>
                Rangkaian Acara
              </h3>
              {data.rundown.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-2xl border space-y-1"
                  style={{
                    backgroundColor: palette.surface,
                    borderColor: `${palette.accent}35`,
                  }}
                >
                  <span
                    className="inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full"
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

        {/* Gallery */}
        {data.gallery.length > 0 && (
          <section
            id="floral-gallery"
            className="px-5 py-9 text-white"
            style={{ backgroundColor: palette.primary }}
          >
            <h3 className="text-xl italic text-center mb-4" style={displayFont}>
              Galeri Kenangan
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              {data.gallery.map((img) => (
                <figure
                  key={img.id}
                  className="rounded-2xl overflow-hidden bg-white/10 border border-white/20"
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

        {/* Gifts & RSVP */}
        <section id="floral-rsvp" className="px-5 py-9 space-y-8 text-center">
          {data.gifts.length > 0 && (
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2" style={{ color: palette.primary }}>
                <Gift className="w-4 h-4" />
                <h3 className="text-lg italic" style={displayFont}>
                  Kirim Tanda Kasih
                </h3>
              </div>
              <div className="space-y-2.5 text-left">
                {data.gifts.map((gift) => (
                  <div
                    key={gift.id}
                    className="p-4 rounded-2xl border space-y-1.5"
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
            <h3 className="text-lg italic mb-4" style={{ color: palette.primary, ...displayFont }}>
              Konfirmasi Kehadiran &amp; Ucapan
            </h3>
            <RsvpSectionWidget
              palette={palette}
              rsvps={rsvps}
              defaultGuestName={guestName}
              onSubmitRsvp={onSubmitRsvp}
              roundedClass="rounded-3xl"
            />
          </div>
        </section>

        <footer className="px-5 py-8 text-center text-xs" style={{ color: palette.muted }}>
          {data.closingQuote && <p className="mb-2 leading-relaxed">{data.closingQuote}</p>}
          <p className="font-semibold" style={{ color: palette.primary }}>{data.title}</p>
        </footer>

        <FloatingBottomNav
          palette={palette}
          sectionIds={{
            home: "floral-home",
            couple: "floral-couple",
            event: "floral-event",
            gallery: "floral-gallery",
            rsvp: "floral-rsvp",
          }}
        />
      </div>
    </InvitationFrame>
  );
}
