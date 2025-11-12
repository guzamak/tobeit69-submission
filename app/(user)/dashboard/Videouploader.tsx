
// "use client";
// import React, { useRef, useState, useEffect, useMemo } from "react";
// import { Trash2 } from "lucide-react";

// type VideoUploaderProps = {
//   maxSizeMB?: number;
//   onChange?: (file: File | null) => void;
//   accept?: string;
//   existingFileUrl?: string | null;
// };

// export default function VideoUploader({
//   maxSizeMB = 200,
//   onChange,
//   accept = "video/*",
//   existingFileUrl = null,
// }: VideoUploaderProps) {
//   const [file, setFile] = useState<File | null>(null);
//   const [error, setError] = useState<string | null>(null);
//   const [dragging, setDragging] = useState(false);
//   const inputRef = useRef<HTMLInputElement>(null);
//   const [hasDeletedExisting, setHasDeletedExisting] = useState(false);

//   const previewUrl = useMemo(() => (file ? URL.createObjectURL(file) : null), [file]);

//   useEffect(() => {
//     return () => {
//       if (file && previewUrl) URL.revokeObjectURL(previewUrl);
//     };
//   }, [file, previewUrl]);

//   function readableFileSize(bytes: number) {
//     if (bytes < 1024) return `${bytes} B`;
//     if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
//     return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
//   }

//   function validateAndSet(newFile: File) {
//     if (newFile.size > maxSizeMB * 1024 * 1024) {
//       setError(`ขนาดไฟล์เกิน ${maxSizeMB} MB`);
//       return;
//     }
//     setError(null);
//     setFile(newFile);
//     setHasDeletedExisting(true);
//     onChange?.(newFile);
//   }

//   function handleFilesSelected(e: React.ChangeEvent<HTMLInputElement>) {
//     const selected = e.target.files?.[0] || null;
//     if (!selected) return;
//     validateAndSet(selected);
//     e.target.value = "";
//   }

//   function handleDrop(e: React.DragEvent<HTMLLabelElement>) {
//     e.preventDefault();
//     setDragging(false);
//     const dropped = e.dataTransfer?.files[0];
//     if (dropped) validateAndSet(dropped);
//   }

//   function removeFile() {
//     setFile(null);
//     setError(null);
//     onChange?.(null);
//   }

//   return (
//     <div className="text-chart-4 font-kmitl-2020 text-sm">
//       {/* Upload area */}
//       <label
//         htmlFor="video-input"
//         className="cursor-pointer"
//         onDragOver={(e) => {
//           e.preventDefault();
//           setDragging(true);
//         }}
//         onDragEnter={(e) => {
//           e.preventDefault();
//           setDragging(true);
//         }}
//         onDragLeave={(e) => {
//           e.preventDefault();
//           setDragging(false);
//         }}
//         onDrop={handleDrop}
//       >
//         <input
//           id="video-input"
//           ref={inputRef}
//           type="file"
//           accept={accept}
//           className="hidden"
//           onChange={handleFilesSelected}
//         />
//         <div
//           className={`flex flex-col items-center gap-1 border-dashed py-4 rounded-lg border-chart-3 border transition ${
//             dragging ? "bg-chart-3/20" : "bg-chart-2"
//           }`}
//         >
//           <p className="text-xs">
//             ลากไฟล์วิดีโอมาใส่ หรือ{" "}
//             <span className="font-medium text-blue-500/50">
//               คลิกเพื่อเลือกไฟล์ (.mp4, .mov)
//             </span>
//           </p>
//           <p className="text-[11px] text-chart-5">สูงสุด {maxSizeMB} MB</p>
//         </div>
//       </label>

//       {!hasDeletedExisting && existingFileUrl && (
//         <div className="mt-2">
//           <p className="text-xs text-chart-4 mb-1">ไฟล์วิดีโอปัจจุบัน</p>
//           <div className="flex flex-col gap-1 bg-chart-2 rounded-lg border border-chart-3 p-2">
//             <video
//               src={existingFileUrl}
//               controls
//               className="rounded-md w-full max-h-36"
//             />
//             <a
//               href={existingFileUrl}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="text-xs truncate hover:underline"
//             >
//               {existingFileUrl.split("/").pop()}
//             </a>
//           </div>
//         </div>
//       )}

//       {file && (
//         <div className="mt-2">
//           <p className="text-xs text-chart-4 mb-1">ไฟล์ใหม่</p>
//           <div className="flex flex-col gap-1 bg-chart-2 rounded-lg border border-chart-3 p-2">
//             {previewUrl && (
//               <video
//                 src={previewUrl}
//                 controls
//                 className="rounded-md w-full max-h-36"
//               />
//             )}
//             <div className="flex items-center justify-between">
//               <div className="min-w-0 flex flex-col">
//                 <p className="text-xs truncate">{file.name}</p>
//                 <span className="text-[11px] text-chart-1">
//                   ({readableFileSize(file.size)})
//                 </span>
//               </div>
//               <button
//                 type="button"
//                 onClick={removeFile}
//                 className="text-xs text-red-500/45 hover:text-red-500 transition"
//               >
//                 <Trash2 size={14} />
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {!file && !existingFileUrl && (
//         <p className="text-xs text-red-500/45 mt-2">ยังไม่มีไฟล์วิดีโอที่เลือก</p>
//       )}

//       {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
//     </div>
//   );
// }
