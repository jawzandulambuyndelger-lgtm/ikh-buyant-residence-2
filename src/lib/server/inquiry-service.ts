import "server-only";

import { createHash, randomUUID } from "node:crypto";
import { APARTMENTS } from "@/data/project";
import { INQUIRY_STATUSES, type Inquiry, type InquiryList, type InquiryStatus } from "../inquiries";
import { ApiError } from "./http";
import { readDatabase, updateDatabase } from "./storage";

function text(value: unknown, maximum: number, required = false) {
  if (value === undefined || value === null) {
    if (required) throw new ApiError(400, "Шаардлагатай мэдээллийг бөглөнө үү.");
    return "";
  }
  if (typeof value !== "string") throw new ApiError(400, "Мэдээллийн төрөл буруу байна.");
  const cleaned = value.normalize("NFC").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "").trim();
  if (cleaned.length > maximum || (required && !cleaned)) throw new ApiError(400, "Мэдээллийн уртыг шалгана уу.");
  // Store plain text. React escapes text again when rendering the admin view.
  return cleaned.replace(/<[^>]*>/g, "");
}

export function validateInquiry(body: Record<string, unknown>) {
  const name = text(body.name, 100, true).replace(/\s+/g, " ");
  const phone = text(body.phone, 32, true);
  if (!name || !/^[+\d\s()\-]+$/.test(phone) || !/^\d{8,15}$/.test(phone.replace(/\D/g, ""))) {
    throw new ApiError(400, "Нэр болон утасны дугаараа шалгана уу.");
  }
  const selection = text(body.apartmentType, 20);
  const apartment = selection ? APARTMENTS.find((item) => item.id === selection || item.code === selection.toUpperCase()) : undefined;
  if (selection && !apartment) throw new ApiError(400, "Байрны төрлийг зөв сонгоно уу.");
  return {
    name, phone, apartmentType: apartment?.code || null,
    apartmentArea: apartment?.area || null, rooms: apartment?.rooms || null,
    message: text(body.message, 2000),
  };
}

export async function saveInquiry(body: Record<string, unknown>, submissionKey?: string | null) {
  const input = validateInquiry(body);
  if (submissionKey && !/^[a-f0-9-]{36}$/i.test(submissionKey)) throw new ApiError(400, "Хүсэлтийн дугаар буруу байна.");
  const digest = createHash("sha256").update(JSON.stringify(input)).digest("hex");
  return updateDatabase((state) => {
    if (submissionKey && state.submissions[submissionKey]) {
      const previous = state.submissions[submissionKey];
      if (previous.digest !== digest) throw new ApiError(409, "Хүсэлтийн мэдээлэл өөрчлөгдсөн байна. Дахин илгээнэ үү.");
      return { id: previous.id };
    }
    const now = new Date().toISOString();
    const inquiry: Inquiry = { ...input, id: randomUUID(), status: "new", createdAt: now, updatedAt: now };
    state.inquiries.push(inquiry);
    if (submissionKey) state.submissions[submissionKey] = { id: inquiry.id, digest, expiresAt: Date.now() + 24 * 60 * 60 * 1000 };
    return { id: inquiry.id };
  });
}

export async function listInquiries(parameters = new URLSearchParams()): Promise<InquiryList> {
  const query = (parameters.get("q") || "").trim().slice(0, 100).toLocaleLowerCase();
  const apartment = parameters.get("apartment") || "";
  const status = parameters.get("status") || "";
  if (apartment && !/^[A-G]$/.test(apartment)) throw new ApiError(400, "Байрны төрөл буруу байна.");
  if (status && !INQUIRY_STATUSES.includes(status as InquiryStatus)) throw new ApiError(400, "Төлөв буруу байна.");
  const requestedPage = Number(parameters.get("page") || 1);
  const requestedSize = Number(parameters.get("pageSize") || 20);
  if (!Number.isSafeInteger(requestedPage) || requestedPage < 1 || !Number.isSafeInteger(requestedSize) || requestedSize < 1 || requestedSize > 100) throw new ApiError(400, "Хуудасны дугаар буруу байна.");
  const { inquiries } = await readDatabase();
  const stats = { total: inquiries.length, new: 0, contacted: 0, completed: 0, cancelled: 0 };
  for (const inquiry of inquiries) stats[inquiry.status]++;
  const digits = query.replace(/\D/g, "");
  const filtered = inquiries.filter((inquiry) =>
    (!apartment || inquiry.apartmentType === apartment) && (!status || inquiry.status === status) &&
    (!query || inquiry.name.toLocaleLowerCase().includes(query) || inquiry.phone.toLowerCase().includes(query) || (digits && inquiry.phone.replace(/\D/g, "").includes(digits))))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt) || b.id.localeCompare(a.id));
  const page = Math.min(requestedPage, Math.max(1, Math.ceil(filtered.length / requestedSize)));
  return { inquiries: filtered.slice((page - 1) * requestedSize, page * requestedSize), total: filtered.length, page, pageSize: requestedSize, stats };
}

export async function findInquiry(id: string) {
  const inquiry = (await readDatabase()).inquiries.find((item) => item.id === id);
  if (!inquiry) throw new ApiError(404, "Хүсэлт олдсонгүй.");
  return inquiry;
}

export async function changeInquiryStatus(id: string, value: unknown) {
  if (!INQUIRY_STATUSES.includes(value as InquiryStatus)) throw new ApiError(400, "Төлөв буруу байна.");
  return updateDatabase((state) => {
    const inquiry = state.inquiries.find((item) => item.id === id);
    if (!inquiry) throw new ApiError(404, "Хүсэлт олдсонгүй.");
    inquiry.status = value as InquiryStatus;
    inquiry.updatedAt = new Date().toISOString();
    return inquiry;
  });
}

export async function deleteInquiry(id: string) {
  await updateDatabase((state) => {
    const index = state.inquiries.findIndex((item) => item.id === id);
    if (index < 0) throw new ApiError(404, "Хүсэлт олдсонгүй.");
    state.inquiries.splice(index, 1);
    for (const [key, submission] of Object.entries(state.submissions)) if (submission.id === id) delete state.submissions[key];
  });
}
