import { AdminShell } from "@/components/layout/AdminShell";

export const metadata = { title: "Pengelola" };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
