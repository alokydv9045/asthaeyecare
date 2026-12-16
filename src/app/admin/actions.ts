"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  ADMIN_COOKIE_NAME,
  createAdminSessionToken,
  getAdminCookieOptions,
  verifyAdminPassword,
} from "@/lib/auth";

export async function loginAction(password: string) {
  if (!password || !verifyAdminPassword(password)) {
    return { success: false, error: "Invalid administrator password" };
  }

  const cookieStore = await cookies();
  const token = createAdminSessionToken();
  cookieStore.set(ADMIN_COOKIE_NAME, token, getAdminCookieOptions());
  return { success: true };
}

export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_COOKIE_NAME);
  redirect("/admin/login");
}
