import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();

  // Simulate AI / Bridge response
  return NextResponse.json({
    response: `Bridge received: "${body.message}"`,
  });
}
