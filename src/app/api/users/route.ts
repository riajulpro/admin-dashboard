import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { success, error } from "@/utils/apiResponse";
import bcrypt from "bcrypt";

export async function GET() {
  try {
    await connectDB();
    const users = await User.find().select("-password");
    return success(users);
  } catch {
    return error("Failed to fetch users", 500);
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, password } = body;

    if (!name || !email || !password) {
      return error("All fields are required", 400);
    }

    await connectDB();

    const exists = await User.findOne({ email });
    if (exists) return error("User already exists", 409);

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    return success({ id: user._id }, 201);
  } catch {
    return error("Failed to create user", 500);
  }
}
