"use client";

interface TextDescriptionProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

const PLACEHOLDER =
  "I'm the friend who always has snacks, listens to indie playlists, and looks like I know a secret coffee shop in every city...";

export function TextDescription({ value, onChange, disabled }: TextDescriptionProps) {
  const count = value.trim().length;
  const isValid = count >= 50 && count <= 500;

  return (
    <div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        placeholder={PLACEHOLDER}
        rows={6}
        maxLength={500}
        className="w-full resize-none rounded-2xl bg-card px-4 py-4 text-foreground ring-1 ring-card-border placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-accent disabled:opacity-50"
      />
      <div className="mt-2 flex justify-between text-sm">
        <span className={isValid ? "text-emerald-400" : "text-muted"}>
          {count < 50 ? `${50 - count} more characters needed` : "Looking good!"}
        </span>
        <span className="text-muted">{count}/500</span>
      </div>
    </div>
  );
}
