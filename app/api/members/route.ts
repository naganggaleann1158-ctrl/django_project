// ============================================================
// Members ViewSet - List & Create (DRF: ModelViewSet)
// GET  /api/members/  -> list all members
// POST /api/members/  -> create a new member
// ============================================================

import { NextResponse } from "next/server";
import { memberDB } from "@/lib/db";

export async function GET() {
  const members = memberDB.list();
  return NextResponse.json(members, { status: 200 });
}

export async function POST(request: Request) {
  const body = await request.json();

  if (!body.name || !body.email) {
    return NextResponse.json(
      { error: "name and email are required" },
      { status: 400 }
    );
  }

  const member = memberDB.create({
    name: body.name,
    email: body.email,
    phone: body.phone || "",
    membership_date: body.membership_date || new Date().toISOString().split("T")[0],
  });

  return NextResponse.json(member, { status: 201 });
}
