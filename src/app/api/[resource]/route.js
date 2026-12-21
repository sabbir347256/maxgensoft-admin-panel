import { NextResponse } from "next/server";
import { createItem, db } from "@/lib/db";
import { isAuthorized } from "@/lib/auth";

const privateLists = ["messages", "subscribers"];
const publicCreate = ["messages", "subscribers"];

export const dynamic = "force-dynamic";

export async function GET(request, { params }) {
  const { resource } = await params;
  if (!db[resource]) {
    return NextResponse.json({ message: "Resource not found" }, { status: 404 });
  }
  if (privateLists.includes(resource) && !isAuthorized(request)) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json(db[resource]);
}

export async function POST(request, { params }) {
  const { resource } = await params;
  if (!db[resource]) {
    return NextResponse.json({ message: "Resource not found" }, { status: 404 });
  }
  if (!publicCreate.includes(resource) && !isAuthorized(request)) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }
  const body = await request.json();
  if (resource === "subscribers" && db.subscribers.some((item) => item.email === body.email)) {
    return NextResponse.json({ message: "This email is already subscribed" }, { status: 409 });
  }
  return NextResponse.json(createItem(resource, body), { status: 201 });
}
