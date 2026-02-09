// ============================================================
// Member Detail - Retrieve, Update, Destroy (DRF: ModelViewSet)
// GET    /api/members/:id/ -> retrieve
// PUT    /api/members/:id/ -> update
// DELETE /api/members/:id/ -> destroy
// ============================================================

import { NextResponse } from "next/server";
import { memberDB } from "@/lib/db";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const member = memberDB.retrieve(Number(id));
  if (!member) {
    return NextResponse.json({ detail: "Not found." }, { status: 404 });
  }
  return NextResponse.json(member);
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  const member = memberDB.update(Number(id), body);
  if (!member) {
    return NextResponse.json({ detail: "Not found." }, { status: 404 });
  }
  return NextResponse.json(member);
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const deleted = memberDB.destroy(Number(id));
  if (!deleted) {
    return NextResponse.json({ detail: "Not found." }, { status: 404 });
  }
  return new NextResponse(null, { status: 204 });
}
