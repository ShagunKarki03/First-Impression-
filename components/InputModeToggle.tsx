"use client";

import type { InputMode } from "@/lib/types";

interface InputModeToggleProps {
  mode: InputMode;
  onChange: (mode: InputMode) => void;
  disabled?: boolean;
}

export function InputModeToggle({ mode, onChange, disabled }: InputModeToggleProps) {
  return (
    <div className="flex rounded-xl bg-card p-1 ring-1 ring-card-border">
      <button
        type="button"
        disabled={disabled}
        onClick={() => onChange("photo")}
        className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-medium transition-all ${
          mode === "photo"
            ? "bg-accent text-white shadow-lg shadow-accent/25"
            : "text-muted hover:text-foreground"
        }`}
      >
        Upload Photo
      </button>
      <button
        type="button"
        disabled={disabled}
        onClick={() => onChange("text")}
        className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-medium transition-all ${
          mode === "text"
            ? "bg-accent text-white shadow-lg shadow-accent/25"
            : "text-muted hover:text-foreground"
        }`}
      >
        Describe Yourself
      </button>
    </div>
  );
}
