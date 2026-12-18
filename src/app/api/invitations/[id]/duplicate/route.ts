import { NextResponse } from "next/server";
import { duplicateInvitation } from "@/lib/storage";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function POST(_request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const copy = duplicateInvitation(id);
    if (!copy) {
      return NextResponse.json(
        { error: "Undangan tidak ditemukan." },
        { status: 404 }
      );
    }
    return NextResponse.json({ invitation: copy }, { status: 201 });
  } catch (error) {
    console.error("POST /api/invitations/[id]/duplicate error:", error);
    return NextResponse.json(
      { error: "Gagal menduplikasi undangan." },
      { status: 500 }
    );
  }
}
