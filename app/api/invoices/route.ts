import { NextRequest, NextResponse } from "next/server";
import { adminClient, getUser } from "@/lib/server";

export async function POST(req: NextRequest) {
  const user = await getUser(req);
  if (!user) return NextResponse.json({ error: "Silakan masuk terlebih dahulu." }, { status: 401 });
  const body = await req.json();
  const admin = adminClient();

  const { data: profile } = await admin.from("profiles").select("*").eq("id", user.id).single();
  if (!profile) return NextResponse.json({ error: "Profil tidak ditemukan. Jalankan schema.sql." }, { status: 404 });

  let limit = profile.notes_limit as number;
  if (profile.plan === "premium" && profile.plan_expires_at && new Date(profile.plan_expires_at) < new Date()) {
    await admin.from("profiles").update({ plan: "free", notes_limit: 10 }).eq("id", user.id);
    limit = 10;
  }

  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
  const { count } = await admin.from("invoices").select("id", { count: "exact", head: true }).eq("user_id", user.id).gte("created_at", monthStart);
  const used = count || 0;
  if (used >= limit) {
    return NextResponse.json({ error: `Kuota bulan ini habis (${used}/${limit}). Upgrade untuk kuota lebih besar.` }, { status: 403 });
  }

  const { error } = await admin.from("invoices").insert({
    user_id: user.id,
    category_slug: body.categorySlug || "umum",
    invoice_number: body.invoiceNumber,
    total: Number(body.total) || 0,
    payload: body.payload || {}
  });
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true, used: used + 1, limit });
}
