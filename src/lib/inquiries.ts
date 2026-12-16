export const INQUIRY_STATUSES = ["new", "contacted", "completed", "cancelled"] as const;
export type InquiryStatus = (typeof INQUIRY_STATUSES)[number];

export const STATUS_LABELS: Record<InquiryStatus, string> = {
  new: "Шинэ",
  contacted: "Холбогдсон",
  completed: "Гэрээ байгуулсан",
  cancelled: "Цуцалсан",
};

export interface Inquiry {
  id: string;
  name: string;
  phone: string;
  apartmentType: string | null;
  apartmentArea: number | null;
  rooms: number | null;
  message: string;
  createdAt: string;
  updatedAt: string;
  status: InquiryStatus;
}

export interface InquiryStats {
  total: number;
  new: number;
  contacted: number;
  completed: number;
  cancelled: number;
}

export interface InquiryList {
  inquiries: Inquiry[];
  total: number;
  page: number;
  pageSize: number;
  stats: InquiryStats;
}

export function formatInquiryDate(value: string) {
  // Assemble the display explicitly so Node and browser CLDR versions cannot
  // produce different punctuation during hydration.
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Ulaanbaatar", year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(new Date(value));
  const part = (type: string) => parts.find((item) => item.type === type)?.value || "";
  return `${part("year")}.${part("month")}.${part("day")} ${part("hour")}:${part("minute")}`;
}
