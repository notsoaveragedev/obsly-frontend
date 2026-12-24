"use client";

import { useRef, useState } from "react";
import { ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { cn } from "@/lib/utils";

const ACCEPT = "image/png,image/jpeg,image/webp,image/gif";
const MAX_MB = 4;

type ImageUploadDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  shape?: "circle" | "square";
  onSave: (dataUrl: string) => void;
};

// image-only upload modal with a live preview; rejects non-images
export function ImageUploadDialog({ open, onOpenChange, title, description, shape = "circle", onSave }: ImageUploadDialogProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // clear the picked image whenever the dialog closes
  const handleOpenChange = (next: boolean) => {
    if (!next) {
      setPreview(null);
      setError(null);
    }
    onOpenChange(next);
  };

  const handleFile = (file?: File) => {
    if (!file) return;
    if (!ACCEPT.split(",").includes(file.type)) {
      setError("Choose a PNG, JPG, WebP or GIF.");
      return;
    }
    if (file.size > MAX_MB * 1024 * 1024) {
      setError(`Choose an image under ${MAX_MB} MB.`);
      return;
    }
    setError(null);
    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  const save = () => {
    if (!preview) return;
    onSave(preview);
    handleOpenChange(false);
  };

  return (
    <Modal open={open} onOpenChange={handleOpenChange} title={title} description={description}>
      <div className="flex items-center gap-5">
        <div
          className={cn(
            "grid size-24 shrink-0 place-items-center border border-border bg-muted bg-cover bg-center text-muted-foreground",
            shape === "circle" ? "rounded-full" : "rounded-2xl",
          )}
          style={preview ? { backgroundImage: `url(${preview})` } : undefined}
        >
          {!preview && <ImageIcon size={26} aria-hidden />}
        </div>
        <div className="min-w-0">
          <Button size="xl" variant="outline" onClick={() => inputRef.current?.click()}>
            {preview ? "Choose another" : "Choose an image"}
          </Button>
          <p className="mt-2 text-sm text-muted-foreground">PNG, JPG, WebP or GIF, up to {MAX_MB} MB</p>
          <input ref={inputRef} type="file" aria-label="Image" accept={ACCEPT} className="hidden" onChange={(e) => handleFile(e.target.files?.[0])} />
        </div>
      </div>
      {error && (
        <p role="alert" className="mt-4 text-sm font-medium text-danger">
          {error}
        </p>
      )}
      <div className="mt-6 flex justify-end gap-2">
        <Button size="xl" variant="secondary" onClick={() => handleOpenChange(false)}>
          Cancel
        </Button>
        <Button size="xl" disabled={!preview} onClick={save}>
          Save image
        </Button>
      </div>
    </Modal>
  );
}
