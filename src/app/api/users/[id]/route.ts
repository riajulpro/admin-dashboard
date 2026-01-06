import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { success, error } from "@/utils/apiResponse";

export async function GET(_: Request, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const user = await User.findById(params.id).select("-password");
    if (!user) return error("User not found", 404);
    return success(user);
  } catch {
    return error("Failed to fetch user", 500);
  }
}

export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await req.json();
    await connectDB();

    const user = await User.findByIdAndUpdate(params.id, body, {
      new: true,
      runValidators: true,
    }).select("-password");

    if (!user) return error("User not found", 404);
    return success(user);
  } catch {
    return error("Failed to update user", 500);
  }
}

export async function DELETE(
  _: Request,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();
    const deleted = await User.findByIdAndDelete(params.id);
    if (!deleted) return error("User not found", 404);
    return success("User deleted");
  } catch {
    return error("Failed to delete user", 500);
  }
}
