"use client";

import type { InvitationData, RsvpEntry } from "@/types/invitation";
import type { RsvpSubmissionInput } from "@/templates/types";
import { getTemplateById } from "@/templates/registry";

interface TemplateRendererProps {
  data: InvitationData;
  guestName?: string;
  isEnvelopeOpen: boolean;
  onOpenEnvelope: () => void;
  rsvps: RsvpEntry[];
  onSubmitRsvp?: (entry: RsvpSubmissionInput) => Promise<void>;
  previewMode?: "mobile" | "desktop";
}

export function TemplateRenderer({
  data,
  guestName,
  isEnvelopeOpen,
  onOpenEnvelope,
  rsvps,
  onSubmitRsvp,
  previewMode = "mobile",
}: TemplateRendererProps) {
  const templateMeta = getTemplateById(data.templateId);
  const Component = templateMeta.component;

  const mergedPalette = {
    ...templateMeta.defaultPalette,
    ...(data.paletteOverride ?? {}),
  };

  return (
    <Component
      data={data}
      palette={mergedPalette}
      guestName={guestName}
      isEnvelopeOpen={isEnvelopeOpen}
      onOpenEnvelope={onOpenEnvelope}
      rsvps={rsvps}
      onSubmitRsvp={onSubmitRsvp}
      previewMode={previewMode}
    />
  );
}
