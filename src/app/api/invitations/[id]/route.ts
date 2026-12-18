import { NextResponse } from "next/server";
import {
  deleteInvitation,
  getInvitationById,
  updateInvitation,
} from "@/lib/storage";
import type { InvitationData } from "@/types/invitation";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const item = getInvitationById(id);
    if (!item) {
      return NextResponse.json(
        { error: "Undangan tidak ditemukan." },
        { status: 404 }
      );
    }
    return NextResponse.json({ invitation: item });
  } catch (error) {
    console.error("GET /api/invitations/[id] error:", error);
    return NextResponse.json(
      { error: "Gagal mengambil detail undangan." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const patch = (await request.json()) as Partial<InvitationData>;
    const updated = updateInvitation(id, patch);
    if (!updated) {
      return NextResponse.json(
        { error: "Undangan tidak ditemukan." },
        { status: 404 }
      );
    }
    return NextResponse.json({ invitation: updated });
  } catch (error) {
    console.error("PATCH /api/invitations/[id] error:", error);
    return NextResponse.json(
      { error: "Gagal memperbarui undangan." },
      { status: 500 }
    );
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const ok = deleteInvitation(id);
    if (!ok) {
      return NextResponse.json(
        { error: "Undangan tidak ditemukan." },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/invitations/[id] error:", error);
    return NextResponse.json(
      { error: "Gagal menghapus undangan." },
      { status: 500 }
    );
  }
}
