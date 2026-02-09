// ============================================================
// Borrowing Detail - Retrieve, Update, Destroy (DRF: ModelViewSet)
// GET    /api/borrowings/:id/ -> retrieve
// PUT    /api/borrowings/:id/ -> update (e.g., set return_date)
// DELETE /api/borrowings/:id/ -> destroy
// ============================================================

import { NextResponse } from "next/server";
import { borrowingDB, bookDB, memberDB } from "@/lib/db";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const borrowing = borrowingDB.retrieve(Number(id));
  if (!borrowing) {
    return NextResponse.json({ detail: "Not found." }, { status: 404 });
  }
  const book = bookDB.retrieve(borrowing.book_id);
  const member = memberDB.retrieve(borrowing.member_id);
  return NextResponse.json({
    ...borrowing,
    book_title: book?.title || "Unknown",
    member_name: member?.name || "Unknown",
  });
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  if (body.book_id) body.book_id = Number(body.book_id);
  if (body.member_id) body.member_id = Number(body.member_id);
  const borrowing = borrowingDB.update(Number(id), body);
  if (!borrowing) {
    return NextResponse.json({ detail: "Not found." }, { status: 404 });
  }
  return NextResponse.json(borrowing);
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const deleted = borrowingDB.destroy(Number(id));
  if (!deleted) {
    return NextResponse.json({ detail: "Not found." }, { status: 404 });
  }
  return new NextResponse(null, { status: 204 });
}
