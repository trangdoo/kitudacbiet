import { SessionShim } from "@/components/admin/SessionShim";

export const metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

// Outer layout: wraps all /admin/* (including login) with SessionProvider.
// The protected area (dashboard + CRUD) has its own inner layout that adds
// the sidebar and enforces the admin auth guard.
export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <SessionShim>{children}</SessionShim>;
}
