"use client";

import { useState } from "react";
import type { InvitationData, RsvpEntry } from "@/types/invitation";
import type { RsvpSubmissionInput } from "@/templates/types";
import { TemplateRenderer } from "@/components/TemplateRenderer";

interface PublicInvitationClientProps {
  invitation: InvitationData;
  initialRsvps: RsvpEntry[];
  guestName?: string;
}

export function PublicInvitationClient({
  invitation,
  initialRsvps,
  guestName,
}: PublicInvitationClientProps) {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [rsvps, setRsvps] = useState<RsvpEntry[]>(initialRsvps);

  const handleSubmitRsvp = async (entry: RsvpSubmissionInput) => {
    const res = await fetch(`/api/invitations/${invitation.id}/rsvps`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(entry),
    });

    const json = await res.json();
    if (!res.ok) {
      throw new Error(json.error || "Gagal menyimpan RSVP.");
    }

    setRsvps((prev) => [json.rsvp as RsvpEntry, ...prev]);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center">
      <div className="w-full max-w-4xl bg-white shadow-xl min-h-screen">
        {invitation.status === "draft" && (
          <div className="bg-amber-50 border-b border-amber-200 px-4 py-2 text-center text-xs font-medium text-amber-800">
            Mode Pratinjau Draf — Undangan ini belum dipublikasikan ke umum.
          </div>
        )}
        <TemplateRenderer
          data={invitation}
          guestName={guestName}
          isEnvelopeOpen={isEnvelopeOpen}
          onOpenEnvelope={() => setIsEnvelopeOpen(true)}
          rsvps={rsvps}
          onSubmitRsvp={handleSubmitRsvp}
          previewMode="desktop"
        />
      </div>
    </div>
  );
}
