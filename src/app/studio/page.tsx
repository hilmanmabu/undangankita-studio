import { Navbar } from "@/components/Navbar";
import { StudioEditor } from "@/components/StudioEditor";
import { getInvitationById } from "@/lib/storage";

export const dynamic = "force-dynamic";

export default async function StudioPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string; template?: string }>;
}) {
  const params = await searchParams;
  const existing = params.id ? getInvitationById(params.id) : null;
  const templateId = params.template || existing?.templateId || "adat-klasik-jawa";

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-1">
        <StudioEditor
          initialInvitation={existing}
          initialTemplateId={templateId}
        />
      </main>
    </div>
  );
}
