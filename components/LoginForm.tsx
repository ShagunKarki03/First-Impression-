"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { signInWithEmail } from "@/lib/firebase/auth-actions";
import { getAuthErrorMessage } from "@/lib/firebase/auth-errors";

interface LoginFormProps {
  onError: (message: string) => void;
}

export function LoginForm({ onError }: LoginFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    onError("");

    try {
      await signInWithEmail(email, password);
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
          autoComplete="current-password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="w-full rounded-xl border border-card-border bg-background px-4 py-3 text-sm outline-none ring-accent/50 transition-shadow focus:ring-2"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}
