// ============================================================
// Books ViewSet - List & Create (DRF: ModelViewSet)
// GET  /api/books/  -> list all books (with author_name)
// POST /api/books/  -> create a new book
// ============================================================

import { NextResponse } from "next/server";
import { bookDB, authorDB } from "@/lib/db";
import type { BookWithAuthor } from "@/lib/models";

export async function GET() {
  const books = bookDB.list();
  const booksWithAuthor: BookWithAuthor[] = books.map((book) => {
    const author = authorDB.retrieve(book.author_id);
    return {
      ...book,
      author_name: author?.name || "Unknown",
    };
  });
  return NextResponse.json(booksWithAuthor, { status: 200 });
}

export async function POST(request: Request) {
  const body = await request.json();

  if (!body.title || !body.isbn || !body.author_id) {
    return NextResponse.json(
      { error: "title, isbn, and author_id are required" },
      { status: 400 }
    );
  }

  const author = authorDB.retrieve(Number(body.author_id));
  if (!author) {
    return NextResponse.json(
      { error: "author_id does not exist" },
      { status: 400 }
    );
  }

  const book = bookDB.create({
    title: body.title,
    isbn: body.isbn,
    author_id: Number(body.author_id),
    available: body.available !== undefined ? body.available : true,
  });

  return NextResponse.json(book, { status: 201 });
}
