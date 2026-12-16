import { AdminShell } from "@/components/admin/AdminShell";
import { requireAdminPage } from "@/lib/server/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default async function ProtectedLayout({ children }: { children: React.ReactNode }) {
  const session = await requireAdminPage();
  return <AdminShell username={session.username}>{children}</AdminShell>;
}
