import { NextResponse } from "next/server";
import { getAdminUser, issueToken, validateCredentials } from "@/lib/auth";

export async function POST(request) {
  const { email, password } = await request.json();
  if (!validateCredentials(email, password)) {
    return NextResponse.json({ message: "Invalid email or password" }, { status: 401 });
  }
  return NextResponse.json({ token: issueToken(), user: getAdminUser() });
}
