import { NextResponse } from "next/server";
import { deleteRsvp, toggleRsvpVisibility } from "@/lib/storage";

interface RouteContext {
  params: Promise<{ rsvpId: string }>;
}

export async function PATCH(request: Request, context: RouteContext) {
  try {
    const { rsvpId } = await context.params;
    const body = (await request.json()) as { isVisible?: boolean };
    const ok = toggleRsvpVisibility(rsvpId, Boolean(body.isVisible));
    if (!ok) {
      return NextResponse.json(
        { error: "Data ucapan tidak ditemukan." },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("PATCH /api/rsvps/[rsvpId] error:", error);
    return NextResponse.json(
      { error: "Gagal memperbarui status ucapan." },
      { status: 500 }
    );
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    const { rsvpId } = await context.params;
    const ok = deleteRsvp(rsvpId);
    if (!ok) {
      return NextResponse.json(
        { error: "Data ucapan tidak ditemukan." },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/rsvps/[rsvpId] error:", error);
    return NextResponse.json(
      { error: "Gagal menghapus ucapan." },
      { status: 500 }
    );
  }
}
