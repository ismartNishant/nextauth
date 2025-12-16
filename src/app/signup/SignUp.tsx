"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Sparkles, ShieldCheck, Rocket, Star } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner"
import { Checkbox } from "@/components/ui/checkbox";
import { useActionState, useEffect, useState } from "react";
import { signUpAction } from "./action";
import { useRouter } from "next/navigation";

const initialState = {
  error: undefined,
  success: false,
};


export default function SignUp() {
  const router = useRouter();
  const [state, userSignUp, isPending] = useActionState(signUpAction, initialState);
  const [accepted, setAccepted] = useState(false);

  useEffect(() => {
    if (state.error) toast.error(state.error);

    if (state.success) {
      toast.success("Account created successfully!");
      // Navigate to login page after successful signup
      router.push("/login");
    }
  }, [state, router]);


  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      <div className="relative hidden lg:flex items-center justify-center bg-linear-to-br from-violet-600 to-indigo-500  overflow-hidden">
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-fuchsia-500/40 rounded-full blur-[180px]" />
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-violet-400/40 rounded-full blur-[160px]" />
        <div className="relative z-10 p-10 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl max-w-xl mx-auto">
          <h1 className="text-5xl font-extrabold text-white leading-tight drop-shadow-md">
            Start Your
            <span className="block text-fuchsia-200">Journey Today</span>
          </h1>
          <p className="text-lg mt-4 text-white/90 max-w-md">
            Level up your skills with a beautifully crafted experience.
            Simple, fast and designed for growth.
          </p>
          <div className="mt-12 grid grid-cols-1 gap-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-white/20 backdrop-blur-md border border-white/30">
                <Rocket className="h-6 w-6 text-fuchsia-200" />
              </div>
              <p className="text-white text-base font-medium">
                Fast & seamless onboarding
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-white/20 backdrop-blur-md border border-white/30">
                <ShieldCheck className="h-6 w-6 text-fuchsia-200" />
              </div>
              <p className="text-white text-base font-medium">
                Secure, encrypted authentication
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-white/20 backdrop-blur-md border border-white/30">
                <Star className="h-6 w-6 text-fuchsia-200" />
              </div>
              <p className="text-white text-base font-medium">
                Access premium tools instantly
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-white/20 backdrop-blur-md border border-white/30">
                <Sparkles className="h-6 w-6 text-fuchsia-200" />
              </div>
              <p className="text-white text-base font-medium">
                Beautiful UI built for creators
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* RIGHT — FORM */}
      <div className="flex items-center justify-center px-6 py-12 bg-violet-50">
        <Card className="w-full max-w-md rounded-3xl shadow-xl border border-violet-200 bg-white/95 backdrop-blur-md">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold text-violet-800">
              Create Your Account
            </CardTitle>
            <p className="text-sm text-violet-600 mt-1">
              Join us and start your journey today.
            </p>
          </CardHeader>
          <CardContent>
            <form className="space-y-4" action={userSignUp}>
              <div className="space-y-2">
                <Label htmlFor="userName">User Name</Label>
                <Input id="userName" name="userName" placeholder="Your username" className="h-11" required autoComplete="username" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" placeholder="you@example.com" className="h-11" required  autoComplete="email"/>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" name="password" type="password" placeholder="Create a strong password" className="h-11"  required  autoComplete="new-password"/>
              </div>
              <div className="flex items-center gap-3">
                <Checkbox id="acceptTerms"
                  name="acceptTerms"
                  checked={accepted}
                  required
                  onCheckedChange={(v) => setAccepted(!!v)}
                />
                <Label htmlFor="acceptTerms" className="text-sm text-gray-700">
                  I agree to the <span className="text-violet-600 font-medium">Terms & Privacy Policy</span>
                </Label>
              </div>
              <Button type="submit" disabled={!accepted || isPending} className="w-full h-12 text-base rounded-xl bg-violet-700 hover:bg-violet-800 text-white transition-all">
                {isPending ? "Creating account..." : "Sign Up"}
              </Button>
              <p className="text-center text-sm text-violet-700">
                Already have an account?{" "}
                <Link href="/login" className="font-semibold text-violet-900 hover:underline hover:font-bold">
                  Log in
                </Link>
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
