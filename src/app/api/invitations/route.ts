import { NextResponse } from "next/server";
import { createInvitation, listInvitations } from "@/lib/storage";
import type { InvitationData } from "@/types/invitation";

export async function GET() {
  try {
    const items = listInvitations();
    return NextResponse.json({ invitations: items });
  } catch (error) {
    console.error("GET /api/invitations error:", error);
    return NextResponse.json(
      { error: "Gagal memuat daftar undangan." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Omit<
      InvitationData,
      "id" | "createdAt" | "updatedAt"
    >;

    if (!body.title?.trim() || !body.templateId?.trim()) {
      return NextResponse.json(
        { error: "Judul undangan dan model template wajib diisi." },
        { status: 400 }
      );
    }

    const created = createInvitation({
      ...body,
      status: body.status ?? "draft",
      category: body.category ?? "pernikahan",
      subtitle: body.subtitle ?? "",
      hosts: body.hosts ?? { primaryName: "" },
      eventDate: body.eventDate ?? "",
      startTime: body.startTime ?? "09:00",
      endTime: body.endTime ?? "Selesai",
      timezone: body.timezone ?? "WIB",
      venueName: body.venueName ?? "",
      venueAddress: body.venueAddress ?? "",
      mapsUrl: body.mapsUrl ?? "",
      openingQuote: body.openingQuote ?? "",
      closingQuote: body.closingQuote ?? "",
      rundown: Array.isArray(body.rundown) ? body.rundown : [],
      gallery: Array.isArray(body.gallery) ? body.gallery : [],
      gifts: Array.isArray(body.gifts) ? body.gifts : [],
      customFields: body.customFields ?? {},
    });

    return NextResponse.json({ invitation: created }, { status: 201 });
  } catch (error) {
    console.error("POST /api/invitations error:", error);
    return NextResponse.json(
      { error: "Gagal membuat undangan baru." },
      { status: 500 }
    );
  }
}
