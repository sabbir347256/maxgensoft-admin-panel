import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { isAuthorized } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }
  const stats = Object.fromEntries(Object.keys(db).map((key) => [key, db[key].length]));
  return NextResponse.json(stats);
}
