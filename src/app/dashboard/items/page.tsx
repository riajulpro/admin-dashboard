import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function ItemsPage() {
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
          <TableRow>
            <TableCell>Sample Item</TableCell>
            <TableCell>2026-01-01</TableCell>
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
