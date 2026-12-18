import type { Metadata } from "next";
import Link from "next/link";
import { TEMPLATE_REGISTRY, getTemplateById } from "@/templates/registry";
import { PublicInvitationClient } from "@/components/PublicInvitationClient";
import type { InvitationData, RsvpEntry } from "@/types/invitation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ templateId: string }>;
}): Promise<Metadata> {
  const { templateId } = await params;
  const tpl = getTemplateById(templateId);
  return {
    title: `Contoh Model: ${tpl.name} — UndanganKita Studio`,
    description: tpl.description,
  };
}

export default async function SampleTemplatePage({
  params,
  searchParams,
}: {
  params: Promise<{ templateId: string }>;
  searchParams: Promise<{ to?: string }>;
}) {
  const { templateId } = await params;
  const query = await searchParams;
  const exists = TEMPLATE_REGISTRY.some((t) => t.id === templateId);

  if (!exists) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
        <div className="max-w-md w-full bg-white rounded-3xl border border-slate-200 p-8 text-center space-y-4 shadow-sm">
          <h1 className="text-xl font-bold text-slate-900">
            Model Contoh Tidak Ditemukan
          </h1>
          <p className="text-sm text-slate-600">
            Model <code className="px-1.5 py-0.5 rounded bg-slate-100">{templateId}</code> belum terdaftar di{" "}
            <code className="px-1.5 py-0.5 rounded bg-slate-100">registry.ts</code>.
          </p>
          <Link
            href="/"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800"
          >
            Lihat Galeri Model
          </Link>
        </div>
      </div>
    );
  }

  const tpl = getTemplateById(templateId);
  const now = new Date().toISOString();
  const sampleInvitation: InvitationData = {
    ...tpl.sampleData,
    id: `sample_${tpl.id}`,
    slug: `sample-${tpl.id}`,
    status: "published",
    createdAt: now,
    updatedAt: now,
  };

  const sampleRsvps: RsvpEntry[] = [
    {
      id: `sample_rsvp_1_${tpl.id}`,
      invitationId: sampleInvitation.id,
      guestName: "Bapak Budi & Keluarga",
      status: "hadir",
      guestCount: 2,
      message: "Selamat & semoga acaranya berjalan lancar penuh kebahagiaan!",
      isVisible: true,
      createdAt: now,
    },
    {
      id: `sample_rsvp_2_${tpl.id}`,
      invitationId: sampleInvitation.id,
      guestName: "Siti Rahmawati",
      status: "hadir",
      guestCount: 1,
      message: "InsyaAllah hadir tepat waktu. Sampai jumpa di lokasi!",
      isVisible: true,
      createdAt: now,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <div className="bg-slate-900 text-white px-4 py-2 text-xs flex flex-wrap items-center justify-between gap-2 z-40">
        <span>
          Contoh Model: <strong>{tpl.name}</strong> ({tpl.categoryLabel})
        </span>
        <div className="flex items-center gap-2">
          <Link
            href={`/studio?template=${encodeURIComponent(tpl.id)}`}
            className="px-3 py-1 rounded-lg bg-amber-500 text-slate-950 font-semibold hover:bg-amber-400"
          >
            Pakai Model Ini
          </Link>
          <Link
            href="/"
            className="px-3 py-1 rounded-lg bg-white/10 text-white hover:bg-white/20"
          >
            Galeri
          </Link>
        </div>
      </div>
      <div className="flex-1">
        <PublicInvitationClient
          invitation={sampleInvitation}
          initialRsvps={sampleRsvps}
          guestName={query.to || "Bapak Budi"}
        />
      </div>
    </div>
  );
}
