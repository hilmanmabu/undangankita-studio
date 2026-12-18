import type { ComponentType } from "react";
import type {
  ColorPalette,
  InvitationCategory,
  InvitationData,
  RsvpEntry,
} from "@/types/invitation";

export type TemplateSectionId =
  | "cover"
  | "quote"
  | "couple"
  | "countdown"
  | "event"
  | "rundown"
  | "gallery"
  | "rsvp"
  | "gifts"
  | "closing";

export interface TemplateCustomFieldDef {
  key: string;
  label: string;
  placeholder: string;
  type?: "text" | "textarea";
}

export interface RsvpSubmissionInput {
  guestName: string;
  status: "hadir" | "ragu" | "tidak_hadir";
  guestCount: number;
  message: string;
}

export interface TemplateProps {
  data: InvitationData;
  palette: ColorPalette;
  guestName?: string;
  isEnvelopeOpen: boolean;
  onOpenEnvelope: () => void;
  rsvps: RsvpEntry[];
  onSubmitRsvp?: (entry: RsvpSubmissionInput) => Promise<void>;
  previewMode?: "mobile" | "desktop";
  activeSection?: TemplateSectionId | null;
}

export type TemplateSampleData = Omit<
  InvitationData,
  "id" | "slug" | "status" | "createdAt" | "updatedAt"
>;

export interface TemplateMeta {
  id: string;
  name: string;
  category: InvitationCategory;
  categoryLabel: string;
  badge: string;
  description: string;
  previewHighlights: string[];
  defaultPalette: ColorPalette;
  activeSections: TemplateSectionId[];
  customFields: TemplateCustomFieldDef[];
  sampleData: TemplateSampleData;
  component: ComponentType<TemplateProps>;
}

export const CATEGORY_LABELS: Record<InvitationCategory | "semua", string> = {
  semua: "Semua Kategori",
  pernikahan: "Pernikahan",
  "ulang-tahun": "Ulang Tahun",
  khitanan: "Khitanan / Syukuran",
  komunitas: "Acara Komunitas / Umum",
};
