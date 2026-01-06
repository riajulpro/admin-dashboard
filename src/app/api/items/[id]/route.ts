import { connectDB } from "@/lib/db";
import Item from "@/models/Item";
import { success, error } from "@/utils/apiResponse";

export async function GET(_: Request, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const item = await Item.findById(params.id);
    if (!item) return error("Item not found", 404);
    return success(item);
  } catch {
    return error("Failed to fetch item", 500);
  }
}

export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await req.json();
    await connectDB();

    const item = await Item.findByIdAndUpdate(params.id, body, {
      new: true,
      runValidators: true,
    });

    if (!item) return error("Item not found", 404);
    return success(item);
  } catch {
    return error("Failed to update item", 500);
  }
}

export async function DELETE(
  _: Request,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();
    const deleted = await Item.findByIdAndDelete(params.id);
    if (!deleted) return error("Item not found", 404);
    return success("Item deleted");
  } catch {
    return error("Failed to delete item", 500);
  }
}
