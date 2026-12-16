import { redirect } from "next/navigation";
import { AdminLogin } from "@/components/admin/AdminLogin";
import { adminSession } from "@/lib/server/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default async function LoginPage() {
  if (await adminSession()) redirect("/admin");
  return <AdminLogin />;
}
