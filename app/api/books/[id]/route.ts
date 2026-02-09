// ============================================================
// Book Detail - Retrieve, Update, Destroy (DRF: ModelViewSet)
// GET    /api/books/:id/ -> retrieve
// PUT    /api/books/:id/ -> update
// DELETE /api/books/:id/ -> destroy
// ============================================================

import { NextResponse } from "next/server";
import { bookDB, authorDB } from "@/lib/db";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const book = bookDB.retrieve(Number(id));
  if (!book) {
    return NextResponse.json({ detail: "Not found." }, { status: 404 });
  }
  const author = authorDB.retrieve(book.author_id);
  return NextResponse.json({
    ...book,
    author_name: author?.name || "Unknown",
  });
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  if (body.author_id) body.author_id = Number(body.author_id);
  const book = bookDB.update(Number(id), body);
  if (!book) {
    return NextResponse.json({ detail: "Not found." }, { status: 404 });
  }
  return NextResponse.json(book);
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const deleted = bookDB.destroy(Number(id));
  if (!deleted) {
    return NextResponse.json({ detail: "Not found." }, { status: 404 });
  }
  return new NextResponse(null, { status: 204 });
}
