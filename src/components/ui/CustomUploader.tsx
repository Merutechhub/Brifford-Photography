"use client";

import { useState, useRef } from "react";
import { Upload, Loader2 } from "lucide-react";

interface UploadResult {
  url: string;
  public_id: string;
}

const compressImage = (file: File, maxWidthOrHeight: number = 2560): Promise<File> => {
  return new Promise((resolve) => {
    if (!file.type.startsWith("image/")) return resolve(file);
    
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target?.result as string;
      img.onload = () => {
        let width = img.width;
        let height = img.height;

        if (width > maxWidthOrHeight || height > maxWidthOrHeight) {
          if (width > height) {
            height = Math.round((height * maxWidthOrHeight) / width);
            width = maxWidthOrHeight;
          } else {
            width = Math.round((width * maxWidthOrHeight) / height);
            height = maxWidthOrHeight;
          }
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");
        if (!ctx) return resolve(file);

        ctx.drawImage(img, 0, 0, width, height);
        
        canvas.toBlob(
          (blob) => {
            if (blob) {
              const compressedFile = new File([blob], file.name.replace(/\.[^/.]+$/, ".jpg"), {
                type: "image/jpeg",
                lastModified: Date.now(),
              });
              // Only use compressed if it's actually smaller (it almost always is for large files)
              if (compressedFile.size < file.size) {
                resolve(compressedFile);
              } else {
                resolve(file);
              }
            } else {
              resolve(file);
            }
          },
          "image/jpeg",
          0.85
        );
      };
      img.onerror = () => resolve(file);
    };
    reader.onerror = () => resolve(file);
  });
};

interface CustomUploaderProps {
  folder: string;
  multiple?: boolean;
  onUploadComplete: (results: UploadResult[]) => void;
  buttonText?: string;
  buttonClassName?: string;
  icon?: React.ReactNode;
}

export default function CustomUploader({
  folder,
  multiple = false,
  onUploadComplete,
  buttonText = "Upload Image",
  buttonClassName = "",
  icon = <Upload size={20} />,
}: CustomUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState({ current: 0, total: 0 });
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    setError("");
    setProgress({ current: 0, total: files.length });

    try {
      // 1. Get Signature
      const res = await fetch("/api/upload/cloudinary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ folder }),
      });

      if (!res.ok) throw new Error("Failed to authenticate upload");
      
      const { signature, timestamp, api_key, cloud_name } = await res.json();
      const results: UploadResult[] = [];

      // 2. Upload files
      for (let i = 0; i < files.length; i++) {
        setProgress({ current: i + 1, total: files.length });
        
        const originalFile = files[i];
        
        // Compress the image before uploading to bypass the 10MB limit and speed up uploads
        const file = await compressImage(originalFile);
        
        const formData = new FormData();
        formData.append("file", file);
        formData.append("api_key", api_key);
        formData.append("timestamp", timestamp.toString());
        formData.append("signature", signature);
        formData.append("folder", folder);

        const uploadRes = await fetch(
          `https://api.cloudinary.com/v1_1/${cloud_name}/image/upload`,
          {
            method: "POST",
            body: formData,
          }
        );

        if (!uploadRes.ok) {
          let errorMsg = `Failed to upload ${file.name}`;
          try {
            const errData = await uploadRes.json();
            if (errData.error?.message) {
              errorMsg = errData.error.message;
            }
          } catch (e) {}
          throw new Error(errorMsg);
        }

        const data = await uploadRes.json();
        results.push({
          url: data.secure_url,
          public_id: data.public_id,
        });
      }

      onUploadComplete(results);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An error occurred during upload.");
    } finally {
      setUploading(false);
      setProgress({ current: 0, total: 0 });
      // Reset input
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div className="w-full">
      <input
        type="file"
        ref={inputRef}
        onChange={handleFileChange}
        className="hidden"
        multiple={multiple}
        accept="image/*"
      />
      
      {error && (
        <div className="mb-3 p-3 bg-red-500/10 text-red-400 rounded-lg text-sm border border-red-500/20">
          {error}
        </div>
      )}

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={uploading}
        className={`flex flex-col items-center justify-center w-full min-h-[96px] border-2 border-dashed border-brand-border rounded-lg hover:border-gold/50 hover:bg-gold/5 transition-colors text-brand-text-secondary group disabled:opacity-50 disabled:cursor-not-allowed ${buttonClassName}`}
      >
        {uploading ? (
          <>
            <Loader2 size={24} className="mb-2 text-gold animate-spin" />
            <span className="text-sm font-medium text-brand-text">
              Uploading {progress.current} of {progress.total}...
            </span>
          </>
        ) : (
          <>
            <div className="mb-2 group-hover:text-gold transition-colors">
              {icon}
            </div>
            <span className="text-sm">{buttonText}</span>
          </>
        )}
      </button>
    </div>
  );
}
