import { redirect } from "next/navigation";
import { isAuthenticated } from "@/lib/auth";
import { getSiteContent } from "@/lib/content";
import AdminDashboardClient from "./AdminDashboardClient";

export const revalidate = 0;

export default async function AdminPage() {
  const authed = await isAuthenticated();

  if (!authed) {
    redirect("/admin/login");
  }

  const content = await getSiteContent();

  return <AdminDashboardClient initialContent={content} />;
}
