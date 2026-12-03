import { NextRequest } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
export const ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
export const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

export const PLANS: Record<string, { amount: number; months: number; limit: number }> = {
  premium_1bulan: { amount: 29000, months: 1, limit: 100 },
  premium_3bulan: { amount: 79000, months: 3, limit: 100 },
  premium_1tahun: { amount: 249000, months: 12, limit: 100 }
};

export const adminClient = () => createClient(SUPABASE_URL, SERVICE_KEY);

export async function getUser(req: NextRequest) {
  const token = req.headers.get("authorization")?.replace("Bearer ", "") || "";
  if (!token || !SUPABASE_URL || !SERVICE_KEY) return null;
  const { data } = await adminClient().auth.getUser(token);
  return data.user || null;
}

export async function getAdminUser(req: NextRequest) {
  const user = await getUser(req);
  if (!user) return null;
  const { data } = await adminClient().from("profiles").select("role").eq("id", user.id).single();
  return data?.role === "admin" ? user : null;
}

export async function activatePremium(userId: string, plan: string) {
  const cfg = PLANS[plan] || PLANS.premium_1bulan;
  const admin = adminClient();
  const { data: profile } = await admin.from("profiles").select("plan_expires_at").eq("id", userId).single();
  const base = profile?.plan_expires_at && new Date(profile.plan_expires_at) > new Date() ? new Date(profile.plan_expires_at) : new Date();
  base.setMonth(base.getMonth() + cfg.months);
  await admin.from("profiles").update({ plan: "premium", notes_limit: cfg.limit, plan_expires_at: base.toISOString() }).eq("id", userId);
}
