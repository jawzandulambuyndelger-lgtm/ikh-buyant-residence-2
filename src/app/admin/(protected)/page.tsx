import { Dashboard } from "@/components/admin/Dashboard";
import { requireAdminPage } from "@/lib/server/auth";
import { listInquiries } from "@/lib/server/inquiry-service";

export default async function DashboardPage() {
  await requireAdminPage();
  const data = await listInquiries(new URLSearchParams({ pageSize: "6" }));
  return <Dashboard data={data} />;
}
