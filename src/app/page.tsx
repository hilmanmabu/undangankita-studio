import { Navbar } from "@/components/Navbar";
import { TemplateGalleryView } from "@/components/TemplateGalleryView";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-1">
        <TemplateGalleryView />
      </main>
    </div>
  );
}
