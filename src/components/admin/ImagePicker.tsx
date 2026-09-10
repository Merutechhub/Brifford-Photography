"use client";

import { useState, useRef, useCallback, useTransition, DragEvent, ClipboardEvent } from "react";
import Image from "next/image";
import {
  Link2, Upload, Globe, X, CheckCircle2, XCircle, Loader2,
  ImageIcon, FolderOpen, ClipboardPaste,
} from "lucide-react";
import { uploadImageFile, fetchAndUploadUrl } from "@/actions/upload";
import { uploadToSupabase } from "@/lib/supabaseUpload";

export interface ImagePickerProps {
  /** Current image URL value */
  value: string;
  /** Called when the image URL changes */
  onChange: (url: string) => void;
  /** Optional label shown above the picker */
  label?: string;
  /** Aspect ratio class, e.g. "aspect-video" | "aspect-square" | "aspect-[3/4]" */
  aspectRatio?: string;
  /** When true, uploads files directly to Supabase Storage (bypasses Vercel body limit) */
  useSupabase?: boolean;
}

type Tab = "url" | "upload" | "web";

const TABS = [
  { id: "url" as Tab, label: "Paste URL", icon: Link2 },
  { id: "upload" as Tab, label: "Upload File", icon: Upload },
  { id: "web" as Tab, label: "From Web", icon: Globe },
];

