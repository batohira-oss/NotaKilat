import { NextRequest, NextResponse } from "next/server";
import { adminClient, getAdminUser } from "@/lib/server";

export async function POST(req: NextRequest) {
  if (!(await getAdminUser(req))) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const { qrisImage } = await req.json();
  const { error } = await adminClient().from("app_settings").upsert({ key: "qris_image", value: qrisImage });
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true });
}
