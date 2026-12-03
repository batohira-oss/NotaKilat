import { NextRequest, NextResponse } from "next/server";
import { activatePremium, adminClient, getAdminUser } from "@/lib/server";

export async function GET(req: NextRequest) {
  if (!(await getAdminUser(req))) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const { data } = await adminClient().from("payments").select("*").order("created_at", { ascending: false }).limit(100);
  return NextResponse.json({ payments: data || [] });
}

export async function PATCH(req: NextRequest) {
  if (!(await getAdminUser(req))) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const { id, status } = await req.json();
  const admin = adminClient();
  const { data: payment } = await admin.from("payments").select("*").eq("id", id).single();
  if (!payment) return NextResponse.json({ error: "Tidak ditemukan" }, { status: 404 });
  if (status === "paid" && payment.status !== "paid") {
    await admin.from("payments").update({ status: "paid", paid_at: new Date().toISOString() }).eq("id", id);
    await activatePremium(payment.user_id, payment.plan);
  } else if (status === "failed") {
    await admin.from("payments").update({ status: "failed" }).eq("id", id);
  }
  return NextResponse.json({ ok: true });
}
