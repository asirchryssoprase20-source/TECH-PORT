import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/supabase";
import { resources } from "@/lib/admin-resources";
import AdminApp from "@/components/AdminApp";

export const dynamic = "force-dynamic";
export const metadata = { title: "Admin", robots: { index: false, follow: false } };

export default async function Admin() {
  if (!(await requireAdmin())) redirect("/admin/login");
  return <AdminApp resources={resources} />;
}
