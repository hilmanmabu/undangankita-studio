import Link from "next/link";
import type { Metadata } from "next";
import { getInvitationBySlug, listRsvps } from "@/lib/storage";
import { PublicInvitationClient } from "@/components/PublicInvitationClient";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const invitation = getInvitationBySlug(slug);
  if (!invitation) {
    return { title: "Undangan Tidak Ditemukan — UndanganKita Studio" };
  }
  return {
    title: `${invitation.title} — UndanganKita Studio`,
    description: invitation.subtitle || invitation.openingQuote,
  };
}

export default async function PublicInvitationPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ to?: string }>;
}) {
  const { slug } = await params;
  const query = await searchParams;
  const invitation = getInvitationBySlug(slug);

  if (!invitation) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
        <div className="max-w-md w-full bg-white rounded-3xl border border-slate-200 p-8 text-center space-y-4 shadow-sm">
          <h1 className="text-xl font-bold text-slate-900">
            Undangan Tidak Ditemukan
          </h1>
          <p className="text-sm text-slate-600">
            Tautan undangan dengan alamat{" "}
            <code className="px-1.5 py-0.5 rounded bg-slate-100">/u/{slug}</code>{" "}
            tidak tersedia atau telah dihapus.
          </p>
          <Link
            href="/"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800"
          >
            Kembali ke UndanganKita Studio
          </Link>
        </div>
      </div>
    );
  }

  const rsvps = listRsvps(invitation.id, false);

  return (
    <PublicInvitationClient
      invitation={invitation}
      initialRsvps={rsvps}
      guestName={query.to}
    />
  );
}
