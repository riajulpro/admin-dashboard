import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";

export default function UsersPage() {
  return (
    <div className="bg-background p-6 rounded-lg border">
      <h1 className="text-xl font-semibold mb-4">Users</h1>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Role</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          <TableRow>
            <TableCell>Admin User</TableCell>
            <TableCell>admin@example.com</TableCell>
            <TableCell>admin</TableCell>
            <TableCell className="text-right">
              <Button size="sm" variant="outline">
                Edit
              </Button>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
}
