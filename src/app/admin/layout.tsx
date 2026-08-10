import { ReactNode } from "react";
import Link from "next/link";
import { HeartPulse, LogOut } from "lucide-react";
import { logoutAction } from "./actions";
import { cookies } from "next/headers";
import { Button } from "@/components/ui/button";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const cookieStore = await cookies();
  const isLoggedIn = cookieStore.has("admin_auth");

  return (
    <div className="min-h-screen bg-[#FDFCF9] flex flex-col">
      {/* Admin Header */}
      {isLoggedIn && (
        <header className="sticky top-0 z-50 w-full border-b border-[#F3F2EE] bg-white/80 backdrop-blur-md">
          <div className="container max-w-screen-xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
            <Link href="/admin" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <HeartPulse className="w-5 h-5 text-white" />
              </div>
              <span className="font-heading text-lg font-bold text-primary">Clinic Admin</span>
            </Link>
            
            <form action={logoutAction}>
              <Button type="submit" variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                <LogOut className="size-4 mr-2" />
                Logout
              </Button>
            </form>
          </div>
        </header>
      )}

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>
    </div>
  );
}
