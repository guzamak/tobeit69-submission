"use client";
import React, { useRef, useState, useEffect, useMemo } from "react";
import { Trash2 } from "lucide-react";

type PDFUploaderProps = {
  maxSizeMB?: number;
  onChange?: (file: File | null) => void;
  accept?: string;
  existingFileUrl?: string | null;
};

export default function PDFUploader({
  maxSizeMB = 10,
  onChange,
  accept = "application/pdf",
  existingFileUrl = null,
}: PDFUploaderProps) {
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const [hasDeletedExisting, setHasDeletedExisting] = useState(false);

  const previewUrl = useMemo(() => {
    if (!file) return null;
    return URL.createObjectURL(file);
  }, [file]);

  useEffect(() => {
    return () => {
      if (file && previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [file, previewUrl]);

  function readableFileSize(bytes: number) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  function validateAndSet(newFile: File) {
    if (newFile.size > maxSizeMB * 1024 * 1024) {
      setError(`ขนาดไฟล์เกิน ${maxSizeMB} MB`);
      return;
    }
    setError(null);
    setFile(newFile);
    setHasDeletedExisting(false);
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
    setError(null);
    onChange?.(null);
  }

  return (
    <div className="text-chart-4 font-kmitl-2020">
      {/* Upload area */}
      <label
        htmlFor="pdf-input"
        className="cursor-pointer"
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
        <div
          className={`flex flex-col items-center gap-2 border-dashed py-10 rounded-xl border-chart-3 border ${
            dragging ? "bg-chart-3/20" : "bg-chart-2"
          }`}
        >
          <p className="text-sm">
            ลากไฟล์มาใส่ หรือ{" "}
            <span className="font-medium text-blue-500/50">
              คลิกเพื่อเลือกไฟล์ (.pdf)
            </span>
          </p>
          <p className="text-xs text-chart-5">สูงสุด {maxSizeMB} MB</p>
        </div>
      </label>

      {!hasDeletedExisting && existingFileUrl && (
        <div className="mt-4">
          <p className="text-sm text-chart-4 mb-1">ไฟล์ที่อัปโหลดปัจจุบัน</p>
          <div className="flex items-center justify-between bg-chart-2 rounded-xl border-chart-3 border gap-4 p-3">
            <a
              href={existingFileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm truncate hover:underline"
            >
              {existingFileUrl.split("/").pop()}
            </a>
            <span className="text-xs text-chart-1">(ไฟล์อัปโหลดปัจจุบัน)</span>
          </div>
        </div>
      )}

      {file && (
        <div className="mt-4">
          <p className="text-sm text-chart-4 mb-1">ไฟล์ใหม่</p>
          <div className="flex items-center justify-between bg-chart-2 rounded-xl border-chart-3 border gap-4 p-3">
            <div className="min-w-0 flex flex-col">
              <a
                href={previewUrl || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm truncate hover:underline"
              >
                {file.name}
              </a>
              <span className="text-xs text-chart-1">
                ({readableFileSize(file.size)})
              </span>
            </div>
            <button
              type="button"
              onClick={removeFile}
              className="text-sm text-red-500/45 hover:underline cursor-pointer"
            >
              <Trash2 />
            </button>
          </div>
        </div>
      )}

      {!file && !existingFileUrl && (
        <p className="text-sm text-red-500/45 mt-4">ยังไม่มีไฟล์ที่เลือก</p>
      )}

      {error && <p className="text-sm text-red-600 mt-2">{error}</p>}
    </div>
  );
}
