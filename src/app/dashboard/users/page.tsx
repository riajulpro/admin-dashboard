import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { getFullUri } from "@/utils/get-full-uri";

interface IUser {
  id: string;
  name: string;
  email: string;
  role: string;
}

export default async function UsersPage() {
  const uri = getFullUri("/users");
  const response = await fetch(uri, {
    method: "GET",
    cache: "no-store",
  });
  const users = await response.json();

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
          {users?.data?.map((user: IUser) => (
            <TableRow key={user.id}>
              <TableCell>{user.name}</TableCell>
              <TableCell>{user.email}</TableCell>
              <TableCell>{user.role}</TableCell>
              <TableCell className="text-right">
                <Button variant="ghost" size="sm">
                  Edit
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
