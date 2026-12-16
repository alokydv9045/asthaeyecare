import { ReactNode } from "react";
import Link from "next/link";
import { Eye, LogOut } from "lucide-react";
import { logoutAction } from "./actions";
import { Button } from "@/components/ui/button";
import { isAdminAuthenticated } from "@/lib/auth";
import { CLINIC_INFO } from "@/config/clinic";

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const isLoggedIn = await isAdminAuthenticated();

  return (
    <div className="min-h-screen bg-[#FDFCF9] flex flex-col">
      {isLoggedIn && (
        <header className="sticky top-0 z-40 w-full border-b border-[#F3F2EE] bg-white/85 backdrop-blur-md">
          <div className="container max-w-screen-xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
            <Link href="/admin" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Eye className="w-5 h-5 text-[#E29547]" />
              </div>
              <span className="font-heading text-lg font-bold text-primary">
                {CLINIC_INFO.shortName} Admin
              </span>
            </Link>

            <form action={logoutAction}>
              <Button
                type="submit"
                variant="ghost"
                size="sm"
                className="text-muted-foreground hover:text-foreground"
              >
                <LogOut className="size-4 mr-2" />
                Logout
              </Button>
            </form>
          </div>
        </header>
      )}

      <main className="flex-1">{children}</main>
    </div>
  );
}
