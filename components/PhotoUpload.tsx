"use client";

import { useCallback, useRef, useState } from "react";
import { ImageCropEditor } from "@/components/ImageCropEditor";
import { ACCEPTED_IMAGE_TYPES, MAX_IMAGE_BYTES } from "@/lib/validation";

interface PhotoUploadProps {
  image: string | null;
  onImageChange: (image: string | null) => void;
  disabled?: boolean;
}

export function PhotoUpload({ image, onImageChange, disabled }: PhotoUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sourceImage, setSourceImage] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  const resetUpload = useCallback(() => {
    setSourceImage(null);
    setIsEditing(false);
    setError(null);
    onImageChange(null);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }, [onImageChange]);

  const processFile = useCallback((file: File) => {
    setError(null);

    if (!ACCEPTED_IMAGE_TYPES.includes(file.type as (typeof ACCEPTED_IMAGE_TYPES)[number])) {
      setError("Please upload a JPEG, PNG, or WebP image.");
      return;
    }

    if (file.size > MAX_IMAGE_BYTES) {
      setError("Image must be 4MB or smaller.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setSourceImage(reader.result);
        setIsEditing(true);
      }
    };
    reader.readAsDataURL(file);
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      setDragOver(false);
      if (disabled) return;
      const file = event.dataTransfer.files[0];
      if (file) processFile(file);
    },
    [disabled, processFile],
  );

  if (isEditing && sourceImage) {
    return (
      <ImageCropEditor
        imageSrc={sourceImage}
        disabled={disabled}
        onCancel={resetUpload}
        onApply={(cropped) => {
          onImageChange(cropped);
          setIsEditing(false);
          setError(null);
        }}
      />
    );
  }

  if (image) {
    return (
      <div className="space-y-3">
        <div className="relative mx-auto aspect-square max-w-sm overflow-hidden rounded-2xl ring-1 ring-card-border">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt="Your cropped photo" className="h-full w-full object-cover" />
        </div>
        <div className="flex justify-center gap-3">
          <button
            type="button"
            disabled={disabled || !sourceImage}
            onClick={() => setIsEditing(true)}
            className="rounded-xl px-4 py-2 text-sm font-medium text-muted ring-1 ring-card-border transition-colors hover:bg-card hover:text-foreground disabled:opacity-50"
          >
            Edit again
          </button>
          <button
            type="button"
            disabled={disabled}
            onClick={resetUpload}
            className="rounded-xl px-4 py-2 text-sm font-medium text-red-400 ring-1 ring-red-500/20 transition-colors hover:bg-red-500/10"
          >
            Remove
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={onDrop}
        onClick={() => !disabled && inputRef.current?.click()}
        className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-14 transition-colors ${
          dragOver
            ? "border-accent bg-accent/10"
            : "border-card-border bg-card hover:border-accent/50 hover:bg-card-hover"
        } ${disabled ? "pointer-events-none opacity-50" : ""}`}
      >
        <span className="mb-3 text-4xl">📸</span>
        <p className="text-center font-medium">Drop a photo here or click to browse</p>
        <p className="mt-1 text-center text-sm text-muted">
          JPEG, PNG, or WebP · max 4MB · crop before analyzing
        </p>
        <input
          ref={inputRef}
          type="file"
          accept={ACCEPTED_IMAGE_TYPES.join(",")}
          className="hidden"
          disabled={disabled}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) processFile(file);
          }}
        />
      </div>
      {error && <p className="mt-2 text-sm text-red-400">{error}</p>}
    </div>
  );
}
