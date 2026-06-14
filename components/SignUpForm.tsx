"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { signUpWithEmail } from "@/lib/firebase/auth-actions";
import { getAuthErrorMessage } from "@/lib/firebase/auth-errors";

interface SignUpFormProps {
  onError: (message: string) => void;
}

export function SignUpForm({ onError }: SignUpFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    onError("");

    if (password.length < 6) {
      onError("Password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      onError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      await signUpWithEmail(email, password);
      router.replace("/");
    } catch (error) {
      onError(getAuthErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
          Email
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="w-full rounded-xl border border-card-border bg-background px-4 py-3 text-sm outline-none ring-accent/50 transition-shadow focus:ring-2"
        />
      </div>

      <div>
        <label htmlFor="password" className="mb-1.5 block text-sm font-medium">
          Password
        </label>
        <input
          id="password"
          type="password"
          autoComplete="new-password"
          required
          minLength={6}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="w-full rounded-xl border border-card-border bg-background px-4 py-3 text-sm outline-none ring-accent/50 transition-shadow focus:ring-2"
        />
        <p className="mt-1 text-xs text-muted">At least 6 characters</p>
      </div>

      <div>
        <label htmlFor="confirmPassword" className="mb-1.5 block text-sm font-medium">
          Confirm password
        </label>
        <input
          id="confirmPassword"
          type="password"
          autoComplete="new-password"
          required
          minLength={6}
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          className="w-full rounded-xl border border-card-border bg-background px-4 py-3 text-sm outline-none ring-accent/50 transition-shadow focus:ring-2"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "Creating account..." : "Create account"}
      </button>
    </form>
  );
}
