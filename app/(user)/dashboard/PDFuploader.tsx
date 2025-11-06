"use client";
import React, { useRef, useState, useEffect } from "react";
import { Trash2 } from "lucide-react";

type PDFUploaderProps = {
  maxSizeMB?: number;
  onUpload?: (file: File) => Promise<void>;
  onChange?: (file: File | null) => void;
  accept?: string;
  existingFileUrl?: string | null;
};

export default function PDFUploader({
  maxSizeMB = 10,
  onUpload,
  onChange,
  accept = "application/pdf",
  existingFileUrl = null,
}: PDFUploaderProps) {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  // If an existing file URL is provided, set its name
  useEffect(() => {
    if (existingFileUrl) {
      const parts = existingFileUrl.split("/");
      setFileName(parts[parts.length - 1]);
      setPreviewUrl(existingFileUrl);
    }
  }, [existingFileUrl]);

  // When a new file is uploaded, create a Blob URL
  useEffect(() => {
    if (file) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      return () => URL.revokeObjectURL(url);
    }
  }, [file]);

  function readableFileSize(bytes: number) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  function validateAndSet(newFile: File) {
    setFile(newFile);
    setFileName(newFile.name);
    onChange?.(newFile);
  }

  function handleFilesSelected(e: React.ChangeEvent<HTMLInputElement>) {
    const selected = e.target.files?.[0] || null;
    if (!selected) return;
    validateAndSet(selected);
    e.target.value = "";
  }

  function handleDrop(e: React.DragEvent<HTMLLabelElement>) {
    e.preventDefault();
    setDragging(false);
    const dropped = e.dataTransfer?.files[0];
    if (dropped) validateAndSet(dropped);
  }

  function removeFile() {
    setFile(null);
    setFileName(null);
    setError(null);
    setPreviewUrl(existingFileUrl || null);
    onChange?.(null);
  }

  return (
    <div className="text-chart-4 font-kmitl-2020">
      <label
        htmlFor="pdf-input"
        className={"cursor-pointer"}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragEnter={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={(e) => {
          e.preventDefault();
          setDragging(false);
        }}
        onDrop={handleDrop}
      >

        <input
          id="pdf-input"
          ref={inputRef}
          type="file"
          accept={accept}
          className="hidden"
          onChange={handleFilesSelected}
        />
        <div className="flex flex-col items-center gap-2 bg-chart-2 border-dashed py-10 rounded-xl border-chart-3 border">
          
          <p className="text-sm ">
            ลากไฟล์มาใส่, or {""}
            <span className="font-medium text-blue-500/50">
              คลิกเพื่อเลือกไฟล์
            </span>
          </p>
          <p className="text-xs text-chart-5">สูงสุด {maxSizeMB} MB</p>
        </div>
      </label>

      <div className="mt-4">
        {!file && !fileName ? (
          <p className="text-sm text-red-500/45">No file selected</p>
        ) : (
          <div className="flex items-center justify-between bg-chart-2 rounded-xl border-chart-3 border gap-4 p-3 ">
            <div className="min-w-0 flex flex-col">
              {previewUrl ? (
                <a
                  href={previewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm truncate hover:underline"
                >
                  {fileName}
                </a>
              ) : (
                <p className="text-sm font-medium truncate">{fileName}</p>
              )}
              {file && (
                <span className="text-xs text-chart-1">
                  ({readableFileSize(file.size)})
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={removeFile}
              className="text-sm text-red-500/45 hover:underline cursor-pointer"
              aria-label={`Remove ${fileName}`}
            >
              <Trash2 />
            </button>
          </div>
        )}
        {error && <p className="text-sm text-red-600 mt-2">{error}</p>}
      </div>
    </div>
  );
}
