"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Check,
  Copy,
  ExternalLink,
  Eye,
  Globe,
  ImagePlus,
  MapPin,
  Monitor,
  PenTool,
  Plus,
  RotateCcw,
  Save,
  Smartphone,
  Trash2,
  Upload,
} from "lucide-react";
import type {
  InvitationCategory,
  InvitationData,
  RsvpEntry,
  TimezoneOption,
} from "@/types/invitation";
import { CATEGORY_LABELS } from "@/templates/types";
import {
  TEMPLATE_REGISTRY,
  createDraftFromTemplate,
  getTemplateById,
} from "@/templates/registry";
import { getGoogleMapsSearchUrl, slugify } from "@/lib/format";
import { TemplateRenderer } from "@/components/TemplateRenderer";

interface StudioEditorProps {
  initialInvitation?: InvitationData | null;
  initialTemplateId?: string;
}

const PREVIEW_SAMPLE_RSVPS: RsvpEntry[] = [
  {
    id: "preview-rsvp-1",
    invitationId: "preview",
    guestName: "Budi Santoso",
    status: "hadir",
    guestCount: 2,
    message: "Selamat & sukses untuk acaranya! InsyaAllah kami hadir.",
    isVisible: true,
    createdAt: new Date().toISOString(),
  },
];

export function StudioEditor({
  initialInvitation,
  initialTemplateId = "adat-klasik-jawa",
}: StudioEditorProps) {
  const router = useRouter();

  const [formData, setFormData] = useState<InvitationData>(() => {
    if (initialInvitation) return initialInvitation;
    const sample = createDraftFromTemplate(initialTemplateId);
    return {
      ...sample,
      id: "",
      slug: slugify(sample.title),
      status: "draft",
      createdAt: "",
      updatedAt: "",
    };
  });

  const [mobileView, setMobileView] = useState<"edit" | "preview">("edit");
  const [previewDevice, setPreviewDevice] = useState<"mobile" | "desktop">(
    "mobile"
  );
  const [envelopeOpen, setEnvelopeOpen] = useState(true);
  const [testGuestName, setTestGuestName] = useState("Bpk. Andi Wijaya");
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [rsvps, setRsvps] = useState<RsvpEntry[]>(PREVIEW_SAMPLE_RSVPS);

  const activeTemplate = getTemplateById(formData.templateId);

  useEffect(() => {
    if (!formData.id) return;
    fetch(`/api/invitations/${formData.id}/rsvps`)
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (json?.rsvps) setRsvps(json.rsvps);
      })
      .catch(() => {});
  }, [formData.id]);

  // Switch template WITHOUT erasing user-entered data
  const handleSwitchTemplate = (newTemplateId: string) => {
    setFormData((prev) => ({
      ...prev,
      templateId: newTemplateId,
      paletteOverride: undefined,
    }));
    setStatusMessage({
      type: "success",
      text: `Model diganti ke "${getTemplateById(newTemplateId).name}". Semua data isian Anda tetap terjaga.`,
    });
  };

  const handleSave = async (targetStatus: "draft" | "published") => {
    if (!formData.title.trim()) {
      setStatusMessage({
        type: "error",
        text: "Judul acara wajib diisi sebelum menyimpan.",
      });
      return;
    }

    setSaving(true);
    setStatusMessage(null);
    try {
      const payload = {
        ...formData,
        status: targetStatus,
        slug: formData.slug.trim() || slugify(formData.title),
      };

      const isNew = !formData.id;
      const res = await fetch(
        isNew ? "/api/invitations" : `/api/invitations/${formData.id}`,
        {
          method: isNew ? "POST" : "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || "Gagal menyimpan undangan.");
      }

      const saved = json.invitation as InvitationData;
      setFormData(saved);
      setStatusMessage({
        type: "success",
        text:
          targetStatus === "published"
            ? "Undangan berhasil dipublikasikan! Link siap dibagikan."
            : "Draf undangan berhasil disimpan.",
      });

      if (isNew && saved.id) {
        router.replace(`/studio?id=${saved.id}`);
      }
    } catch (err) {
      setStatusMessage({
        type: "error",
        text: err instanceof Error ? err.message : "Terjadi kesalahan.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleUploadImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1.5 * 1024 * 1024) {
      setStatusMessage({
        type: "error",
        text: "Ukuran gambar maksimal 1.5 MB agar undangan tetap ringan.",
      });
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setFormData((prev) => ({
          ...prev,
          gallery: [
            ...prev.gallery,
            {
              id: `gal-${Date.now()}`,
              url: reader.result as string,
              caption: file.name.replace(/\.[^/.]+$/, ""),
            },
          ],
        }));
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const publicRelativeUrl = `/u/${formData.slug || slugify(formData.title) || "undangan"}${
    testGuestName.trim()
      ? `?to=${encodeURIComponent(testGuestName.trim())}`
      : ""
  }`;

  const handleCopyShareLink = async () => {
    const origin =
      typeof window !== "undefined" ? window.location.origin : "";
    try {
      await navigator.clipboard.writeText(`${origin}${publicRelativeUrl}`);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      setCopiedLink(false);
    }
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-5 space-y-5">
      {/* Top Action Bar */}
      <div className="rounded-2xl bg-white border border-slate-200 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-xs">
        <div className="flex flex-wrap items-center gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base sm:text-lg font-bold text-slate-900">
                Studio Editor Undangan
              </h1>
              <span
                className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                  formData.status === "published"
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-amber-100 text-amber-800"
                }`}
              >
                {formData.status === "published" ? "Terbit" : "Draf"}
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Model aktif: <strong>{activeTemplate.name}</strong>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={saving}
            onClick={() => handleSave("draft")}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-slate-700 text-xs sm:text-sm font-semibold hover:bg-slate-50 disabled:opacity-60 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? "Menyimpan..." : "Simpan Draf"}</span>
          </button>

          <button
            type="button"
            disabled={saving}
            onClick={() => handleSave("published")}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs sm:text-sm font-semibold hover:bg-slate-800 disabled:opacity-60 cursor-pointer"
          >
            <Globe className="w-4 h-4" />
            <span>Publikasikan</span>
          </button>

          {formData.id && (
            <>
              <button
                type="button"
                onClick={handleCopyShareLink}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 text-xs font-medium hover:bg-slate-100 cursor-pointer"
              >
                {copiedLink ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>{copiedLink ? "Link Tersalin" : "Salin Link Tamu"}</span>
              </button>

              <Link
                href={publicRelativeUrl}
                target="_blank"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Buka Undangan</span>
              </Link>
            </>
          )}
        </div>
      </div>

      {statusMessage && (
        <div
          className={`px-4 py-3 rounded-xl text-xs sm:text-sm font-medium border ${
            statusMessage.type === "success"
              ? "bg-emerald-50 border-emerald-200 text-emerald-800"
              : "bg-rose-50 border-rose-200 text-rose-800"
          }`}
        >
          {statusMessage.text}
        </div>
      )}

      {/* Mobile Edit vs Preview Switcher */}
      <div className="lg:hidden flex rounded-xl bg-slate-200/80 p-1">
        <button
          type="button"
          onClick={() => setMobileView("edit")}
          className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
            mobileView === "edit"
              ? "bg-white text-slate-900 shadow-xs"
              : "text-slate-600"
          }`}
        >
          <PenTool className="w-3.5 h-3.5" />
          <span>Edit Data</span>
        </button>
        <button
          type="button"
          onClick={() => setMobileView("preview")}
          className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
            mobileView === "preview"
              ? "bg-white text-slate-900 shadow-xs"
              : "text-slate-600"
          }`}
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Live Preview</span>
        </button>
      </div>

      {/* Main Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Form Editor */}
        <div
          className={`lg:col-span-6 space-y-5 ${
            mobileView === "edit" ? "block" : "hidden lg:block"
          }`}
        >
          {/* 1. Model Switcher */}
          <section className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3 shadow-xs">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-bold text-slate-900">
                1. Pilih / Ganti Model Undangan
              </h2>
              <span className="text-[11px] text-slate-500">
                Data isian tetap aman saat ganti model
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {TEMPLATE_REGISTRY.map((tpl) => {
                const selected = tpl.id === formData.templateId;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => handleSwitchTemplate(tpl.id)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      selected
                        ? "border-slate-900 bg-slate-900 text-white shadow-xs"
                        : "border-slate-200 bg-slate-50/70 hover:bg-slate-100 text-slate-800"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold">{tpl.name}</span>
                      <span
                        className="w-3 h-3 rounded-full shrink-0 border border-white/40"
                        style={{ backgroundColor: tpl.defaultPalette.primary }}
                      />
                    </div>
                    <p
                      className={`text-[11px] mt-0.5 ${
                        selected ? "text-slate-300" : "text-slate-500"
                      }`}
                    >
                      {tpl.categoryLabel}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 2. Identitas & Judul */}
          <section className="rounded-2xl bg-white border border-slate-200 p-5 space-y-4 shadow-xs">
            <h2 className="text-sm font-bold text-slate-900">
              2. Identitas &amp; Tautan Undangan
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Judul Acara *
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, title: e.target.value }))
                  }
                  placeholder="Contoh: Pernikahan Raka & Kirana"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Subjudul / Tagline
                </label>
                <input
                  type="text"
                  value={formData.subtitle}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, subtitle: e.target.value }))
                  }
                  placeholder="Contoh: Walimatul Ursy • Yogyakarta"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-slate-900"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Kategori Acara
                </label>
                <select
                  value={formData.category}
                  onChange={(e) =>
                    setFormData((p) => ({
                      ...p,
                      category: e.target.value as InvitationCategory,
                    }))
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:border-slate-900"
                >
                  <option value="pernikahan">
                    {CATEGORY_LABELS.pernikahan}
                  </option>
                  <option value="ulang-tahun">
                    {CATEGORY_LABELS["ulang-tahun"]}
                  </option>
                  <option value="khitanan">{CATEGORY_LABELS.khitanan}</option>
                  <option value="komunitas">{CATEGORY_LABELS.komunitas}</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Slug URL Unik (/u/...)
                </label>
                <input
                  type="text"
                  value={formData.slug}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, slug: slugify(e.target.value) }))
                  }
                  placeholder="raka-kirana-2027"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-mono focus:outline-none focus:border-slate-900"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Nama Utama (Mempelai 1 / Tuan Rumah)
                </label>
                <input
                  type="text"
                  value={formData.hosts.primaryName}
                  onChange={(e) =>
                    setFormData((p) => ({
                      ...p,
                      hosts: { ...p.hosts, primaryName: e.target.value },
                    }))
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Nama Pasangan (Opsional)
                </label>
                <input
                  type="text"
                  value={formData.hosts.secondaryName ?? ""}
                  onChange={(e) =>
                    setFormData((p) => ({
                      ...p,
                      hosts: { ...p.hosts, secondaryName: e.target.value },
                    }))
                  }
                  placeholder="Kosongkan jika acara tunggal"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-slate-900"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Keterangan Orang Tua / Keluarga
              </label>
              <input
                type="text"
                value={formData.hosts.parentsInfo ?? ""}
                onChange={(e) =>
                  setFormData((p) => ({
                    ...p,
                    hosts: { ...p.hosts, parentsInfo: e.target.value },
                  }))
                }
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-slate-900"
              />
            </div>

            {/* Dynamic Custom Fields from Template Registry */}
            {activeTemplate.customFields.length > 0 && (
              <div className="pt-2 border-t border-slate-100 space-y-3">
                <p className="text-xs font-semibold text-slate-600">
                  Pengaturan Khusus Model ({activeTemplate.name})
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeTemplate.customFields.map((field) => (
                    <div key={field.key}>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        {field.label}
                      </label>
                      <input
                        type="text"
                        value={formData.customFields?.[field.key] ?? ""}
                        onChange={(e) =>
                          setFormData((p) => ({
                            ...p,
                            customFields: {
                              ...p.customFields,
                              [field.key]: e.target.value,
                            },
                          }))
                        }
                        placeholder={field.placeholder}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-slate-900"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* 3. Waktu & Lokasi */}
          <section className="rounded-2xl bg-white border border-slate-200 p-5 space-y-4 shadow-xs">
            <h2 className="text-sm font-bold text-slate-900">
              3. Waktu &amp; Lokasi Acara
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Tanggal
                </label>
                <input
                  type="date"
                  value={formData.eventDate}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, eventDate: e.target.value }))
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Mulai
                </label>
                <input
                  type="time"
                  value={formData.startTime}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, startTime: e.target.value }))
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Selesai
                </label>
                <input
                  type="text"
                  value={formData.endTime}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, endTime: e.target.value }))
                  }
                  placeholder="14:00 / Selesai"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  Zona Waktu
                </label>
                <select
                  value={formData.timezone}
                  onChange={(e) =>
                    setFormData((p) => ({
                      ...p,
                      timezone: e.target.value as TimezoneOption,
                    }))
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:border-slate-900"
                >
                  <option value="WIB">WIB</option>
                  <option value="WITA">WITA</option>
                  <option value="WIT">WIT</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Nama Tempat / Gedung
              </label>
              <input
                type="text"
                value={formData.venueName}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, venueName: e.target.value }))
                }
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Alamat Lengkap
              </label>
              <textarea
                rows={2}
                value={formData.venueAddress}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, venueAddress: e.target.value }))
                }
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-slate-900"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-medium text-slate-700">
                  Link Google Maps
                </label>
                <a
                  href={getGoogleMapsSearchUrl(
                    formData.mapsUrl,
                    formData.venueName,
                    formData.venueAddress
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-blue-600 hover:underline"
                >
                  <MapPin className="w-3 h-3" />
                  <span>Cek Peta</span>
                </a>
              </div>
              <input
                type="url"
                value={formData.mapsUrl}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, mapsUrl: e.target.value }))
                }
                placeholder="https://maps.google.com/?q=..."
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-slate-900"
              />
            </div>
          </section>

          {/* 4. Kutipan & Rundown */}
          <section className="rounded-2xl bg-white border border-slate-200 p-5 space-y-4 shadow-xs">
            <h2 className="text-sm font-bold text-slate-900">
              4. Kutipan / Doa &amp; Susunan Acara
            </h2>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Kutipan / Doa Pembuka
              </label>
              <textarea
                rows={2}
                value={formData.openingQuote}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, openingQuote: e.target.value }))
                }
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Pesan Penutup
              </label>
              <textarea
                rows={2}
                value={formData.closingQuote}
                onChange={(e) =>
                  setFormData((p) => ({ ...p, closingQuote: e.target.value }))
                }
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-slate-900"
              />
            </div>

            <div className="space-y-2.5 pt-2 border-t border-slate-100">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700">
                  Susunan Acara ({formData.rundown.length})
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setFormData((p) => ({
                      ...p,
                      rundown: [
                        ...p.rundown,
                        {
                          id: `rd-${Date.now()}`,
                          time: "10:00 - 11:00",
                          title: "Sesi Acara Baru",
                          description: "",
                        },
                      ],
                    }))
                  }
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 text-xs font-medium hover:bg-slate-200 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Tambah Sesi</span>
                </button>
              </div>

              {formData.rundown.map((item, idx) => (
                <div
                  key={item.id}
                  className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2"
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={item.time}
                      onChange={(e) => {
                        const next = [...formData.rundown];
                        next[idx] = { ...item, time: e.target.value };
                        setFormData((p) => ({ ...p, rundown: next }));
                      }}
                      placeholder="09:00 - 10:00"
                      className="w-32 px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                    />
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) => {
                        const next = [...formData.rundown];
                        next[idx] = { ...item, title: e.target.value };
                        setFormData((p) => ({ ...p, rundown: next }));
                      }}
                      placeholder="Nama kegiatan"
                      className="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setFormData((p) => ({
                          ...p,
                          rundown: p.rundown.filter((r) => r.id !== item.id),
                        }))
                      }
                      className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
                      aria-label="Hapus sesi"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={item.description ?? ""}
                    onChange={(e) => {
                      const next = [...formData.rundown];
                      next[idx] = { ...item, description: e.target.value };
                      setFormData((p) => ({ ...p, rundown: next }));
                    }}
                    placeholder="Keterangan singkat (opsional)"
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                  />
                </div>
              ))}
            </div>
          </section>

          {/* 5. Galeri Foto */}
          <section className="rounded-2xl bg-white border border-slate-200 p-5 space-y-4 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-bold text-slate-900">
                5. Galeri Foto ({formData.gallery.length})
              </h2>
              <div className="flex items-center gap-2">
                <label className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 text-slate-800 text-xs font-medium hover:bg-slate-200 cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Foto</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleUploadImage}
                    className="sr-only"
                  />
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setFormData((p) => ({
                      ...p,
                      gallery: [
                        ...p.gallery,
                        { id: `gal-${Date.now()}`, url: "", caption: "" },
                      ],
                    }))
                  }
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 cursor-pointer"
                >
                  <ImagePlus className="w-3.5 h-3.5" />
                  <span>Tambah URL</span>
                </button>
              </div>
            </div>

            <div className="space-y-2.5">
              {formData.gallery.map((img, idx) => (
                <div
                  key={img.id}
                  className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2"
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="url"
                      value={img.url}
                      onChange={(e) => {
                        const next = [...formData.gallery];
                        next[idx] = { ...img, url: e.target.value };
                        setFormData((p) => ({ ...p, gallery: next }));
                      }}
                      placeholder="https://... atau hasil upload"
                      className="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setFormData((p) => ({
                          ...p,
                          gallery: p.gallery.filter((g) => g.id !== img.id),
                        }))
                      }
                      className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
                      aria-label="Hapus foto"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={img.caption ?? ""}
                    onChange={(e) => {
                      const next = [...formData.gallery];
                      next[idx] = { ...img, caption: e.target.value };
                      setFormData((p) => ({ ...p, gallery: next }));
                    }}
                    placeholder="Keterangan foto (opsional)"
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                  />
                </div>
              ))}
            </div>
          </section>

          {/* 6. Amplop Digital */}
          <section className="rounded-2xl bg-white border border-slate-200 p-5 space-y-4 shadow-xs">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-900">
                6. Amplop Digital / Hadiah ({formData.gifts.length})
              </h2>
              <button
                type="button"
                onClick={() =>
                  setFormData((p) => ({
                    ...p,
                    gifts: [
                      ...p.gifts,
                      {
                        id: `gift-${Date.now()}`,
                        bankName: "BCA",
                        accountNumber: "",
                        accountHolder: "",
                      },
                    ],
                  }))
                }
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 text-slate-800 text-xs font-medium hover:bg-slate-200 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah Rekening</span>
              </button>
            </div>

            <div className="space-y-2.5">
              {formData.gifts.map((gift, idx) => (
                <div
                  key={gift.id}
                  className="p-3 rounded-xl bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-2 items-center"
                >
                  <input
                    type="text"
                    value={gift.bankName}
                    onChange={(e) => {
                      const next = [...formData.gifts];
                      next[idx] = { ...gift, bankName: e.target.value };
                      setFormData((p) => ({ ...p, gifts: next }));
                    }}
                    placeholder="Bank / E-Wallet"
                    className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                  />
                  <input
                    type="text"
                    value={gift.accountNumber}
                    onChange={(e) => {
                      const next = [...formData.gifts];
                      next[idx] = { ...gift, accountNumber: e.target.value };
                      setFormData((p) => ({ ...p, gifts: next }));
                    }}
                    placeholder="Nomor Rekening"
                    className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                  />
                  <div className="flex items-center gap-1.5">
                    <input
                      type="text"
                      value={gift.accountHolder}
                      onChange={(e) => {
                        const next = [...formData.gifts];
                        next[idx] = { ...gift, accountHolder: e.target.value };
                        setFormData((p) => ({ ...p, gifts: next }));
                      }}
                      placeholder="Atas Nama"
                      className="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setFormData((p) => ({
                          ...p,
                          gifts: p.gifts.filter((g) => g.id !== gift.id),
                        }))
                      }
                      className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
                      aria-label="Hapus rekening"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right: Interactive Live Preview */}
        <div
          className={`lg:col-span-6 lg:sticky lg:top-20 space-y-3 ${
            mobileView === "preview" ? "block" : "hidden lg:block"
          }`}
        >
          <div className="rounded-2xl bg-white border border-slate-200 p-3 sm:p-4 shadow-xs space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex rounded-xl bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => setPreviewDevice("mobile")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                    previewDevice === "mobile"
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-600"
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>HP (9:16)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewDevice("desktop")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                    previewDevice === "desktop"
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-600"
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" />
                  <span>Desktop</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={testGuestName}
                  onChange={(e) => setTestGuestName(e.target.value)}
                  placeholder="Nama tamu (?to=...)"
                  className="w-40 sm:w-44 px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs"
                  title="Simulasi nama tamu personal"
                />
                <button
                  type="button"
                  onClick={() => setEnvelopeOpen((v) => !v)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{envelopeOpen ? "Sampul" : "Buka"}</span>
                </button>
              </div>
            </div>

            <div className="rounded-2xl bg-slate-200/75 p-3 sm:p-5 flex justify-center overflow-hidden">
              <div
                className={`bg-white shadow-xl overflow-y-auto transition-all duration-300 ${
                  previewDevice === "mobile"
                    ? "w-full max-w-[380px] h-[660px] rounded-[2rem] border-[6px] border-slate-800"
                    : "w-full h-[660px] rounded-xl border border-slate-300"
                }`}
              >
                <TemplateRenderer
                  data={formData}
                  guestName={testGuestName}
                  isEnvelopeOpen={envelopeOpen}
                  onOpenEnvelope={() => setEnvelopeOpen(true)}
                  rsvps={rsvps}
                  previewMode={previewDevice}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
