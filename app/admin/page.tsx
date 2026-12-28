import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyAdminToken } from "@/lib/supabase";
import AdminDashboard from "./ui";

export const dynamic = "force-dynamic";
export default async function AdminPage() {
  const token = (await cookies()).get("pd_admin_token")?.value;
  if (!token || !await verifyAdminToken(token)) redirect("/admin/login");
  return <AdminDashboard />;
}
