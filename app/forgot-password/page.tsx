"use client";

import Link from "next/link";
import { AuthLayout } from "@/components/AuthLayout";
import { ForgotPasswordForm } from "@/components/ForgotPasswordForm";
import { GuestOnly } from "@/components/GuestOnly";

export default function ForgotPasswordPage() {
  return (
    <GuestOnly>
      <AuthLayout title="Reset password" subtitle="We will email you a reset link">
        <div className="space-y-6">
          <ForgotPasswordForm />

          <p className="text-center text-sm text-muted">
            <Link href="/login" className="text-accent hover:underline">
              Back to sign in
            </Link>
          </p>
        </div>
      </AuthLayout>
    </GuestOnly>
  );
}
