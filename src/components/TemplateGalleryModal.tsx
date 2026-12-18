"use client";

import { useEffect, useRef, useState } from "react";
import { Monitor, RotateCcw, Smartphone, X } from "lucide-react";
import type { TemplateMeta } from "@/templates/types";
import type { InvitationData, RsvpEntry } from "@/types/invitation";
import { TemplateRenderer } from "@/components/TemplateRenderer";

interface TemplateGalleryModalProps {
  template: TemplateMeta | null;
  onClose: () => void;
  onUseTemplate: (templateId: string) => void;
}

const DEMO_RSVPS: RsvpEntry[] = [
  {
    id: "demo-1",
    invitationId: "demo",
    guestName: "Siti Rahmawati",
    status: "hadir",
    guestCount: 2,
    message: "Selamat berbahagia! InsyaAllah kami hadir tepat waktu.",
    isVisible: true,
    createdAt: new Date().toISOString(),
  },
];

export function TemplateGalleryModal({
  template,
  onClose,
  onUseTemplate,
}: TemplateGalleryModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [device, setDevice] = useState<"mobile" | "desktop">("mobile");
  const [envelopeOpen, setEnvelopeOpen] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (template) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [template]);

  const handleClose = () => {
    setEnvelopeOpen(false);
    onClose();
  };

  // Light-dismiss fallback for browsers without closedby="any"
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) dialog.close();
    };

    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  const previewData: InvitationData | null = template
    ? {
        ...template.sampleData,
        id: "preview",
        slug: "preview",
        status: "draft",
        createdAt: "",
        updatedAt: "",
      }
    : null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="preview-modal-title"
      onClose={handleClose}
      {...({ closedby: "any" } as Record<string, string>)}
      className="m-auto w-[96vw] max-w-5xl max-h-[92vh] rounded-2xl bg-white p-0 shadow-2xl border border-slate-200 overflow-hidden"
    >
      {template && previewData && (
        <div className="flex flex-col h-[88vh] max-h-[820px]">
          <div className="px-4 sm:px-6 py-3.5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-slate-50">
            <div>
              <h1
                id="preview-modal-title"
                className="text-sm sm:text-base font-bold text-slate-900"
              >
                Pratinjau Model: {template.name}
              </h1>
              <p className="text-xs text-slate-500">{template.categoryLabel}</p>
            </div>

            <div className="flex items-center gap-2">
              <div className="inline-flex rounded-xl bg-slate-200/70 p-1">
                <button
                  type="button"
                  onClick={() => setDevice("mobile")}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium cursor-pointer ${
                    device === "mobile"
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-600"
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>HP</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDevice("desktop")}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium cursor-pointer ${
                    device === "desktop"
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-600"
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" />
                  <span>Desktop</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setEnvelopeOpen((v) => !v)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                title="Reset / Buka Amplop"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">
                  {envelopeOpen ? "Tutup Sampul" : "Buka Sampul"}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onUseTemplate(template.id)}
                className="px-3.5 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 cursor-pointer"
              >
                Pakai Model Ini
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup pratinjau"
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200/70 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto bg-slate-200/70 p-4 sm:p-6 flex justify-center">
            <div
              className={`bg-white shadow-xl overflow-y-auto transition-all duration-300 ${
                device === "mobile"
                  ? "w-full max-w-[390px] rounded-[2rem] border-[6px] border-slate-800 min-h-[640px]"
                  : "w-full max-w-4xl rounded-xl border border-slate-300"
              }`}
            >
              <TemplateRenderer
                data={previewData}
                guestName="Bpk. Ahmad & Keluarga"
                isEnvelopeOpen={envelopeOpen}
                onOpenEnvelope={() => setEnvelopeOpen(true)}
                rsvps={DEMO_RSVPS}
                previewMode={device}
              />
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
