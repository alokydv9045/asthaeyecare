"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import { Lock, ArrowRight, Loader2 } from "lucide-react";
import { loginAction } from "../actions";
import Image from "next/image";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { CLINIC_INFO } from "@/config/clinic";

export default function AdminLoginPage() {
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await loginAction(password);
      if (res.success) {
        toast.add({
          title: "Login Successful",
          description: `Welcome to ${CLINIC_INFO.name} Admin`,
          type: "success",
        });
        router.push("/admin");
        router.refresh();
      } else {
        toast.add({
          title: "Access Denied",
          description: res.error,
          type: "error",
        });
      }
    } catch {
      toast.add({
        title: "Error",
        description: "Unable to sign in right now.",
        type: "error",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] w-full relative overflow-hidden bg-[#FDFCF9]">
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none mix-blend-luminosity">
        <Image
          src="/abstract-hexagons-bg.jpg"
          alt="Clinical pattern background"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <AnimatedSection className="w-full max-w-md relative z-10 px-4">
        <div className="bg-white border border-[#F3F2EE] shadow-xl rounded-3xl p-8 text-center">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6 text-primary">
            <Lock className="size-8" />
          </div>

          <h1 className="font-heading text-2xl font-bold text-primary mb-2">
            {CLINIC_INFO.shortName} Admin
          </h1>
          <p className="text-muted-foreground text-sm mb-8">
            Enter your administrator password to manage eye checkup bookings and inquiries.
          </p>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <input
                type="password"
                placeholder="Enter administrator password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-4 rounded-xl border border-[#F3F2EE] bg-[#FDFCF9] focus:ring-2 focus:ring-[#235056] focus:border-[#235056] outline-none text-center tracking-widest text-base"
              />
            </div>

            <Button
              type="submit"
              className="w-full h-12 bg-[#235056] hover:bg-[#1A3B40] text-white rounded-xl font-bold text-sm"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Authenticating...
                </>
              ) : (
                <>
                  Login to Dashboard <ArrowRight className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>
          </form>
        </div>
      </AnimatedSection>
    </div>
  );
}
