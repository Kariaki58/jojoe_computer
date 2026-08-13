"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ImagePlus, Loader2, X } from "lucide-react";
import { uploadMedia } from "@/app/actions/admin";

interface ImageUploaderProps {
  name: string;
  folder: string;
  defaultValue?: string | null;
  label?: string;
}

/**
 * Uploads straight to Supabase Storage through a Server Action and keeps the
 * resulting public URL in a hidden input, so the surrounding form just posts a
 * string like any other field.
 */
export function ImageUploader({
  name,
  folder,
  defaultValue,
  label = "Image",
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [url, setUrl] = useState(defaultValue ?? "");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = async (file: File) => {
    setError(null);
    setPending(true);

    try {
      const form = new FormData();
      form.append("file", file);
      form.append("folder", folder);

      const result = await uploadMedia(form);
      if (!result.ok || !result.url) {
        setError(result.message ?? "Upload failed.");
        return;
      }
      setUrl(result.url);
    } catch {
      setError("Upload failed. Check your connection and try again.");
    } finally {
      setPending(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div>
      <span className="block text-[0.8125rem] font-medium text-ink">
        {label}
      </span>

      <input type="hidden" name={name} value={url} />

      <div className="mt-2 flex items-start gap-4">
        <div className="relative size-24 shrink-0 overflow-hidden rounded-[8px] border border-ink/[0.12] bg-mist">
          {url ? (
            <Image
              src={url}
              alt=""
              fill
              sizes="96px"
              className="object-cover"
            />
          ) : (
            <span className="flex size-full items-center justify-center text-silver">
              <ImagePlus
                className="size-5"
                strokeWidth={1.4}
                aria-hidden="true"
              />
            </span>
          )}

          {pending ? (
            <span className="absolute inset-0 flex items-center justify-center bg-paper/70">
              <Loader2
                className="size-5 animate-spin text-accent"
                aria-hidden="true"
              />
            </span>
          ) : null}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              disabled={pending}
              className="inline-flex h-9 items-center rounded-full border border-ink/[0.14] px-4 text-[0.8125rem] font-medium text-ink transition-colors hover:border-ink/30 disabled:opacity-50"
            >
              {url ? "Replace image" : "Upload image"}
            </button>

            {url ? (
              <button
                type="button"
                onClick={() => setUrl("")}
                className="inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-[0.8125rem] text-graphite transition-colors hover:text-ink"
              >
                <X className="size-3.5" aria-hidden="true" />
                Remove
              </button>
            ) : null}
          </div>

          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
            className="sr-only"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) void handleFile(file);
            }}
          />

          <p className="mt-2 text-[0.75rem] leading-relaxed text-silver">
            JPG, PNG, WebP, AVIF or GIF, up to 10 MB. Landscape photos look
            best.
          </p>

          {error ? (
            <p role="alert" className="mt-2 text-[0.8125rem] text-[#a32424]">
              {error}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