export default function ImagePicker({
  value,
  onChange,
  label,
  aspectRatio = "aspect-video",
  useSupabase = false,
}: ImagePickerProps) {
  const [activeTab, setActiveTab] = useState<Tab>("url");
  const [urlInput, setUrlInput] = useState(value || "");
  const [webUrlInput, setWebUrlInput] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; msg: string } | null>(null);
  const [isPending, startTransition] = useTransition();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const dropZoneRef = useRef<HTMLDivElement>(null);

  const showFeedback = (type: "success" | "error", msg: string) => {
    setFeedback({ type, msg });
    setTimeout(() => setFeedback(null), 5000);
  };

  // ── Upload a File object (device or dragged from web) ──────────────────────
  const uploadFile = useCallback(
    (file: File) => {
      if (file.size > 50 * 1024 * 1024) {
        showFeedback("error", "File is too large. Maximum size is 50 MB.");
        return;
      }

      startTransition(async () => {
        let result: { url?: string; error?: string };

        if (useSupabase) {
          // Direct browser → Supabase Storage upload (bypasses Vercel body limit)
          result = await uploadToSupabase(file);
        } else {
          // Server action upload (works on localhost, limited on Vercel)
          const fd = new FormData();
          fd.append("file", file);
          result = await uploadImageFile(fd);
        }

        if (result.error) {
          showFeedback("error", result.error);
        } else if (result.url) {
          onChange(result.url);
          showFeedback("success", "Image uploaded!");
        }
      });
    },
    [onChange, useSupabase]
  );

  // ── Fetch a remote URL and re-upload ──────────────────────────────────────
  const fetchFromUrl = useCallback(
    (url: string) => {
      if (!url) return;
      startTransition(async () => {
        const result = await fetchAndUploadUrl(url);
        if (result.error) {
          showFeedback("error", result.error);
        } else if (result.url) {
          onChange(result.url);
          setWebUrlInput("");
          showFeedback("success", "Image fetched and uploaded!");
        }
      });
    },
    [onChange]
  );

  // ── Drag-and-drop handlers ─────────────────────────────────────────────────
  const handleDragOver = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent) => {
    if (!dropZoneRef.current?.contains(e.relatedTarget as Node)) {
      setIsDragging(false);
    }
  };

  const handleDrop = useCallback(
    (e: DragEvent) => {
      e.preventDefault();
      setIsDragging(false);

      // Priority 1: actual files (device drag or Chrome drag of image)
      const files = Array.from(e.dataTransfer.files).filter((f) =>
        f.type.startsWith("image/")
      );
      if (files.length > 0) {
        uploadFile(files[0]);
        return;
      }

      // Priority 2: URL dragged from another browser tab / image element
      const uri =
        e.dataTransfer.getData("text/uri-list") ||
        e.dataTransfer.getData("text/plain");
      if (uri && uri.startsWith("http")) {
        fetchFromUrl(uri);
      } else {
        showFeedback("error", "Could not read image. Try the URL tab instead.");
      }
    },
    [uploadFile, fetchFromUrl]
  );

  // ── Clipboard paste ────────────────────────────────────────────────────────
  const handlePaste = useCallback(
    (e: ClipboardEvent) => {
      // Image blob in clipboard (e.g. screenshot, right-click → copy image)
      const items = Array.from(e.clipboardData.items);
      const imageItem = items.find((item) => item.type.startsWith("image/"));
      if (imageItem) {
        const file = imageItem.getAsFile();
        if (file) {
          uploadFile(file);
          return;
        }
      }

      // Text in clipboard — check if it's a URL
      const textItem = items.find((item) => item.type === "text/plain");
      if (textItem) {
        textItem.getAsString((text) => {
          const trimmed = text.trim();
          if (trimmed.startsWith("http")) {
            if (activeTab === "url") {
              setUrlInput(trimmed);
              onChange(trimmed);
            } else {
              setWebUrlInput(trimmed);
            }
          }
        });
      }
    },
    [onChange, activeTab, uploadFile]
  );

  const clearImage = () => {
    onChange("");
    setUrlInput("");
    setWebUrlInput("");
  };

  return (
    <div onPaste={handlePaste}>
      {label && (
        <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-1.5 block">
          {label}
        </label>
      )}

      {/* Current preview */}
      {value && (
        <div className={`relative w-full ${aspectRatio} rounded-lg overflow-hidden mb-3 group`}>
          <Image
            src={value}
            alt="Current image"
            fill
            className="object-cover"
            unoptimized
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
            <button
              onClick={clearImage}
              className="opacity-0 group-hover:opacity-100 transition-opacity w-10 h-10 rounded-full bg-red-500/80 backdrop-blur-sm flex items-center justify-center text-white hover:bg-red-600 transition-colors"
              title="Remove image"
            >
              <X size={16} />
            </button>
          </div>
          {isPending && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <Loader2 size={24} className="text-gold animate-spin" />
            </div>
          )}
        </div>
      )}

      {/* Feedback */}
      {feedback && (
        <div
          className={`flex items-center gap-2 rounded-lg border px-4 py-2 text-xs mb-3 ${
            feedback.type === "success"
              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
              : "border-red-500/30 bg-red-500/10 text-red-400"
          }`}
        >
          {feedback.type === "success" ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
          {feedback.msg}
        </div>
      )}

      {/* Tab switcher */}
      <div className="flex rounded-lg bg-surface border border-brand-border overflow-hidden mb-3">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 text-xs transition-all duration-200 ${
              activeTab === tab.id
                ? "bg-gold/10 text-gold border-b border-gold"
                : "text-brand-text-muted hover:text-brand-text"
            }`}
          >
            <tab.icon size={13} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* ── URL TAB ── */}
      {activeTab === "url" && (
        <div className="space-y-2">
          <div className="flex gap-2">
            <input
              type="url"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              onBlur={() => {
                if (urlInput.startsWith("http")) onChange(urlInput);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && urlInput.startsWith("http")) {
                  onChange(urlInput);
                }
              }}
              placeholder="Paste image URL… (or Ctrl+V)"
              className="flex-1 bg-surface-elevated border border-brand-border rounded-lg px-3 py-2 text-sm text-brand-text placeholder:text-brand-text-muted/50 focus:outline-none focus:border-gold/50 transition-colors"
            />
            {urlInput && (
              <button
                onClick={() => onChange(urlInput)}
                className="px-3 py-2 bg-gold text-[#0A0A0A] text-xs font-semibold rounded-lg hover:bg-gold-light transition-colors"
              >
                Apply
              </button>
            )}
          </div>
          <p className="text-xs text-brand-text-muted">
            <ClipboardPaste size={11} className="inline mr-1" />
            Ctrl+V anywhere in this picker to paste an image or URL from clipboard
          </p>
        </div>
      )}

      {/* ── UPLOAD TAB ── */}
      {activeTab === "upload" && (
        <div>
          {/* Hidden file input */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) uploadFile(file);
              e.target.value = "";
            }}
          />

          {/* Drop zone */}
          <div
            ref={dropZoneRef}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`relative w-full h-36 rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-2 cursor-pointer transition-all duration-300 ${
              isDragging
                ? "border-gold bg-gold/5 scale-[1.01]"
                : "border-brand-border hover:border-gold/40 hover:bg-surface-elevated"
            }`}
          >
            {isPending ? (
              <>
                <Loader2 size={28} className="text-gold animate-spin" />
                <p className="text-sm text-brand-text-muted">Uploading…</p>
              </>
            ) : isDragging ? (
              <>
                <ImageIcon size={28} className="text-gold" />
                <p className="text-sm text-gold font-medium">Drop to upload</p>
              </>
            ) : (
              <>
                <div className="w-12 h-12 rounded-full bg-surface-elevated border border-brand-border flex items-center justify-center">
                  <Upload size={20} className="text-brand-text-muted" />
                </div>
                <div className="text-center">
                  <p className="text-sm text-brand-text-secondary">
                    <span className="text-gold font-medium">Click to browse</span>
                    {" "}or drag & drop
                  </p>
                  <p className="text-xs text-brand-text-muted mt-0.5">
                    JPG, PNG, WEBP, GIF, SVG — max 50 MB
                  </p>
                </div>
              </>
            )}
          </div>

          <p className="text-xs text-brand-text-muted mt-2">
            <FolderOpen size={11} className="inline mr-1" />
            Ctrl+V anywhere to paste a copied image from clipboard
          </p>
        </div>
      )}

      {/* ── FROM WEB TAB ── */}
      {activeTab === "web" && (
        <div className="space-y-3">
          {/* Drag from browser drop zone */}
          <div
            ref={dropZoneRef}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`relative w-full h-28 rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-2 transition-all duration-300 ${
              isDragging
                ? "border-gold bg-gold/5 scale-[1.01]"
                : "border-brand-border"
            }`}
          >
            {isPending ? (
              <>
                <Loader2 size={22} className="text-gold animate-spin" />
                <p className="text-xs text-brand-text-muted">Fetching image…</p>
              </>
            ) : isDragging ? (
              <>
                <Globe size={22} className="text-gold" />
                <p className="text-sm text-gold font-medium">Drop image here</p>
              </>
            ) : (
              <>
                <Globe size={22} className="text-brand-text-muted" />
                <p className="text-xs text-brand-text-secondary text-center px-4">
                  Drag any image from a browser tab here to upload it automatically
                </p>
              </>
            )}
          </div>

          {/* OR — fetch by URL */}
          <div className="relative flex items-center gap-3">
            <div className="flex-1 h-px bg-brand-border" />
            <span className="text-xs text-brand-text-muted">or paste a web image URL</span>
            <div className="flex-1 h-px bg-brand-border" />
          </div>

          <div className="flex gap-2">
            <input
              type="url"
              value={webUrlInput}
              onChange={(e) => setWebUrlInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") fetchFromUrl(webUrlInput);
              }}
              placeholder="https://example.com/photo.jpg"
              className="flex-1 bg-surface-elevated border border-brand-border rounded-lg px-3 py-2 text-sm text-brand-text placeholder:text-brand-text-muted/50 focus:outline-none focus:border-gold/50 transition-colors"
            />
            <button
              onClick={() => fetchFromUrl(webUrlInput)}
              disabled={isPending || !webUrlInput}
              className="px-4 py-2 bg-gold text-[#0A0A0A] text-xs font-semibold rounded-lg hover:bg-gold-light transition-colors disabled:opacity-40 whitespace-nowrap"
            >
              {isPending ? <Loader2 size={14} className="animate-spin" /> : "Fetch & Upload"}
            </button>
          </div>
          <p className="text-xs text-brand-text-muted">
            The image will be downloaded and stored in your Supabase media library — no broken links.
          </p>
        </div>
      )}
    </div>
  );
}
