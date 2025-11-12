"use client";

import PDFUploader from "./PDFuploader";
import DiversifierSelect from "./DiversifierSelect";
import { useState, useEffect } from "react";
import Particles from "@/components/FxCanvas2";
import UserInfo from "./UserInfo";
import Toaster from "@/components/Toaster";
import { toast } from "react-toastify";
import Loading from "@/components/Loading";
import { submitSchemaNew, submitSchemaUpdate } from "@/schemas/Submit";
import { useCountDown } from "@/hooks/useCountDown";
import { warning } from "@/lib/time";
export default function SubmitPage() {
  const [file, setFile] = useState<File | null>(null);
  const [github, setGithub] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [diversifiers, setDiversifiers] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [existingFileUrl, setExistingFileUrl] = useState<string | null>(null);
  const [isUpdate, setIsUpdate] = useState<boolean>(false);
  const { days, hours, minutes, seconds } = useCountDown();

  useEffect(() => {
    async function loadData() {
      try {
        const res = await fetch("/api/submissions");
        const data = await res.json();

        if (!res.ok || !data.success) {
          throw new Error(data.error || "โหลดข้อมูลไม่สำเร็จ");
        }

        const submission = data.submission;

        if (submission) {
          setGithub(submission.githubUrl || "");
          setWebsiteUrl(submission.websiteUrl|| "");
          setVideoUrl(submission.videoUrl|| "");
          setDiversifiers(submission.diversifier || []);
          setExistingFileUrl(submission.fileUrl || null);
          setIsUpdate(true);
        } else {
          setIsUpdate(false);
        }
      } catch (err) {
        console.error("Load error:", err);
        toast.error("ไม่สามารถโหลดข้อมูลได้");
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  async function handleSubmit() {
    const schema = existingFileUrl ? submitSchemaUpdate : submitSchemaNew;
    const result = schema.safeParse({
      file,
      diversifier: diversifiers,
      githubUrl: github,
      websiteUrl: websiteUrl,
      videoUrl: videoUrl,
    });

    if (!result.success) {
      toast.error(result.error.issues[0].message);
      return;
    }

    const formData = new FormData();
    if (file) formData.append("file", file);
    formData.append("diversifier", JSON.stringify(diversifiers));
    if (github) formData.append("githubUrl", github);
    if (websiteUrl) formData.append("websiteUrl",websiteUrl);
    if (videoUrl) formData.append("videoUrl",videoUrl);

    try {
      setSubmitting(true);
      const res = await fetch("/api/submissions", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok || data.error) {
        toast.error(data.error || "เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง");
        return;
      }

      if (Date.now() >= warning ){
        toast.info("ส่งเกินเวลา จะมีการพิจารณาตามความเหมาะสม");
      }
      toast.success("บันทึกสำเร็จ!");
      setIsUpdate(true);
      if (data.submission?.fileUrl) setExistingFileUrl(data.submission.fileUrl);
    } catch (err) {
      console.error(err);
      toast.error("ส่งข้อมูลไม่สำเร็จ");
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <Loading />;

  return (
    <div className="relative flex min-h-dvh w-full items-center justify-center bg-linear-to-b from-chart-1/80 to-chart-1/0 text-chart-4 font-kmitl-2020">
      <Toaster />
      <div className="container h-full flex justify-center items-center gap-6">
        <div className="flex flex-col space-y-10 items-end w-full">
          <UserInfo />
          <div className="flex flex-col space-y-10 md:space-y-0 md:flex-row md:space-x-6 lg:space-x-10 w-full">
            <div className="flex flex-col h-full space-y-6 w-full">
              <div>
                  <p className="text-red-500/50">**หลังบันทึกข้อมูล ลองรีเฟรชเพื่่อเช็คข้อมูล</p>
                  <p className="text-red-500/50 text-sm">**หากส่งหรืออัปเดตเกินเวลาที่กำหนด จะมีการพิจารณาตามความเหมาะสม</p>
              </div>
              <p className="font-js-chusri">
                  เหลือเวลา : {days} วัน {hours} ชั่วโมง {minutes} นาที {seconds} วินาที
              </p>
              <PDFUploader onChange={(f) => setFile(f)} existingFileUrl={existingFileUrl} />
              <label className="flex flex-col gap-2">
                <p>GitHub URL (ไม่จำเป็น)</p>
                <input
                  type="text"
                  value={github}
                  onChange={(e) => setGithub(e.target.value)}
                  className="p-2 rounded-md w-full bg-chart-2 border-chart-3 border focus:ring-0 focus:outline-0"
                />
              </label>
              <label className="flex flex-col gap-2">
                <p>ลิงค์เว็บไซต์ (ไม่จำเป็น)</p>
                <input
                  type="text"
                  value={websiteUrl}
                  onChange={(e) => setWebsiteUrl(e.target.value)}
                  className="p-2 rounded-md w-full bg-chart-2 border-chart-3 border focus:ring-0 focus:outline-0"
                />
              </label>
              <label className="flex flex-col gap-2">
                <p>ลิงค์วิดีโอ ( Youtube )  (ไม่จำเป็น)</p>
                <input
                  type="text"
                  value={videoUrl}
                  onChange={(e) => setVideoUrl(e.target.value)}
                  className="p-2 rounded-md w-full bg-chart-2 border-chart-3 border focus:ring-0 focus:outline-0"
                />
              </label>
            </div>

            <DiversifierSelect
              onChange={(arr) => setDiversifiers(arr)}
              defaultValues={diversifiers}
            />
          </div>

          <button
            onClick={handleSubmit}
            disabled={submitting}
            className={`text-md flex items-center justify-center gap-3 py-2 w-48 border border-chart-3
              transition cursor-pointer font-kmitl-2020 rounded-lg
              font-semibold text-chart-1 bg-chart-4 hover:scale-[101%] duration-75 ease-in
              ${submitting ? "opacity-60 cursor-not-allowed" : ""}`}
          >
            {submitting
              ? "กำลังส่งข้อมูล ..."
              : !isUpdate
              ? "ส่งข้อมูล"
              : "อัปเดตข้อมูล"}
          </button>
        </div>
      </div>
      <div className="absolute inset-0 z-0 pointer-events-none opacity-15">
        <Particles />
      </div>
    </div>
  );
}