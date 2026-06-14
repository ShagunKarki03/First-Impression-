"use client";

import Link from "next/link";

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
  return (
    <main className="mx-auto flex min-h-full w-full max-w-md flex-1 flex-col justify-center px-4 py-10 sm:px-6">
      <div className="mb-8 text-center">
        <Link href="/" className="mb-2 inline-block text-sm font-medium uppercase tracking-widest text-accent">
          First Impression
        </Link>
        <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
        <p className="mt-3 text-muted">{subtitle}</p>
      </div>

      <div className="rounded-2xl border border-card-border bg-card p-6 shadow-xl sm:p-8">
        {children}
      </div>
    </main>
  );
}
