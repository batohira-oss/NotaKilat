import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { activatePremium, adminClient } from "@/lib/server";

export async function POST(req: NextRequest) {
  const serverKey = process.env.MIDTRANS_SERVER_KEY;
  if (!serverKey) return NextResponse.json({ error: "Midtrans belum dikonfigurasi." }, { status: 400 });

  const body = await req.json();
  const { order_id, status_code, gross_amount, signature_key, transaction_status, fraud_status } = body;
  const expected = crypto.createHash("sha512").update(`${order_id}${status_code}${gross_amount}${serverKey}`).digest("hex");
  if (signature_key !== expected) return NextResponse.json({ error: "Signature tidak valid" }, { status: 403 });

  const admin = adminClient();
  const { data: payment } = await admin.from("payments").select("*").eq("order_id", order_id).single();
  if (!payment) return NextResponse.json({ error: "Pembayaran tidak ditemukan" }, { status: 404 });

  const paid = transaction_status === "settlement" || (transaction_status === "capture" && fraud_status !== "challenge");
  if (paid && payment.status !== "paid") {
    await admin.from("payments").update({ status: "paid", paid_at: new Date().toISOString() }).eq("id", payment.id);
    await activatePremium(payment.user_id, payment.plan);
  } else if (["expire", "cancel", "deny"].includes(transaction_status) && payment.status !== "paid") {
    await admin.from("payments").update({ status: "failed" }).eq("id", payment.id);
  }
  return NextResponse.json({ ok: true });
}
