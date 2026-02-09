// ============================================================
// Author Detail - Retrieve, Update, Destroy (DRF: ModelViewSet)
// GET    /api/authors/:id/ -> retrieve
// PUT    /api/authors/:id/ -> update
// DELETE /api/authors/:id/ -> destroy
// ============================================================

import { NextResponse } from "next/server";
import { authorDB } from "@/lib/db";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const author = authorDB.retrieve(Number(id));
  if (!author) {
    return NextResponse.json({ detail: "Not found." }, { status: 404 });
  }
  return NextResponse.json(author);
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  const author = authorDB.update(Number(id), body);
  if (!author) {
    return NextResponse.json({ detail: "Not found." }, { status: 404 });
  }
  return NextResponse.json(author);
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const deleted = authorDB.destroy(Number(id));
  if (!deleted) {
    return NextResponse.json({ detail: "Not found." }, { status: 404 });
  }
  return new NextResponse(null, { status: 204 });
}
