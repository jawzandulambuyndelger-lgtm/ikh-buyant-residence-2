import { Suspense } from "react";
import { InquiryManager } from "@/components/admin/InquiryManager";
import { requireAdminPage } from "@/lib/server/auth";
import { listInquiries } from "@/lib/server/inquiry-service";

export default async function InquiriesPage() {
  await requireAdminPage();
  const data = await listInquiries();
  return <Suspense fallback={<p>Хүсэлтүүдийг ачаалж байна…</p>}><InquiryManager initial={data} /></Suspense>;
}
