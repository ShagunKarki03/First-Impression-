"use client";

import Link from "next/link";
import { useState } from "react";
import { AuthLayout } from "@/components/AuthLayout";
import { GoogleSignInButton } from "@/components/GoogleSignInButton";
import { GuestOnly } from "@/components/GuestOnly";
import { LoginForm } from "@/components/LoginForm";
import { useAuth } from "@/context/AuthProvider";

export default function LoginPage() {
  const { authError } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const displayError = error ?? authError;

  return (
    <GuestOnly>
      <AuthLayout title="Welcome back" subtitle="Sign in to read your vibe">
        <div className="space-y-6">
          <GoogleSignInButton onError={setError} />

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-card-border" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted">or</span>
            </div>
          </div>

          <LoginForm onError={setError} />

          {displayError && (
            <p className="rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-400 ring-1 ring-red-500/20">
              {displayError}
            </p>
          )}

          <div className="space-y-2 text-center text-sm text-muted">
            <p>
              No account?{" "}
              <Link href="/signup" className="text-accent hover:underline">
                Sign up
              </Link>
            </p>
            <p>
              <Link href="/forgot-password" className="text-accent hover:underline">
                Forgot password?
              </Link>
            </p>
          </div>
        </div>
      </AuthLayout>
    </GuestOnly>
  );
}
