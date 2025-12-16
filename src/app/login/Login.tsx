"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { LogIn, Shield, KeyRound, Fingerprint, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Login() {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">

      {/* LEFT — PREMIUM PANEL */}
      <div className="relative hidden lg:flex items-center justify-center bg-linear-to-br from-indigo-500 to-violet-600 overflow-hidden">

        {/* Floating colourful blob lights */}
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-fuchsia-500/40 rounded-full blur-[180px]" />
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-violet-400/40 rounded-full blur-[160px]" />

        {/* Glass Card */}
        <div className="relative z-10 p-12 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl max-w-xl mx-auto">

          <h1 className="text-5xl font-extrabold text-white leading-tight drop-shadow-md">
            Welcome Back
            <span className="block text-fuchsia-200">We Missed You</span>
          </h1>

          <p className="text-lg text-white/90 mt-4 max-w-md">
            Log in securely and continue where you left off.  
            Your workspace is ready — anytime, anywhere.
          </p>

          {/* Features */}
          <div className="mt-12 grid gap-6">

            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-white/20 backdrop-blur-md border border-white/30">
                <KeyRound className="h-6 w-6 text-fuchsia-200" />
              </div>
              <p className="text-white font-medium">Secure password authentication</p>
            </div>

            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-white/20 backdrop-blur-md border border-white/30">
                <Fingerprint className="h-6 w-6 text-fuchsia-200" />
              </div>
              <p className="text-white font-medium">Biometric-ready login flow</p>
            </div>

            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-white/20 backdrop-blur-md border border-white/30">
                <Shield className="h-6 w-6 text-fuchsia-200" />
              </div>
              <p className="text-white font-medium">End-to-end encrypted sessions</p>
            </div>

            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-white/20 backdrop-blur-md border border-white/30">
                <LogIn className="h-6 w-6 text-fuchsia-200" />
              </div>
              <p className="text-white font-medium">Instant access to your dashboard</p>
            </div>

          </div>
        </div>

      </div>

      {/* RIGHT — LOGIN FORM */}
      <div className="flex items-center justify-center px-6 py-12 bg-violet-50">
        <Card className="w-full max-w-md rounded-3xl shadow-xl border border-violet-200 bg-white/95 backdrop-blur-md">
          
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold text-violet-800">Welcome Back</CardTitle>
            <p className="text-sm text-violet-600 mt-1">
              Log in to continue your journey.
            </p>
          </CardHeader>

          <CardContent>
            <form className="space-y-6">

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input 
                  id="email" 
                  name="email" 
                  type="email" 
                  placeholder="you@example.com"
                  className="h-11"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input 
                  id="password" 
                  name="password" 
                  type="password" 
                  placeholder="Enter your password"
                  className="h-11"
                />
              </div>

              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <input type="checkbox" className="h-4 w-4 border-violet-400 text-violet-600" />
                  <span className="text-sm text-gray-700">Remember me</span>
                </div>

                <a
                  href="/forgot-password"
                  className="text-sm font-medium text-violet-700 hover:underline"
                >
                  Forgot password?
                </a>
              </div>

              <Button className="w-full h-12 text-base rounded-xl bg-violet-700 hover:bg-violet-800 text-white transition-all flex items-center justify-center gap-2">
                Log In
                <ArrowRight className="h-4 w-4" />
              </Button>

              <p className="text-center text-sm text-violet-700">
                Don’t have an account?{" "}
                <Link href="/signup" className="font-semibold text-violet-900 hover:underline hover:font-bold">
                  Sign up
                </Link>
              </p>

            </form>
          </CardContent>

        </Card>
      </div>

    </div>
  );
}
