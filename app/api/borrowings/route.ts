// ============================================================
// Borrowings ViewSet - List & Create (DRF: ModelViewSet)
// GET  /api/borrowings/  -> list all borrowings (with details)
// POST /api/borrowings/  -> create a new borrowing
// ============================================================

import { NextResponse } from "next/server";
import { borrowingDB, bookDB, memberDB } from "@/lib/db";
import type { BorrowingWithDetails } from "@/lib/models";

export async function GET() {
  const borrowings = borrowingDB.list();
  const borrowingsWithDetails: BorrowingWithDetails[] = borrowings.map((b) => {
    const book = bookDB.retrieve(b.book_id);
    const member = memberDB.retrieve(b.member_id);
    return {
      ...b,
      book_title: book?.title || "Unknown",
      member_name: member?.name || "Unknown",
    };
  });
  return NextResponse.json(borrowingsWithDetails, { status: 200 });
}

export async function POST(request: Request) {
  const body = await request.json();

  if (!body.book_id || !body.member_id) {
    return NextResponse.json(
      { error: "book_id and member_id are required" },
      { status: 400 }
    );
  }

  const book = bookDB.retrieve(Number(body.book_id));
  if (!book) {
    return NextResponse.json({ error: "book_id does not exist" }, { status: 400 });
  }
  if (!book.available) {
    return NextResponse.json({ error: "Book is not available" }, { status: 400 });
  }

  const member = memberDB.retrieve(Number(body.member_id));
  if (!member) {
    return NextResponse.json({ error: "member_id does not exist" }, { status: 400 });
  }

  const borrowing = borrowingDB.create({
    book_id: Number(body.book_id),
    member_id: Number(body.member_id),
    borrow_date: body.borrow_date || new Date().toISOString().split("T")[0],
    return_date: body.return_date || null,
  });

  return NextResponse.json(borrowing, { status: 201 });
}
