// ============================================================
// Authors ViewSet - List & Create (DRF: ModelViewSet)
// GET  /api/authors/  -> list all authors
// POST /api/authors/  -> create a new author
// ============================================================

import { NextResponse } from "next/server";
import { authorDB } from "@/lib/db";

export async function GET() {
  const authors = authorDB.list();
  return NextResponse.json(authors, { status: 200 });
}

export async function POST(request: Request) {
  const body = await request.json();

  if (!body.name) {
    return NextResponse.json(
      { error: "name is required" },
      { status: 400 }
    );
  }

  const author = authorDB.create({
    name: body.name,
    bio: body.bio || "",
  });

  return NextResponse.json(author, { status: 201 });
}
