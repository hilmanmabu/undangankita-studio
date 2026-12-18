"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, ExternalLink, Eye, Layers, Sparkles } from "lucide-react";
import type { InvitationCategory } from "@/types/invitation";
import { CATEGORY_LABELS, type TemplateMeta } from "@/templates/types";
import { TEMPLATE_REGISTRY, getTemplatesByCategory } from "@/templates/registry";
import { TemplateGalleryModal } from "@/components/TemplateGalleryModal";

const FILTER_OPTIONS: Array<InvitationCategory | "semua"> = [
  "semua",
  "pernikahan",
  "ulang-tahun",
  "khitanan",
  "komunitas",
];

export function TemplateGalleryView() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<
    InvitationCategory | "semua"
  >("semua");
  const [previewTemplate, setPreviewTemplate] = useState<TemplateMeta | null>(
    null
  );

  const templates = getTemplatesByCategory(selectedCategory);

  const handleUseTemplate = (templateId: string) => {
    setPreviewTemplate(null);
    router.push(`/studio?template=${encodeURIComponent(templateId)}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10">
      {/* Hero Banner */}
      <section className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-amber-950 text-white p-6 sm:p-10 shadow-xl">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-amber-200 text-xs font-medium">
            <Layers className="w-3.5 h-3.5" />
            <span>Arsitektur Model Modular • {TEMPLATE_REGISTRY.length} Model Siap Pakai</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight leading-tight">
            Buat Undangan Digital Elegan, Fleksibel, &amp; Siap Sebar dalam Hitungan Menit
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Pilih model undangan sesuai gaya acara Anda, isi data di Studio Editor dengan
            pratinjau langsung HP &amp; Desktop, lalu publikasikan dengan tautan personal untuk
            setiap tamu. Ganti model kapan saja tanpa kehilangan data yang sudah diketik.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Galeri Model Undangan
            </h2>
            <p className="text-sm text-slate-500">
              Klik &ldquo;Pratinjau Model&rdquo; untuk mencoba tampilan interaktif atau langsung gunakan di Studio.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTER_OPTIONS.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-slate-900 text-white shadow-xs"
                      : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {CATEGORY_LABELS[cat]}
                </button>
              );
            })}
          </div>
        </div>

        {templates.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center space-y-2">
            <p className="text-sm font-semibold text-slate-700">
              Belum ada model khusus di kategori ini.
            </p>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Anda tetap dapat memilih model &ldquo;Minimalis Modern&rdquo; atau &ldquo;Adat &amp; Klasik Jawa&rdquo;
              lalu mengubah kategori acaranya di Studio Editor, atau menambahkan model baru di{" "}
              <code className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-800">
                src/templates/registry.ts
              </code>
              .
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
            {templates.map((tpl) => (
              <article
                key={tpl.id}
                className="group rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col"
              >
                {/* Visual Miniature Card */}
                <div
                  className="p-6 sm:p-8 border-b border-slate-100 relative overflow-hidden"
                  style={{ backgroundColor: tpl.defaultPalette.background }}
                >
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className="text-[11px] font-semibold px-2.5 py-1 rounded-full"
                      style={{
                        backgroundColor: `${tpl.defaultPalette.primary}18`,
                        color: tpl.defaultPalette.primary,
                      }}
                    >
                      {tpl.categoryLabel}
                    </span>
                    <span
                      className="text-[11px] font-semibold px-2.5 py-1 rounded-full border"
                      style={{
                        backgroundColor: tpl.defaultPalette.surface,
                        borderColor: `${tpl.defaultPalette.accent}55`,
                        color: tpl.defaultPalette.text,
                      }}
                    >
                      {tpl.badge}
                    </span>
                  </div>

                  <div
                    className="rounded-2xl p-5 border shadow-xs text-center space-y-1.5"
                    style={{
                      backgroundColor: tpl.defaultPalette.surface,
                      borderColor: `${tpl.defaultPalette.primary}25`,
                    }}
                  >
                    <p
                      className="text-[10px] uppercase tracking-[0.22em]"
                      style={{ color: tpl.defaultPalette.accent }}
                    >
                      {tpl.sampleData.subtitle}
                    </p>
                    <h3
                      className="text-xl sm:text-2xl font-bold"
                      style={{ color: tpl.defaultPalette.primary }}
                    >
                      {tpl.sampleData.title}
                    </h3>
                    <p className="text-xs" style={{ color: tpl.defaultPalette.muted }}>
                      {tpl.sampleData.venueName}
                    </p>

                    {/* Color Palette Swatches */}
                    <div className="flex items-center justify-center gap-1.5 pt-3">
                      {[
                        tpl.defaultPalette.primary,
                        tpl.defaultPalette.secondary,
                        tpl.defaultPalette.accent,
                        tpl.defaultPalette.background,
                      ].map((hex, idx) => (
                        <span
                          key={`${tpl.id}-swatch-${idx}`}
                          className="w-4 h-4 rounded-full border border-black/10"
                          style={{ backgroundColor: hex }}
                          title={hex}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-lg font-bold text-slate-900">
                        {tpl.name}
                      </h3>
                      <code className="text-[11px] px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                        {tpl.id}
                      </code>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {tpl.description}
                    </p>
                    <ul className="space-y-1.5 pt-1">
                      {tpl.previewHighlights.map((hl) => (
                        <li
                          key={hl}
                          className="flex items-center gap-2 text-xs text-slate-600"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => setPreviewTemplate(tpl)}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-xs sm:text-sm font-semibold hover:bg-slate-50 cursor-pointer"
                    >
                      <Eye className="w-4 h-4" />
                      <span>Pratinjau</span>
                    </button>
                    <Link
                      href={`/sample/${tpl.id}?to=Bapak+Budi`}
                      target="_blank"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-xs sm:text-sm font-semibold hover:bg-slate-50"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Contoh Live</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleUseTemplate(tpl.id)}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-slate-900 text-white text-xs sm:text-sm font-semibold hover:bg-slate-800 cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Pakai Model</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <TemplateGalleryModal
        template={previewTemplate}
        onClose={() => setPreviewTemplate(null)}
        onUseTemplate={handleUseTemplate}
      />
    </div>
  );
}
