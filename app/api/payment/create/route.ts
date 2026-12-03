import { NextRequest, NextResponse } from "next/server";
import { adminClient, getUser, PLANS } from "@/lib/server";

export async function POST(req: NextRequest) {
  const serverKey = process.env.MIDTRANS_SERVER_KEY;
  if (!serverKey) return NextResponse.json({ error: "Midtrans belum dikonfigurasi." }, { status: 400 });
  const user = await getUser(req);
  if (!user) return NextResponse.json({ error: "Silakan masuk terlebih dahulu." }, { status: 401 });

  const { plan } = await req.json();
  const cfg = PLANS[plan];
  if (!cfg) return NextResponse.json({ error: "Paket tidak valid." }, { status: 400 });

  const orderId = `NK-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  const admin = adminClient();
  const { data: payment, error } = await admin.from("payments").insert({ user_id: user.id, plan, amount: cfg.amount, order_id: orderId }).select().single();
  if (error || !payment) return NextResponse.json({ error: error?.message || "Gagal membuat pembayaran." }, { status: 400 });

  const isProd = process.env.MIDTRANS_IS_PRODUCTION === "true";
  const endpoint = isProd ? "https://app.midtrans.com/snap/v1/transactions" : "https://app.sandbox.midtrans.com/snap/v1/transactions";
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json", Authorization: `Basic ${Buffer.from(serverKey + ":").toString("base64")}` },
    body: JSON.stringify({
      transaction_details: { order_id: orderId, gross_amount: cfg.amount },
      enabled_payments: ["gopay", "qris"],
      customer_details: { email: user.email },
      callbacks: { finish: `${process.env.NEXT_PUBLIC_SITE_URL || ""}/akun` }
    })
  });
  const snap = await res.json();
  if (!res.ok) return NextResponse.json({ error: snap.error_messages?.join(", ") || "Gagal membuat transaksi Midtrans." }, { status: 400 });
  await admin.from("payments").update({ snap_token: snap.token, snap_redirect_url: snap.redirect_url }).eq("id", payment.id);
  return NextResponse.json({ token: snap.token, redirect_url: snap.redirect_url });
}
