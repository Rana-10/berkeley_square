import { NextResponse } from "next/server";
import { getAdminNotifications, markAdminNotificationsRead } from "@/lib/admin-notifications";
import { requireAdmin } from "@/lib/admin-auth";

export const runtime = "nodejs";

export async function GET() {
  const authError = await requireAdmin();
  if (authError) return authError;

  try {
    return NextResponse.json(await getAdminNotifications());
  } catch (error) {
    console.error("Unable to load admin notifications", error);
    return NextResponse.json({ error: "Failed to fetch notifications" }, { status: 500 });
  }
}

export async function PUT() {
  const authError = await requireAdmin();
  if (authError) return authError;

  try {
    await markAdminNotificationsRead();
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Unable to mark admin notifications as read", error);
    return NextResponse.json({ error: "Failed to mark notifications as read" }, { status: 500 });
  }
}
