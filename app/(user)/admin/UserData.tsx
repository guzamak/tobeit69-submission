"use client";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import Toaster from "@/components/Toaster";
import Loading from "@/components/Loading";
import {
  Users,
  FileText,
  Github,
  Calendar,
  Sparkles,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { warning } from "@/lib/time";

type Submission = {
  id: string;
  fileUrl: string;
  githubUrl: string | null;
  websiteUrl: string | null;
  videoUrl: string | null;
  diversifier: string[];
  createdAt: string;
  updatedAt: string;
};

type User = {
  id: string;
  username: string;
  role: string | null;
};

type Group = {
  id: string;
  name: string;
  createdAt: string;
  users: User[];
  submission: Submission | null;
};

export default function GroupData() {
  const [groups, setGroups] = useState<Group[]>([]);
  const [loading, setLoading] = useState(true);
  const [openGroupId, setOpenGroupId] = useState<string | null>(null);

  useEffect(() => {
    async function fetchGroups() {
      try {
        const res = await fetch("/api/admin/groups");
        const data = await res.json();

        if (!res.ok || !data.success) {
          toast.error(data.error || "ไม่สามารถโหลดข้อมูลกลุ่มได้");
          return;
        }

        setGroups(data.data || []);
      } catch (err) {
        console.error(err);
        toast.error("เกิดข้อผิดพลาดในการโหลดข้อมูล");
      } finally {
        setLoading(false);
      }
    }

    fetchGroups();
  }, []);

  if (loading) return <Loading />;

  const toggleGroup = (id: string) => {
    setOpenGroupId(openGroupId === id ? null : id);
  };

  return (
    <div className="container text-chart-4 font-kmitl-2020 py-10 space-y-10 ">
      <Toaster />
      <h1 className="text-3xl font-js-chusri">ข้อมูลกลุ่มทั้งหมด</h1>

      {groups.length === 0 ? (
        <p className="text-center text-chart-5">ไม่มีข้อมูลกลุ่ม</p>
      ) : (
        <div className="flex flex-col gap-6">
          {groups.map((group) => {
            const isOpen = openGroupId === group.id;
            return (
              <div
                key={group.id}
                className={`bg-chart-2 border rounded-2xl p-6 flex flex-col space-y-4 shadow-md hover:shadow-lg transition duration-200 hover:scale-[1.01] ${
                  (Date.now() >= warning && !group.submission) ||
                  (group.submission &&
                    new Date(group.submission.updatedAt).getTime() >= warning)
                    ? "border-red-500"
                    : "border-chart-3"
                }`}
              >
                {/* Header */}
                <div className="flex justify-between items-center flex-wrap gap-2">
                  <h2 className="text-2xl font-js-chusri text-chart-5">
                    {group.name} {                  ((Date.now() >= warning && !group.submission) ||
                  (group.submission &&
                    new Date(group.submission.updatedAt).getTime() >= warning) )&& "ส่งหรืออัปเดตข้อมูลล่าช้า"}
                  </h2>
                </div>

                {/* Users Dropdown */}
                <div className="flex flex-col space-y-2">
                  <button
                    onClick={() => toggleGroup(group.id)}
                    className="flex items-center justify-between w-full text-left text-chart-4 font-semibold rounded-md py-2 transition cursor-pointer"
                  >
                    สมาชิกในกลุ่ม
                    {isOpen ? (
                      <ChevronUp className="w-4 text-chart-5" />
                    ) : (
                      <ChevronDown className="w-4 text-chart-5" />
                    )}
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      isOpen ? "max-h-96 opacity-100 mt-2" : "max-h-0 opacity-0"
                    }`}
                  >
                    {group.users.length > 0 ? (
                      <ul className="pl-6 list-disc space-y-1 text-chart-5">
                        {group.users.map((user) => (
                          <li key={user.id}>
                            {user.username}{" "}
                            <span className="text-xs text-chart-5/80">
                              ({user.role || "USER"})
                            </span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-chart-5/70 text-sm pl-6">
                        - ไม่มีสมาชิก -
                      </p>
                    )}
                  </div>
                </div>

                {/* Submission Section */}
                <div className="border-t border-chart-3/60 pt-3 flex flex-col gap-3 text-sm">
                  {/* GitHub */}
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-chart-4 font-semibold">
                      GitHub :{" "}
                    </span>
                    {group.submission?.githubUrl ? (
                      <a
                        href={group.submission.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-400 hover:underline break-all"
                      >
                        {group.submission.githubUrl}
                      </a>
                    ) : (
                      <span className="text-chart-5/70">ไม่มี</span>
                    )}
                  </div>

                  {/* Website */}
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-chart-4 font-semibold">Website:</span>
                    {group.submission?.websiteUrl ? (
                      <a
                        href={group.submission.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-400 hover:underline break-all"
                      >
                        {group.submission.websiteUrl}
                      </a>
                    ) : (
                      <span className="text-chart-5/70">ไม่มี</span>
                    )}
                  </div>

                  {/* YouTube Video */}
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-chart-4 font-semibold">
                      วิดีโอ YouTube:
                    </span>
                    {group.submission?.videoUrl ? (
                      <a
                        href={group.submission.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-red-500 hover:underline break-all"
                      >
                        {group.submission.videoUrl}
                      </a>
                    ) : (
                      <span className="text-chart-5/70">ไม่มี</span>
                    )}
                  </div>

                  {/* Diversifiers */}
                  <div className="flex flex-col sm:flex-row sm:items-start gap-2 flex-wrap">
                    <div className="flex items-center gap-2">
                      <span className="text-chart-4 font-semibold">
                        Diversifiers :
                      </span>
                    </div>
                    {group.submission?.diversifier?.length ? (
                      <div className="flex flex-wrap gap-1">
                        {group.submission.diversifier.map((item, i) => (
                          <span
                            key={i}
                            className="px-2 py-1 bg-chart-3/30 border border-chart-3/50 rounded-md text-xs text-chart-5"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <span className="text-chart-5/70">ไม่มี</span>
                    )}
                  </div>

                  {/* File */}
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-chart-4 font-semibold">สไลด์ : </span>
                    {group.submission?.fileUrl ? (
                      <a
                        href={group.submission.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-green-500/60 hover:underline"
                      >
                        ดาวน์โหลด
                      </a>
                    ) : (
                      <span className="text-chart-5/70">ไม่มี</span>
                    )}
                  </div>
                  {group.submission && (
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-chart-4 font-semibold">
                        อัปเดตล่าสุด :
                      </span>
                      <span className="text-chart-5/80">
                        {new Date(group.submission.updatedAt).toLocaleString(
                          "th-TH",
                          {
                            dateStyle: "medium",
                            timeStyle: "short",
                          }
                        )}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
