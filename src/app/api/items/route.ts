import { connectDB } from "@/lib/db";
import Item from "@/models/Item";
import { success, error } from "@/utils/apiResponse";

export async function GET() {
  try {
    await connectDB();
    const items = await Item.find().sort({ createdAt: -1 });
    return success(items);
  } catch {
    return error("Failed to fetch items", 500);
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { title, description } = body;

    if (!title) return error("Title is required", 400);

    await connectDB();
    const item = await Item.create({ title, description });
    return success(item, 201);
  } catch {
    return error("Failed to create item", 500);
  }
}
