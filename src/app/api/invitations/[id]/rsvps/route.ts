import { NextResponse } from "next/server";
import {
  createRsvp,
  getInvitationById,
  listRsvps,
} from "@/lib/storage";
import type { RsvpStatus } from "@/types/invitation";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const { searchParams } = new URL(request.url);
    const includeHidden = searchParams.get("all") === "1";

    const items = listRsvps(id, includeHidden);
    return NextResponse.json({ rsvps: items });
  } catch (error) {
    console.error("GET /api/invitations/[id]/rsvps error:", error);
    return NextResponse.json(
      { error: "Gagal memuat data RSVP." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request, context: RouteContext) {
  try {
    const { id } = await context.params;
    const invitation = getInvitationById(id);
    if (!invitation) {
      return NextResponse.json(
        { error: "Undangan tidak ditemukan." },
        { status: 404 }
      );
    }

    const body = (await request.json()) as {
      guestName?: string;
      status?: RsvpStatus;
      guestCount?: number;
      message?: string;
    };

    if (!body.guestName?.trim()) {
      return NextResponse.json(
        { error: "Nama tamu wajib diisi." },
        { status: 400 }
      );
    }

    const validStatuses: RsvpStatus[] = ["hadir", "ragu", "tidak_hadir"];
    const status = validStatuses.includes(body.status as RsvpStatus)
      ? (body.status as RsvpStatus)
      : "hadir";

    const entry = createRsvp(id, {
      guestName: body.guestName,
      status,
      guestCount: Number(body.guestCount) || 1,
      message: body.message ?? "",
    });

    return NextResponse.json({ rsvp: entry }, { status: 201 });
  } catch (error) {
    console.error("POST /api/invitations/[id]/rsvps error:", error);
    return NextResponse.json(
      { error: "Gagal menyimpan konfirmasi RSVP." },
      { status: 500 }
    );
  }
}
