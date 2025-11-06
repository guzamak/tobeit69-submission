"use client";

import PDFUploader from "./PDFuploader";
import DiversifierSelect from "./DiversifierSelect";
import { useState, useEffect } from "react";
import Particles from "@/components/FxCanvas2";
import UserInfo from "./UserInfo";

export default function SubmitPage() {
  const [file, setFile] = useState<File | null>(null);
  const [github, setGithub] = useState("");
  const [diversifiers, setDiversifiers] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [existingFileUrl, setExistingFileUrl] = useState<string | null>(null);
  const [isUpdate, setIsUpdate] = useState<boolean>(false);


  useEffect(() => {
    async function loadData() {
      try {
        const res = await fetch("/api/submissions"); 
        if (!res.ok) throw new Error("Failed to fetch submission");
        const data = await res.json();
        const submission = data.submissions?.[0];

        if (submission) {
          setGithub(submission.githubUrl);
          setDiversifiers(submission.diversifier || []);
          setExistingFileUrl(submission.fileUrl);
          setIsUpdate(true)
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  async function handleSubmit() {
    if (!file && !existingFileUrl) {
      alert("Please upload a PDF file.");
      return;
    }
    if (!github) {
      alert("Please enter a GitHub URL.");
      return;
    }

    const formData = new FormData();
    if (file) {
      formData.append("file", file);
    }
    formData.append("diversifier", JSON.stringify(diversifiers));
    formData.append("githubUrl", github);

    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Submission failed");
      alert("Submitted successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to submit!");
    }
  }

  if (loading) return <p>Loading...</p>;

  return (
    <div className="relative flex min-h-dvh w-full items-center justify-center bg-linear-to-b from-chart-1/80 to-chart-1/0 text-chart-4 font-kmitl-2020">
      <div className="container h-full flex justify-center items-center gap-6 ">
  
        <div className="flex flex-col space-y-10 items-end w-full">
        <UserInfo/>        
        <div className="flex flex-col space-y-10 md:space-y-0 md:flex-row md:space-x-10 w-full">
          <div className="flex flex-col h-full space-y-6 w-full">
          
        <PDFUploader onChange={(f) => setFile(f)} existingFileUrl={existingFileUrl} />
        <label className="flex flex-col gap-2">
          <p>GitHub URL ( ไม่จำเป็น )</p>
          <input
            type="text"
            value={github}
            onChange={(e) => setGithub(e.target.value)}
            className=" p-2 rounded-md w-full bg-chart-2  border-chart-3 border focus:ring-0 focus:outline-0"
          />
        </label>
        </div>

        <DiversifierSelect onChange={(arr) => setDiversifiers(arr)} defaultValues={diversifiers} />
        </div>
        <button
          onClick={handleSubmit}
          className="text-md flex items-center justify-center gap-3 py-2 w-48 border border-chart-3
        transition cursor-pointer font-kmitl-2020 rounded-lg
        font-semibold text-chart-1 bg-chart-4 hover:scale-[101%] duration-75 ease-in"
        >
          {!isUpdate ? "ส่งข้อมูล" : "อัปเดตข้อมูล"}
        </button>
        </div>
      </div>
      <div className="absolute inset-0 z-0 pointer-events-none opacity-15">
        <Particles />
      </div>
    </div>
  );
}
