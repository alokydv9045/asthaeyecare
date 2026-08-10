"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function loginAction(password: string) {
  if (password === "admin123") {
    // Setting cookie for 1 day
    const cookieStore = await cookies();
    cookieStore.set("admin_auth", "true", { maxAge: 60 * 60 * 24, httpOnly: true, secure: process.env.NODE_ENV === "production" });
    return { success: true };
  }
  return { success: false, error: "Invalid password" };
}

export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete("admin_auth");
  redirect("/admin/login");
}
