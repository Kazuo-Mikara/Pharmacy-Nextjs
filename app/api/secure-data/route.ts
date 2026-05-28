import { auth } from "@/auth"; // ✅ Use the server profile instance
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  // Better Auth automatically grabs cookies from incoming request headers
  const session = await auth.api.getSession({ headers: request.headers });

  if (!session) {
    return NextResponse.json({ error: "Unauthorized Access" }, { status: 401 });
  }

  return NextResponse.json({ message: "Protected store inventory fetched data." });
}