export type InvitationCategory =
  | "pernikahan"
  | "ulang-tahun"
  | "khitanan"
  | "komunitas";

export type TimezoneOption = "WIB" | "WITA" | "WIT";

export type InvitationStatus = "draft" | "published";

export type RsvpStatus = "hadir" | "ragu" | "tidak_hadir";

export interface ColorPalette {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  surface: string;
  text: string;
  muted: string;
}

export interface RundownItem {
  id: string;
  time: string;
  title: string;
  description?: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  caption?: string;
}

export interface GiftAccount {
  id: string;
  bankName: string;
  accountNumber: string;
  accountHolder: string;
}

export interface InvitationHosts {
  primaryName: string;
  secondaryName?: string;
  parentsInfo?: string;
}

export interface InvitationData {
  id: string;
  slug: string;
  templateId: string;
  status: InvitationStatus;
  category: InvitationCategory;
  title: string;
  subtitle: string;
  hosts: InvitationHosts;
  eventDate: string;
  startTime: string;
  endTime: string;
  timezone: TimezoneOption;
  venueName: string;
  venueAddress: string;
  mapsUrl: string;
  openingQuote: string;
  closingQuote: string;
  rundown: RundownItem[];
  gallery: GalleryItem[];
  gifts: GiftAccount[];
  customFields: Record<string, string>;
  paletteOverride?: Partial<ColorPalette>;
  createdAt: string;
  updatedAt: string;
}

export interface RsvpEntry {
  id: string;
  invitationId: string;
  guestName: string;
  status: RsvpStatus;
  guestCount: number;
  message: string;
  isVisible: boolean;
  createdAt: string;
}

export interface InvitationWithStats extends InvitationData {
  rsvpStats: {
    total: number;
    hadir: number;
    ragu: number;
    tidakHadir: number;
    totalGuests: number;
  };
}
