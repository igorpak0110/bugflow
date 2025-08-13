import { db } from "@/server/db";
import { NextResponse } from "next/server";

export async function GET() {
  const issues = await db.issue.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(issues);
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  if (!body?.title) {
    return NextResponse.json({ error: "title required" }, { status: 400 });
  }
  const issue = await db.issue.create({
    data: {
      projectId: "seed-project",
      title: body.title,
      description: body.description ?? "",
    },
  });
  return NextResponse.json(issue, { status: 201 });
}
