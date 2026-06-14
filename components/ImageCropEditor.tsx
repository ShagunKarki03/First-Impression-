"use client";

import { useCallback, useState } from "react";
import Cropper, { type Area } from "react-easy-crop";
import { getCroppedImg } from "@/lib/crop-image";

interface ImageCropEditorProps {
  imageSrc: string;
  onApply: (croppedImage: string) => void;
  onCancel: () => void;
  disabled?: boolean;
}

export function ImageCropEditor({
  imageSrc,
  onApply,
  onCancel,
  disabled,
}: ImageCropEditorProps) {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);
  const [applying, setApplying] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onCropComplete = useCallback((_: Area, pixels: Area) => {
    setCroppedAreaPixels(pixels);
  }, []);

  async function handleApply() {
    if (!croppedAreaPixels || applying || disabled) return;

    setApplying(true);
    setError(null);

    try {
      const cropped = await getCroppedImg(imageSrc, croppedAreaPixels);
      onApply(cropped);
    } catch {
      setError("Could not crop image. Please try again.");
    } finally {
      setApplying(false);
    }
  }

  return (
    <div className="space-y-4">
      <div className="relative h-72 overflow-hidden rounded-2xl bg-black ring-1 ring-card-border sm:h-80">
        <Cropper
          image={imageSrc}
          crop={crop}
          zoom={zoom}
          aspect={1}
          onCropChange={setCrop}
          onZoomChange={setZoom}
          onCropComplete={onCropComplete}
          objectFit="contain"
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted">Zoom</span>
          <span className="text-muted">{zoom.toFixed(1)}x</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            disabled={disabled || applying || zoom <= 1}
            onClick={() => setZoom((z) => Math.max(1, +(z - 0.1).toFixed(1)))}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-card text-lg ring-1 ring-card-border hover:bg-card-hover disabled:opacity-40"
            aria-label="Zoom out"
          >
            −
          </button>
          <input
            type="range"
            min={1}
            max={3}
            step={0.1}
            value={zoom}
            disabled={disabled || applying}
            onChange={(e) => setZoom(Number(e.target.value))}
            className="h-2 w-full cursor-pointer appearance-none rounded-full bg-card-border accent-accent"
          />
          <button
            type="button"
            disabled={disabled || applying || zoom >= 3}
            onClick={() => setZoom((z) => Math.min(3, +(z + 0.1).toFixed(1)))}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-card text-lg ring-1 ring-card-border hover:bg-card-hover disabled:opacity-40"
            aria-label="Zoom in"
          >
            +
          </button>
        </div>
        <p className="text-center text-xs text-muted">
          Drag to reposition · pinch or use slider to zoom
        </p>
      </div>

      {error && <p className="text-sm text-red-400">{error}</p>}

      <div className="flex gap-3">
        <button
          type="button"
          disabled={disabled || applying}
          onClick={onCancel}
          className="flex-1 rounded-xl px-4 py-3 text-sm font-medium text-muted ring-1 ring-card-border transition-colors hover:bg-card hover:text-foreground disabled:opacity-50"
        >
          Choose different photo
        </button>
        <button
          type="button"
          disabled={disabled || applying || !croppedAreaPixels}
          onClick={handleApply}
          className="flex-1 rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/25 hover:bg-accent-hover disabled:opacity-50"
        >
          {applying ? "Applying..." : "Apply crop"}
        </button>
      </div>
    </div>
  );
}
