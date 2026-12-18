"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Check,
  Copy,
  CopyPlus,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  Globe,
  MessageSquareHeart,
  PenTool,
  Plus,
  Trash2,
  Users,
  X,
} from "lucide-react";
import type { InvitationWithStats, RsvpEntry } from "@/types/invitation";
import { getTemplateById } from "@/templates/registry";
import { buildRsvpCsv, formatIndonesianDate } from "@/lib/format";

interface DashboardClientProps {
  initialInvitations: InvitationWithStats[];
}

export function DashboardClient({ initialInvitations }: DashboardClientProps) {
  const [invitations, setInvitations] =
    useState<InvitationWithStats[]>(initialInvitations);
  const [guestLinkInputs, setGuestLinkInputs] = useState<Record<string, string>>(
    {}
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeRsvpInv, setActiveRsvpInv] =
    useState<InvitationWithStats | null>(null);
  const [rsvps, setRsvps] = useState<RsvpEntry[]>([]);
  const [loadingRsvps, setLoadingRsvps] = useState(false);

  const rsvpDialogRef = useRef<HTMLDialogElement>(null);

  const refreshList = async () => {
    const res = await fetch("/api/invitations");
    if (res.ok) {
      const json = await res.json();
      setInvitations(json.invitations);
    }
  };

  useEffect(() => {
    const dialog = rsvpDialogRef.current;
    if (!dialog) return;

    if (activeRsvpInv) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeRsvpInv]);

  const openRsvpModal = async (inv: InvitationWithStats) => {
    setActiveRsvpInv(inv);
    setLoadingRsvps(true);
    try {
      const res = await fetch(`/api/invitations/${inv.id}/rsvps?all=1`);
      if (res.ok) {
        const json = await res.json();
        setRsvps(json.rsvps ?? []);
      }
    } finally {
      setLoadingRsvps(false);
    }
  };

  const handleToggleStatus = async (inv: InvitationWithStats) => {
    const nextStatus = inv.status === "published" ? "draft" : "published";
    const res = await fetch(`/api/invitations/${inv.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });
    if (res.ok) await refreshList();
  };

  const handleDuplicate = async (invId: string) => {
    const res = await fetch(`/api/invitations/${invId}/duplicate`, {
      method: "POST",
    });
    if (res.ok) await refreshList();
  };

  const handleDelete = async (inv: InvitationWithStats) => {
    if (!window.confirm(`Hapus undangan "${inv.title}" secara permanen?`)) {
      return;
    }
    const res = await fetch(`/api/invitations/${inv.id}`, {
      method: "DELETE",
    });
    if (res.ok) await refreshList();
  };

  const handleCopyGuestLink = async (inv: InvitationWithStats) => {
    const guest = (guestLinkInputs[inv.id] ?? "").trim();
    const origin =
      typeof window !== "undefined" ? window.location.origin : "";
    const url = `${origin}/u/${inv.slug}${
      guest ? `?to=${encodeURIComponent(guest)}` : ""
    }`;

    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(inv.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  const handleToggleRsvpVisible = async (entry: RsvpEntry) => {
    const res = await fetch(`/api/rsvps/${entry.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isVisible: !entry.isVisible }),
    });
    if (res.ok) {
      setRsvps((prev) =>
        prev.map((r) =>
          r.id === entry.id ? { ...r, isVisible: !entry.isVisible } : r
        )
      );
    }
  };

  const handleDeleteRsvp = async (rsvpId: string) => {
    const res = await fetch(`/api/rsvps/${rsvpId}`, { method: "DELETE" });
    if (res.ok) {
      setRsvps((prev) => prev.filter((r) => r.id !== rsvpId));
      await refreshList();
    }
  };

  const handleExportCsv = () => {
    if (!activeRsvpInv) return;
    const csv = buildRsvpCsv(rsvps, activeRsvpInv.title);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `rsvp-${activeRsvpInv.slug}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Dashboard Undangan Saya
          </h1>
          <p className="text-sm text-slate-500">
            Kelola draf, publikasi tautan personal tamu, moderasi ucapan, dan ekspor data RSVP.
          </p>
        </div>

        <Link
          href="/studio"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Buat Undangan Baru</span>
        </Link>
      </div>

      {invitations.length === 0 ? (
        <div className="rounded-3xl bg-white border border-dashed border-slate-300 p-12 text-center space-y-3">
          <p className="text-base font-semibold text-slate-800">
            Belum ada undangan tersimpan
          </p>
          <p className="text-sm text-slate-500">
            Mulai buat undangan pertama Anda dari Galeri Model atau langsung di Studio Editor.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold"
          >
            Lihat Galeri Model
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {invitations.map((inv) => {
            const tpl = getTemplateById(inv.templateId);
            return (
              <article
                key={inv.id}
                className="rounded-2xl bg-white border border-slate-200 p-5 shadow-xs space-y-4"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-lg font-bold text-slate-900">
                        {inv.title}
                      </h2>
                      <span
                        className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                          inv.status === "published"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {inv.status === "published" ? "Terbit" : "Draf"}
                      </span>
                      <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                        {tpl.name}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500">
                      {formatIndonesianDate(inv.eventDate)} •{" "}
                      <code className="text-slate-700">/u/{inv.slug}</code>
                    </p>
                  </div>

                  {/* RSVP Quick Stats */}
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <div className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 font-semibold">
                      Hadir: {inv.rsvpStats.hadir} ({inv.rsvpStats.totalGuests} tamu)
                    </div>
                    <div className="px-3 py-1.5 rounded-xl bg-amber-50 text-amber-800 font-semibold">
                      Ragu: {inv.rsvpStats.ragu}
                    </div>
                    <div className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-700 font-semibold inline-flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" />
                      Total Respon: {inv.rsvpStats.total}
                    </div>
                  </div>
                </div>

                {/* Guest Personalized Link Builder + Actions */}
                <div className="pt-3 border-t border-slate-100 flex flex-col xl:flex-row xl:items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="text"
                      value={guestLinkInputs[inv.id] ?? ""}
                      onChange={(e) =>
                        setGuestLinkInputs((p) => ({
                          ...p,
                          [inv.id]: e.target.value,
                        }))
                      }
                      placeholder="Nama tamu (?to=Nama Tamu)"
                      className="w-52 px-3 py-1.5 rounded-xl border border-slate-200 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => handleCopyGuestLink(inv)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 text-slate-800 text-xs font-semibold hover:bg-slate-200 cursor-pointer"
                    >
                      {copiedId === inv.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {copiedId === inv.id ? "Tersalin!" : "Salin Link Tamu"}
                      </span>
                    </button>
                    <Link
                      href={`/u/${inv.slug}${
                        guestLinkInputs[inv.id]?.trim()
                          ? `?to=${encodeURIComponent(
                              guestLinkInputs[inv.id].trim()
                            )}`
                          : ""
                      }`}
                      target="_blank"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Buka</span>
                    </Link>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href={`/studio?id=${inv.id}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800"
                    >
                      <PenTool className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </Link>

                    <button
                      type="button"
                      onClick={() => openRsvpModal(inv)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs font-semibold hover:bg-slate-50 cursor-pointer"
                    >
                      <MessageSquareHeart className="w-3.5 h-3.5" />
                      <span>Rekap RSVP &amp; Ekspor</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleToggleStatus(inv)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs font-semibold hover:bg-slate-50 cursor-pointer"
                    >
                      <Globe className="w-3.5 h-3.5" />
                      <span>
                        {inv.status === "published"
                          ? "Jadikan Draf"
                          : "Terbitkan"}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDuplicate(inv.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs font-semibold hover:bg-slate-50 cursor-pointer"
                    >
                      <CopyPlus className="w-3.5 h-3.5" />
                      <span>Duplikat</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(inv)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-rose-200 text-rose-600 text-xs font-semibold hover:bg-rose-50 cursor-pointer"
                      aria-label="Hapus undangan"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Native Modal Dialog for RSVP Recap & CSV Export */}
      <dialog
        ref={rsvpDialogRef}
        aria-labelledby="rsvp-modal-title"
        onClose={() => setActiveRsvpInv(null)}
        {...({ closedby: "any" } as Record<string, string>)}
        className="m-auto w-[95vw] max-w-3xl max-h-[88vh] rounded-2xl bg-white p-0 shadow-2xl border border-slate-200 overflow-hidden"
      >
        {activeRsvpInv && (
          <div className="flex flex-col max-h-[86vh]">
            <div className="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-slate-50">
              <div>
                <h1
                  id="rsvp-modal-title"
                  className="text-base font-bold text-slate-900"
                >
                  Rekap RSVP &amp; Ucapan: {activeRsvpInv.title}
                </h1>
                <p className="text-xs text-slate-500">
                  Kelola visibilitas ucapan tamu atau unduh laporan CSV.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleExportCsv}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Ekspor CSV</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveRsvpInv(null)}
                  className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200 cursor-pointer"
                  aria-label="Tutup dialog"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-5 overflow-y-auto space-y-3">
              {loadingRsvps ? (
                <p className="text-sm text-slate-500 py-8 text-center">
                  Memuat data RSVP...
                </p>
              ) : rsvps.length === 0 ? (
                <p className="text-sm text-slate-500 py-8 text-center">
                  Belum ada konfirmasi RSVP yang masuk.
                </p>
              ) : (
                rsvps.map((r) => (
                  <div
                    key={r.id}
                    className={`p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      r.isVisible
                        ? "bg-white border-slate-200"
                        : "bg-slate-50 border-slate-200 opacity-65"
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-bold text-slate-900">
                          {r.guestName}
                        </span>
                        <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-medium">
                          {r.status === "hadir"
                            ? `Hadir (${r.guestCount})`
                            : r.status === "ragu"
                            ? "Ragu"
                            : "Tidak Hadir"}
                        </span>
                      </div>
                      {r.message && (
                        <p className="text-xs text-slate-600">{r.message}</p>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleToggleRsvpVisible(r)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
                      >
                        {r.isVisible ? (
                          <>
                            <EyeOff className="w-3.5 h-3.5" />
                            <span>Sembunyikan</span>
                          </>
                        ) : (
                          <>
                            <Eye className="w-3.5 h-3.5" />
                            <span>Tampilkan</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteRsvp(r.id)}
                        className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer"
                        aria-label="Hapus ucapan"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
