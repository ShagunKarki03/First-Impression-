"use client";

import Link from "next/link";
import { useState } from "react";
import { AuthLayout } from "@/components/AuthLayout";
import { GoogleSignInButton } from "@/components/GoogleSignInButton";
import { GuestOnly } from "@/components/GuestOnly";
import { SignUpForm } from "@/components/SignUpForm";
import { useAuth } from "@/context/AuthProvider";

export default function SignUpPage() {
  const { authError } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const displayError = error ?? authError;

  return (
    <GuestOnly>
      <AuthLayout title="Create account" subtitle="Join First Impression">
        <div className="space-y-6">
          <GoogleSignInButton label="Sign up with Google" onError={setError} />

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-card-border" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted">or</span>
            </div>
          </div>

          <SignUpForm onError={setError} />

          {displayError && (
            <p className="rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-400 ring-1 ring-red-500/20">
              {displayError}
            </p>
          )}

          <p className="text-center text-sm text-muted">
            Already have an account?{" "}
            <Link href="/login" className="text-accent hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </AuthLayout>
    </GuestOnly>
  );
}
