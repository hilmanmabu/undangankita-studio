import { Navbar } from "@/components/Navbar";
import { DashboardClient } from "@/components/DashboardClient";
import { listInvitations } from "@/lib/storage";

export const dynamic = "force-dynamic";

export default function DashboardPage() {
  const invitations = listInvitations();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-1">
        <DashboardClient initialInvitations={invitations} />
      </main>
    </div>
  );
}
