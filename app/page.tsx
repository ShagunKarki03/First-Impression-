"use client";

import { useState } from "react";
import { AnalyzeButton } from "@/components/AnalyzeButton";
import { AuthGuard } from "@/components/AuthGuard";
import { InputModeToggle } from "@/components/InputModeToggle";
import { LoadingState } from "@/components/LoadingState";
import { PhotoUpload } from "@/components/PhotoUpload";
import { ResultsGrid } from "@/components/ResultsGrid";
import { TextDescription } from "@/components/TextDescription";
import { UserMenu } from "@/components/UserMenu";
import { useAuth } from "@/context/AuthProvider";
import type { AnalysisResult, InputMode } from "@/lib/types";

type AppState = "idle" | "loading" | "results" | "error";

export default function Home() {
  const { getIdToken } = useAuth();
  const [mode, setMode] = useState<InputMode>("photo");
  const [image, setImage] = useState<string | null>(null);
  const [uploadKey, setUploadKey] = useState(0);
  const [description, setDescription] = useState("");
  const [appState, setAppState] = useState<AppState>("idle");
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const isLoading = appState === "loading";
  const canSubmit =
    mode === "photo"
      ? Boolean(image)
      : description.trim().length >= 50 && description.trim().length <= 500;

  async function handleAnalyze() {
    if (!canSubmit || isLoading) return;

    setAppState("loading");
    setError(null);

    try {
      const idToken = await getIdToken();
      if (!idToken) {
        throw new Error("Please sign in again.");
      }

      const body =
        mode === "photo"
          ? { type: "photo" as const, image: image! }
          : { type: "text" as const, description: description.trim() };

      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify(body),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error ?? "Something went wrong");
      }

      setResult(data);
      setAppState("results");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setAppState("error");
    }
  }

  function handleTryAgain() {
    setAppState("idle");
    setResult(null);
    setError(null);
    setImage(null);
    setDescription("");
    setUploadKey((key) => key + 1);
  }

  return (
    <AuthGuard>
      <main className="mx-auto flex min-h-full w-full max-w-2xl flex-1 flex-col px-4 py-10 sm:px-6 sm:py-16">
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm font-medium uppercase tracking-widest text-accent">
            First Impression
          </p>
          <UserMenu />
        </div>

        <header className="mb-10 text-center">
          <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
            What vibe do you give off?
          </h1>
          <p className="mx-auto mt-4 max-w-md text-muted">
            Upload a photo or describe yourself — we will guess your movie character, career, aesthetic, and more.
          </p>
        </header>

        {appState === "loading" && <LoadingState />}

        {appState === "results" && result && (
          <ResultsGrid result={result} onTryAgain={handleTryAgain} />
        )}

        {(appState === "idle" || appState === "error") && (
          <div className="space-y-6">
            <InputModeToggle mode={mode} onChange={setMode} disabled={isLoading} />

            {mode === "photo" ? (
              <PhotoUpload key={uploadKey} image={image} onImageChange={setImage} disabled={isLoading} />
            ) : (
              <TextDescription
                value={description}
                onChange={setDescription}
                disabled={isLoading}
              />
            )}

            {error && (
              <p className="rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-400 ring-1 ring-red-500/20">
                {error}
              </p>
            )}

            <AnalyzeButton
              onClick={handleAnalyze}
              disabled={!canSubmit}
              loading={isLoading}
            />
          </div>
        )}
      </main>
    </AuthGuard>
  );
}
