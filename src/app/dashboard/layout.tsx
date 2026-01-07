import Sidebar from "@/components/sidebar";
import DashboardHeader from "@/components/dashboard-header";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1">
        <DashboardHeader />
        <main className="p-6 bg-muted/40 min-h-[calc(100vh-64px)]">
          {children}
        </main>
      </div>
    </div>
  );
}
