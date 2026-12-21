import { NextResponse } from "next/server";
import { db, deleteItem, updateItem } from "@/lib/db";
import { isAuthorized } from "@/lib/auth";

const privateLists = ["messages", "subscribers"];

export const dynamic = "force-dynamic";

export async function GET(request, { params }) {
  const { resource, id } = await params;
  if (!db[resource]) {
    return NextResponse.json({ message: "Resource not found" }, { status: 404 });
  }
  if (privateLists.includes(resource) && !isAuthorized(request)) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }
  const item = db[resource].find((entry) => entry.id === id);
  if (!item) return NextResponse.json({ message: "Item not found" }, { status: 404 });
  return NextResponse.json(item);
}

export async function PUT(request, { params }) {
  const { resource, id } = await params;
  if (!db[resource]) {
    return NextResponse.json({ message: "Resource not found" }, { status: 404 });
  }
  if (!isAuthorized(request)) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }
  const item = updateItem(resource, id, await request.json());
  if (!item) return NextResponse.json({ message: "Item not found" }, { status: 404 });
  return NextResponse.json(item);
}

export async function DELETE(request, { params }) {
  const { resource, id } = await params;
  if (!db[resource]) {
    return NextResponse.json({ message: "Resource not found" }, { status: 404 });
  }
  if (!isAuthorized(request)) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }
  if (!deleteItem(resource, id)) {
    return NextResponse.json({ message: "Item not found" }, { status: 404 });
  }
  return NextResponse.json({ success: true });
}
