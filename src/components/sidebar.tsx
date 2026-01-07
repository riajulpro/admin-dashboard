import Link from "next/link";
import { LayoutDashboard, Users, Package } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-64 border-r bg-background p-4">
      <h2 className="text-xl font-semibold mb-6">Admin Panel</h2>

      <nav className="space-y-2">
        <Link
          href="/dashboard"
          className="flex items-center gap-2 rounded-md px-3 py-2 hover:bg-muted"
        >
          <LayoutDashboard size={18} />
          Dashboard
        </Link>

        <Link
          href="/dashboard/users"
          className="flex items-center gap-2 rounded-md px-3 py-2 hover:bg-muted"
        >
          <Users size={18} />
          Users
        </Link>

        <Link
          href="/dashboard/items"
          className="flex items-center gap-2 rounded-md px-3 py-2 hover:bg-muted"
        >
          <Package size={18} />
          Items
        </Link>
      </nav>
    </aside>
  );
}
