"use client";

import { useEffect, useState } from "react";

const MESSAGES = [
  "Scanning your aura...",
  "Casting you in a movie...",
  "Guessing your LinkedIn headline...",
  "Picking your Hogwarts house...",
  "Calculating main character energy...",
];

export function LoadingState() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col items-center py-20">
      <div className="relative mb-8 h-20 w-20">
        <div className="absolute inset-0 animate-ping rounded-full bg-accent/30" />
        <div className="absolute inset-2 animate-pulse rounded-full bg-accent/50" />
        <div className="absolute inset-4 flex items-center justify-center rounded-full bg-accent text-2xl">
          ✨
        </div>
      </div>
      <p className="animate-pulse text-lg font-medium text-muted">{MESSAGES[index]}</p>
    </div>
  );
}
