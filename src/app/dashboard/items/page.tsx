import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getFullUri } from "@/utils/get-full-uri";

interface IItem {
  id: string;
  title: string;
  createdAt: string;
}

export default async function ItemsPage() {
  const uri = getFullUri("/items");
  const response = await fetch(uri, {
    method: "GET",
    cache: "no-store",
  });
  const items = await response.json();

  return (
    <div className="bg-background p-6 rounded-lg border">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-semibold">Items</h1>
        <Button>Add Item</Button>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Title</TableHead>
            <TableHead>Created</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {items?.data?.map((item: IItem) => (
            <TableRow key={item.id}>
              <TableCell>{item.title}</TableCell>
              <TableCell>
                {new Date(item.createdAt).toLocaleDateString()}
              </TableCell>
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
